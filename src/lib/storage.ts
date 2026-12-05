import fs from "node:fs/promises";
import path from "node:path";
import crypto from "node:crypto";
import { MongoClient, type Db } from "mongodb";
import { DEFAULT_PROJECTS, DEFAULT_SETTINGS } from "@/data/defaultPortfolio";
import type {
  ContactMessage,
  PortfolioSettings,
  PortfolioStore,
  Project,
} from "@/types/portfolio";
import type { ProjectInput } from "@/lib/validation";

const DATA_DIR = path.join(process.cwd(), "data");
const PORTFOLIO_FILE = path.join(DATA_DIR, "portfolio.json");
const MESSAGES_FILE = path.join(DATA_DIR, "messages.json");

const globalForMongo = globalThis as typeof globalThis & {
  _mongoClientPromise?: Promise<MongoClient>;
};

async function getMongoDb(): Promise<Db | null> {
  const uri = process.env.MONGODB_URI;
  if (!uri) return null;

  try {
    if (!globalForMongo._mongoClientPromise) {
      const client = new MongoClient(uri, {
        maxPoolSize: 10,
        serverSelectionTimeoutMS: 2000,
      });
      globalForMongo._mongoClientPromise = client.connect();
    }
    const client = await globalForMongo._mongoClientPromise;
    const dbName = process.env.MONGODB_DB || "syamjith_portfolio";
    return client.db(dbName);
  } catch {
    globalForMongo._mongoClientPromise = undefined;
    return null;
  }
}

async function ensureLocalDataFiles(): Promise<void> {
  await fs.mkdir(DATA_DIR, { recursive: true });
  try {
    await fs.access(PORTFOLIO_FILE);
  } catch {
    const initial: PortfolioStore = {
      settings: DEFAULT_SETTINGS,
      projects: DEFAULT_PROJECTS,
    };
    await fs.writeFile(PORTFOLIO_FILE, JSON.stringify(initial, null, 2), "utf8");
  }
  try {
    await fs.access(MESSAGES_FILE);
  } catch {
    await fs.writeFile(MESSAGES_FILE, "[]", "utf8");
  }
}

async function readLocalPortfolio(): Promise<PortfolioStore> {
  await ensureLocalDataFiles();
  const raw = await fs.readFile(PORTFOLIO_FILE, "utf8");
  const parsed = JSON.parse(raw) as Partial<PortfolioStore>;
  return {
    settings: { ...DEFAULT_SETTINGS, ...(parsed.settings ?? {}) },
    projects: Array.isArray(parsed.projects)
      ? parsed.projects
      : DEFAULT_PROJECTS,
  };
}

async function writeLocalPortfolio(store: PortfolioStore): Promise<void> {
  await ensureLocalDataFiles();
  await fs.writeFile(PORTFOLIO_FILE, JSON.stringify(store, null, 2), "utf8");
}

function stripMongoId<T extends Record<string, unknown>>(doc: T): Omit<T, "_id"> {
  const copy = { ...doc };
  delete copy._id;
  return copy as Omit<T, "_id">;
}

