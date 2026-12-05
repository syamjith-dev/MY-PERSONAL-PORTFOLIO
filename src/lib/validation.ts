export interface ContactInput {
  name: string;
  email: string;
  subject: string;
  message: string;
  website?: string; // Honeypot field
}

export interface ProjectInput {
  title: string;
  category: string;
  description: string;
  image: string;
  technologies: string[];
  liveLink: string;
  githubLink: string;
  published: boolean;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function sanitizeText(value: unknown, maxLength: number): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, maxLength);
}

export function isValidHttpUrl(value: string): boolean {
  if (!value) return true; // Optional links may be empty
  if (value.startsWith("/")) return true; // Local asset path
  try {
    const parsed = new URL(value);
    return parsed.protocol === "http:" || parsed.protocol === "https:";
  } catch {
    return false;
  }
}

export function validateContactInput(body: unknown): {
  valid: boolean;
  data?: ContactInput;
  error?: string;
} {
  if (!body || typeof body !== "object") {
    return { valid: false, error: "Invalid request payload." };
  }

  const record = body as Record<string, unknown>;
  const website = sanitizeText(record.website, 200);
  if (website.length > 0) {
    // Honeypot triggered — silently reject as spam
    return { valid: false, error: "Spam detected." };
  }

  const name = sanitizeText(record.name, 100);
  const email = sanitizeText(record.email, 160);
  const subject = sanitizeText(record.subject, 160);
  const message = sanitizeText(record.message, 3000);

  if (name.length < 2) {
    return { valid: false, error: "Please enter your name (at least 2 characters)." };
  }
  if (!EMAIL_REGEX.test(email)) {
    return { valid: false, error: "Please enter a valid email address." };
  }
  if (subject.length < 2) {
    return { valid: false, error: "Please enter a subject." };
  }
  if (message.length < 10) {
    return {
      valid: false,
      error: "Please enter a message (at least 10 characters).",
    };
  }

  return {
    valid: true,
    data: { name, email, subject, message },
  };
}

export function validateProjectInput(body: unknown): {
  valid: boolean;
  data?: ProjectInput;
  error?: string;
} {
  if (!body || typeof body !== "object") {
    return { valid: false, error: "Invalid project payload." };
  }

  const record = body as Record<string, unknown>;
  const title = sanitizeText(record.title, 120);
  const category = sanitizeText(record.category, 60);
  const description = sanitizeText(record.description, 1000);
  const image = sanitizeText(record.image, 500) || "/images/Filmfy.webp";
  const liveLink = sanitizeText(record.liveLink, 500);
  const githubLink = sanitizeText(record.githubLink, 500);
  const published = Boolean(record.published);

  let technologies: string[] = [];
  if (Array.isArray(record.technologies)) {
    technologies = record.technologies
      .map((t) => sanitizeText(t, 40))
      .filter(Boolean)
      .slice(0, 15);
  } else if (typeof record.technologies === "string") {
    technologies = record.technologies
      .split(",")
      .map((t) => sanitizeText(t, 40))
      .filter(Boolean)
      .slice(0, 15);
  }

  if (title.length < 2) {
    return { valid: false, error: "Project title is required." };
  }
  if (category.length < 2) {
    return { valid: false, error: "Project category is required." };
  }
  if (description.length < 10) {
    return {
      valid: false,
      error: "Project description must be at least 10 characters.",
    };
  }
  if (!isValidHttpUrl(image)) {
    return { valid: false, error: "Invalid project image URL or path." };
  }
  if (!isValidHttpUrl(liveLink)) {
    return { valid: false, error: "Invalid live demo URL." };
  }
  if (!isValidHttpUrl(githubLink)) {
    return { valid: false, error: "Invalid GitHub URL." };
  }

  return {
    valid: true,
    data: {
      title,
      category,
      description,
      image,
      technologies,
      liveLink,
      githubLink,
      published,
    },
  };
}