export async function getPortfolioData(options?: {
  includeUnpublished?: boolean;
}): Promise<PortfolioStore> {
  const includeUnpublished = options?.includeUnpublished ?? false;
  const db = await getMongoDb();

  if (db) {
    try {
      const projectsCol = db.collection<Project & { _id?: unknown }>(
        "portfolio_projects"
      );
      const settingsCol = db.collection<
        PortfolioSettings & { key: string; _id?: unknown }
      >("portfolio_settings");

      const count = await projectsCol.countDocuments();
      if (count === 0) {
        await projectsCol.insertMany(DEFAULT_PROJECTS.map((p) => ({ ...p })));
      }

      const filter = includeUnpublished ? {} : { published: true };
      const [projectDocs, settingsDoc] = await Promise.all([
        projectsCol.find(filter).sort({ sortOrder: 1 }).toArray(),
        settingsCol.findOne({ key: "main" }),
      ]);

      const projects = projectDocs.map((doc) =>
        stripMongoId(doc as unknown as Record<string, unknown>) as unknown as Project
      );

      let settings: PortfolioSettings = DEFAULT_SETTINGS;
      if (settingsDoc) {
        const clean = stripMongoId(
          settingsDoc as unknown as Record<string, unknown>
        );
        settings = {
          heroHeadline: String(
            clean.heroHeadline ?? DEFAULT_SETTINGS.heroHeadline
          ),
          heroTagline: String(
            clean.heroTagline ?? DEFAULT_SETTINGS.heroTagline
          ),
          aboutHeadline: String(
            clean.aboutHeadline ?? DEFAULT_SETTINGS.aboutHeadline
          ),
          aboutBio: String(clean.aboutBio ?? DEFAULT_SETTINGS.aboutBio),
          availabilityText: String(
            clean.availabilityText ?? DEFAULT_SETTINGS.availabilityText
          ),
          contactEmail: String(
            clean.contactEmail ?? DEFAULT_SETTINGS.contactEmail
          ),
          contactPhone: String(
            clean.contactPhone ?? DEFAULT_SETTINGS.contactPhone
          ),
          location: String(clean.location ?? DEFAULT_SETTINGS.location),
        };
      } else {
        await settingsCol.insertOne({ key: "main", ...DEFAULT_SETTINGS });
      }

      return { settings, projects };
    } catch {
      // Fall back to local JSON store if MongoDB query fails
    }
  }

  const local = await readLocalPortfolio();
  return {
    settings: local.settings,
    projects: local.projects
      .filter((p) => includeUnpublished || p.published)
      .sort((a, b) => a.sortOrder - b.sortOrder),
  };
}

export async function createProject(input: ProjectInput): Promise<Project> {
  const now = new Date().toISOString();
  const id = `${input.title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")}-${crypto.randomBytes(3).toString("hex")}`;

  const db = await getMongoDb();
  if (db) {
    const projectsCol = db.collection<Project>("portfolio_projects");
    const count = await projectsCol.countDocuments();
    const newProject: Project = {
      id,
      ...input,
      sortOrder: count + 1,
      createdAt: now,
      updatedAt: now,
    };
    await projectsCol.insertOne({ ...newProject });
    return newProject;
  }

  const local = await readLocalPortfolio();
  const newProject: Project = {
    id,
    ...input,
    sortOrder: local.projects.length + 1,
    createdAt: now,
    updatedAt: now,
  };
  local.projects.push(newProject);
  await writeLocalPortfolio(local);
  return newProject;
}

export async function updateProject(
  id: string,
  input: Partial<ProjectInput>
): Promise<Project | null> {
  const now = new Date().toISOString();
  const db = await getMongoDb();

  if (db) {
    const projectsCol = db.collection<Project>("portfolio_projects");
    const result = await projectsCol.findOneAndUpdate(
      { id },
      { $set: { ...input, updatedAt: now } },
      { returnDocument: "after" }
    );
    if (result) {
      return stripMongoId(
        result as unknown as Record<string, unknown>
      ) as unknown as Project;
    }
    return null;
  }

  const local = await readLocalPortfolio();
  const index = local.projects.findIndex((p) => p.id === id);
  if (index === -1) return null;

  const updated: Project = {
    ...local.projects[index],
    ...input,
    updatedAt: now,
  };
  local.projects[index] = updated;
  await writeLocalPortfolio(local);
  return updated;
}

export async function deleteProject(id: string): Promise<boolean> {
  const db = await getMongoDb();
  if (db) {
    const projectsCol = db.collection<Project>("portfolio_projects");
    const res = await projectsCol.deleteOne({ id });
    return res.deletedCount > 0;
  }

  const local = await readLocalPortfolio();
  const next = local.projects.filter((p) => p.id !== id);
  if (next.length === local.projects.length) return false;
  local.projects = next;
  await writeLocalPortfolio(local);
  return true;
}

export async function updatePortfolioSettings(
  updates: Partial<PortfolioSettings>
): Promise<PortfolioSettings> {
  const current = (await getPortfolioData({ includeUnpublished: true })).settings;
  const merged: PortfolioSettings = { ...current, ...updates };

  const db = await getMongoDb();
  if (db) {
    const settingsCol = db.collection<PortfolioSettings & { key: string }>(
      "portfolio_settings"
    );
    await settingsCol.updateOne(
      { key: "main" },
      { $set: { key: "main", ...merged } },
      { upsert: true }
    );
    return merged;
  }

  const local = await readLocalPortfolio();
  local.settings = merged;
  await writeLocalPortfolio(local);
  return merged;
}

export async function saveContactMessage(input: {
  name: string;
  email: string;
  subject: string;
  message: string;
}): Promise<ContactMessage> {
  const entry: ContactMessage = {
    id: crypto.randomUUID(),
    name: input.name,
    email: input.email,
    subject: input.subject,
    message: input.message,
    createdAt: new Date().toISOString(),
    read: false,
  };

  const db = await getMongoDb();
  if (db) {
    const messagesCol = db.collection<ContactMessage>("contact_messages");
    await messagesCol.insertOne({ ...entry });
    return entry;
  }

  await ensureLocalDataFiles();
  const raw = await fs.readFile(MESSAGES_FILE, "utf8");
  const messages = JSON.parse(raw) as ContactMessage[];
  messages.unshift(entry);
  await fs.writeFile(MESSAGES_FILE, JSON.stringify(messages, null, 2), "utf8");
  return entry;
}

export async function getContactMessages(): Promise<ContactMessage[]> {
  const db = await getMongoDb();
  if (db) {
    const messagesCol = db.collection<ContactMessage>("contact_messages");
    const docs = await messagesCol.find({}).sort({ createdAt: -1 }).toArray();
    return docs.map(
      (doc) =>
        stripMongoId(
          doc as unknown as Record<string, unknown>
        ) as unknown as ContactMessage
    );
  }

  await ensureLocalDataFiles();
  const raw = await fs.readFile(MESSAGES_FILE, "utf8");
  return JSON.parse(raw) as ContactMessage[];
}

export async function updateContactMessageRead(
  id: string,
  read: boolean
): Promise<ContactMessage | null> {
  const db = await getMongoDb();
  if (db) {
    const messagesCol = db.collection<ContactMessage>("contact_messages");
    const result = await messagesCol.findOneAndUpdate(
      { id },
      { $set: { read } },
      { returnDocument: "after" }
    );
    if (result) {
      return stripMongoId(
        result as unknown as Record<string, unknown>
      ) as unknown as ContactMessage;
    }
    return null;
  }

  await ensureLocalDataFiles();
  const raw = await fs.readFile(MESSAGES_FILE, "utf8");
  const messages = JSON.parse(raw) as ContactMessage[];
  const idx = messages.findIndex((m) => m.id === id);
  if (idx === -1) return null;
  messages[idx] = { ...messages[idx], read };
  await fs.writeFile(MESSAGES_FILE, JSON.stringify(messages, null, 2), "utf8");
  return messages[idx];
}

export async function deleteContactMessage(id: string): Promise<boolean> {
  const db = await getMongoDb();
  if (db) {
    const messagesCol = db.collection<ContactMessage>("contact_messages");
    const res = await messagesCol.deleteOne({ id });
    return res.deletedCount > 0;
  }

  await ensureLocalDataFiles();
  const raw = await fs.readFile(MESSAGES_FILE, "utf8");
  const messages = JSON.parse(raw) as ContactMessage[];
  const next = messages.filter((m) => m.id !== id);
  if (next.length === messages.length) return false;
  await fs.writeFile(MESSAGES_FILE, JSON.stringify(next, null, 2), "utf8");
  return true;
}

export async function uploadThumbnailFile(
  fileName: string,
  buffer: Buffer
): Promise<string> {
  const safeExt =
    path.extname(fileName).toLowerCase().replace(/[^a-z0-9.]/g, "") || ".webp";
  const uniqueName = `project-${Date.now()}-${crypto
    .randomBytes(4)
    .toString("hex")}${safeExt}`;

  const uploadsDir = path.join(process.cwd(), "public", "uploads");
  await fs.mkdir(uploadsDir, { recursive: true });
  await fs.writeFile(path.join(uploadsDir, uniqueName), buffer);
  return `/uploads/${uniqueName}`;
}
