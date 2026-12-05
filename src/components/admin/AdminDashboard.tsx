"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Check,
  Edit3,
  Eye,
  EyeOff,
  Loader2,
  Lock,
  LogOut,
  Mail,
  Plus,
  Trash2,
  Upload,
} from "lucide-react";
import type {
  ContactMessage,
  PortfolioSettings,
  Project,
} from "@/types/portfolio";

interface AdminDashboardProps {
  initialAuthenticated: boolean;
  initialEmail?: string;
}

type ActiveTab = "projects" | "content" | "messages";

const EMPTY_FORM = {
  title: "",
  category: "",
  description: "",
  image: "/images/Filmfy.webp",
  technologies: "",
  liveLink: "",
  githubLink: "",
  published: true,
};

export function AdminDashboard({
  initialAuthenticated,
  initialEmail,
}: AdminDashboardProps) {
  const [authenticated, setAuthenticated] = useState(initialAuthenticated);
  const [adminEmail, setAdminEmail] = useState(initialEmail ?? "");
  const [loginEmail, setLoginEmail] = useState("syamjithLoq@mail.com");
  const [loginPassword, setLoginPassword] = useState("");
  const [authError, setAuthError] = useState("");
  const [authLoading, setAuthLoading] = useState(false);

  const [tab, setTab] = useState<ActiveTab>("projects");
  const [projects, setProjects] = useState<Project[]>([]);
  const [settings, setSettings] = useState<PortfolioSettings | null>(null);
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [loadingData, setLoadingData] = useState(false);

  // Project form state
  const [editingId, setEditingId] = useState<string | null>(null);
  const [projectForm, setProjectForm] = useState(EMPTY_FORM);
  const [uploadingImage, setUploadingImage] = useState(false);
  const [savingProject, setSavingProject] = useState(false);
  const [savingSettings, setSavingSettings] = useState(false);
  const [notice, setNotice] = useState<{ type: "ok" | "err"; text: string } | null>(
    null
  );

  const showNotice = (type: "ok" | "err", text: string) => {
    setNotice({ type, text });
    setTimeout(() => setNotice(null), 3500);
  };

  const fetchDashboardData = async () => {
    setLoadingData(true);
    try {
      const [projRes, msgRes] = await Promise.all([
        fetch("/api/admin/projects"),
        fetch("/api/admin/messages"),
      ]);
      if (projRes.status === 401) {
        setAuthenticated(false);
        return;
      }
      if (projRes.ok) {
        const data = (await projRes.json()) as {
          projects: Project[];
          settings: PortfolioSettings;
        };
        setProjects(data.projects);
        setSettings(data.settings);
      }
      if (msgRes.ok) {
        const mData = (await msgRes.json()) as { messages: ContactMessage[] };
        setMessages(mData.messages);
      }
    } finally {
      setLoadingData(false);
    }
  };

  useEffect(() => {
    if (authenticated) {
      void fetchDashboardData();
    }
  }, [authenticated]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthLoading(true);
    setAuthError("");
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: loginEmail, password: loginPassword }),
      });
      const data = (await res.json().catch(() => ({}))) as {
        authenticated?: boolean;
        email?: string;
        error?: string;
      };
      if (!res.ok || !data.authenticated) {
        setAuthError(data.error || "Invalid credentials.");
        return;
      }
      setAuthenticated(true);
      setAdminEmail(data.email || loginEmail);
      setLoginPassword("");
    } catch {
      setAuthError("Network error during login.");
    } finally {
      setAuthLoading(false);
    }
  };

  const handleLogout = async () => {
    await fetch("/api/admin/logout", { method: "POST" });
    setAuthenticated(false);
    setProjects([]);
    setMessages([]);
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingImage(true);
    try {
      const formData = new FormData();
      formData.append("file", file);
      const res = await fetch("/api/admin/upload", {
        method: "POST",
        body: formData,
      });
      const data = (await res.json().catch(() => ({}))) as {
        url?: string;
        error?: string;
      };
      if (!res.ok || !data.url) {
        showNotice("err", data.error || "Image upload failed.");
        return;
      }
      setProjectForm((prev) => ({ ...prev, image: data.url! }));
      showNotice("ok", "Thumbnail uploaded.");
    } catch {
      showNotice("err", "Upload failed.");
    } finally {
      setUploadingImage(false);
    }
  };

  const handleSaveProject = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingProject(true);
    try {
      const payload = {
        ...projectForm,
        technologies: projectForm.technologies
          .split(",")
          .map((t) => t.trim())
          .filter(Boolean),
      };

      const url = editingId
        ? `/api/admin/projects/${editingId}`
        : "/api/admin/projects";
      const method = editingId ? "PATCH" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = (await res.json().catch(() => ({}))) as {
        error?: string;
      };
      if (!res.ok) {
        showNotice("err", data.error || "Failed to save project.");
        return;
      }

      setProjectForm(EMPTY_FORM);
      setEditingId(null);
      showNotice("ok", editingId ? "Project updated." : "Project created.");
      await fetchDashboardData();
    } finally {
      setSavingProject(false);
    }
  };

  const handleEditClick = (project: Project) => {
    setEditingId(project.id);
    setProjectForm({
      title: project.title,
      category: project.category,
      description: project.description,
      image: project.image,
      technologies: project.technologies.join(", "),
      liveLink: project.liveLink,
      githubLink: project.githubLink,
      published: project.published,
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleTogglePublish = async (project: Project) => {
    const res = await fetch(`/api/admin/projects/${project.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ published: !project.published }),
    });
    if (res.ok) {
      showNotice(
        "ok",
        project.published ? "Project unpublished." : "Project published."
      );
      await fetchDashboardData();
    }
  };

  const handleDeleteProject = async (id: string) => {
    if (!window.confirm("Delete this project permanently?")) return;
    const res = await fetch(`/api/admin/projects/${id}`, {
      method: "DELETE",
    });
    if (res.ok) {
      if (editingId === id) {
        setEditingId(null);
        setProjectForm(EMPTY_FORM);
      }
      showNotice("ok", "Project deleted.");
      await fetchDashboardData();
    }
  };

  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!settings) return;
    setSavingSettings(true);
    try {
      const res = await fetch("/api/admin/settings", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(settings),
      });
      if (res.ok) {
        showNotice("ok", "Portfolio content updated.");
      } else {
        showNotice("err", "Failed to save portfolio content.");
      }
    } finally {
      setSavingSettings(false);
    }
  };

  const handleToggleMessageRead = async (msg: ContactMessage) => {
    const res = await fetch(`/api/admin/messages/${msg.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ read: !msg.read }),
    });
    if (res.ok) {
      await fetchDashboardData();
    }
  };

  const handleDeleteMessage = async (id: string) => {
    if (!window.confirm("Delete this message?")) return;
    const res = await fetch(`/api/admin/messages/${id}`, {
      method: "DELETE",
    });
    if (res.ok) {
      showNotice("ok", "Message deleted.");
      await fetchDashboardData();
    }
  };

  if (!authenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4 bg-neutral-50 dark:bg-neutral-950">
        <div className="w-full max-w-md rounded-3xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-8 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <span className="w-10 h-10 rounded-full border border-neutral-200 dark:border-neutral-800 flex items-center justify-center">
              <Lock className="w-4 h-4" />
            </span>
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs text-neutral-500 hover:text-neutral-950 dark:hover:text-white"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to portfolio</span>
            </Link>
          </div>

          <h1 className="font-display text-2xl font-semibold text-neutral-950 dark:text-white">
            Admin Sign In
          </h1>
          <p className="mt-1.5 text-sm text-neutral-500 dark:text-neutral-400">
            Protected dashboard for managing projects and portfolio content.
          </p>

          <form onSubmit={handleLogin} className="mt-6 space-y-4">
            <div>
              <label
                htmlFor="admin-email"
                className="block text-xs font-medium uppercase tracking-wider text-neutral-600 dark:text-neutral-400 mb-1.5"
              >
                Admin Email
              </label>
              <input
                id="admin-email"
                type="email"
                required
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                className="w-full rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-950 px-4 py-2.5 text-sm text-neutral-950 dark:text-white focus:outline-none focus:ring-2 focus:ring-neutral-900 dark:focus:ring-white"
              />
            </div>

            <div>
              <label
                htmlFor="admin-password"
                className="block text-xs font-medium uppercase tracking-wider text-neutral-600 dark:text-neutral-400 mb-1.5"
              >
                Password
              </label>
              <input
                id="admin-password"
                type="password"
                required
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
                placeholder="Enter admin password"
                className="w-full rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-950 px-4 py-2.5 text-sm text-neutral-950 dark:text-white focus:outline-none focus:ring-2 focus:ring-neutral-900 dark:focus:ring-white"
              />
            </div>

            {authError && (
              <p
                role="alert"
                className="rounded-xl border border-red-200 dark:border-red-900/60 bg-red-50 dark:bg-red-950/40 px-3.5 py-2.5 text-xs text-red-700 dark:text-red-300"
              >
                {authError}
              </p>
            )}

            <button
              type="submit"
              disabled={authLoading}
              className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-neutral-950 dark:bg-white text-white dark:text-neutral-950 px-6 py-3 text-sm font-medium hover:opacity-90 transition-opacity disabled:opacity-60 cursor-pointer"
            >
              {authLoading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Signing in...</span>
                </>
              ) : (
                <span>Sign In</span>
              )}
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-neutral-950 text-neutral-950 dark:text-white">
      {/* Top Bar */}
      <header className="border-b border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900/70">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-sm text-neutral-600 dark:text-neutral-400 hover:text-neutral-950 dark:hover:text-white"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Portfolio</span>
            </Link>
            <span className="text-neutral-300 dark:text-neutral-700">/</span>
            <h1 className="font-display text-base sm:text-lg font-semibold">
              Admin Dashboard
            </h1>
          </div>

          <div className="flex items-center gap-3">
            <span className="hidden sm:inline text-xs text-neutral-500 dark:text-neutral-400">
              {adminEmail}
            </span>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 rounded-full border border-neutral-200 dark:border-neutral-800 px-3.5 py-1.5 text-xs font-medium hover:bg-neutral-100 dark:hover:bg-neutral-800 cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Toast Notice */}
        {notice && (
          <div
            role="status"
            className={`mb-6 rounded-2xl border px-4 py-3 text-sm flex items-center gap-2 ${
              notice.type === "ok"
                ? "border-emerald-200 dark:border-emerald-900 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300"
                : "border-red-200 dark:border-red-900 bg-red-50 dark:bg-red-950/40 text-red-700 dark:text-red-300"
            }`}
          >
            <Check className="w-4 h-4 shrink-0" />
            <span>{notice.text}</span>
          </div>
        )}

        {/* Tabs */}
        <div className="flex flex-wrap gap-2 mb-8">
          {(
            [
              { id: "projects", label: `Projects (${projects.length})` },
              { id: "content", label: "Portfolio Content" },
              { id: "messages", label: `Messages (${messages.length})` },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className={`rounded-full px-5 py-2 text-sm font-medium transition-colors cursor-pointer ${
                tab === item.id
                  ? "bg-neutral-950 dark:bg-white text-white dark:text-neutral-950"
                  : "border border-neutral-200 dark:border-neutral-800 text-neutral-600 dark:text-neutral-400 hover:text-neutral-950 dark:hover:text-white"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {loadingData && projects.length === 0 ? (
          <div className="py-16 flex justify-center">
            <Loader2 className="w-6 h-6 animate-spin text-neutral-400" />
          </div>
        ) : null}

        {/* PROJECTS TAB */}
        {tab === "projects" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Form */}
            <div className="lg:col-span-5">
              <form
                onSubmit={handleSaveProject}
                className="rounded-3xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900/60 p-6 space-y-4"
              >
                <div className="flex items-center justify-between">
                  <h2 className="font-display text-lg font-semibold">
                    {editingId ? "Edit Project" : "Add New Project"}
                  </h2>
                  {editingId && (
                    <button
                      type="button"
                      onClick={() => {
                        setEditingId(null);
                        setProjectForm(EMPTY_FORM);
                      }}
                      className="text-xs text-neutral-500 hover:underline cursor-pointer"
                    >
                      Cancel edit
                    </button>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-medium text-neutral-500 mb-1">
                    Project Title *
                  </label>
                  <input
                    type="text"
                    required
                    value={projectForm.title}
                    onChange={(e) =>
                      setProjectForm((p) => ({ ...p, title: e.target.value }))
                    }
                    placeholder="e.g. Filmfy"
                    className="w-full rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-950 px-3.5 py-2.5 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-neutral-500 mb-1">
                    Category *
                  </label>
                  <input
                    type="text"
                    required
                    value={projectForm.category}
                    onChange={(e) =>
                      setProjectForm((p) => ({ ...p, category: e.target.value }))
                    }
                    placeholder="e.g. Full-Stack Web App"
                    className="w-full rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-950 px-3.5 py-2.5 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-neutral-500 mb-1">
                    Description *
                  </label>
                  <textarea
                    rows={3}
                    required
                    value={projectForm.description}
                    onChange={(e) =>
                      setProjectForm((p) => ({
                        ...p,
                        description: e.target.value,
                      }))
                    }
                    placeholder="Short summary of what the project does..."
                    className="w-full rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-950 px-3.5 py-2.5 text-sm resize-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-neutral-500 mb-1">
                    Thumbnail Image
                  </label>
                  <div className="flex items-center gap-3">
                    <input
                      type="text"
                      value={projectForm.image}
                      onChange={(e) =>
                        setProjectForm((p) => ({ ...p, image: e.target.value }))
                      }
                      placeholder="/images/project.webp"
                      className="flex-1 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-950 px-3.5 py-2.5 text-sm"
                    />
                    <label className="inline-flex items-center gap-1.5 rounded-xl border border-neutral-200 dark:border-neutral-800 px-3.5 py-2.5 text-xs font-medium cursor-pointer hover:bg-neutral-100 dark:hover:bg-neutral-800">
                      {uploadingImage ? (
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      ) : (
                        <Upload className="w-3.5 h-3.5" />
                      )}
                      <span>Upload</span>
                      <input
                        type="file"
                        accept="image/png,image/jpeg,image/webp,image/avif"
                        onChange={handleImageUpload}
                        className="hidden"
                      />
                    </label>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-neutral-500 mb-1">
                    Technologies (comma separated)
                  </label>
                  <input
                    type="text"
                    value={projectForm.technologies}
                    onChange={(e) =>
                      setProjectForm((p) => ({
                        ...p,
                        technologies: e.target.value,
                      }))
                    }
                    placeholder="Next.js, TypeScript, Tailwind CSS"
                    className="w-full rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-950 px-3.5 py-2.5 text-sm"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-neutral-500 mb-1">
                      Live URL
                    </label>
                    <input
                      type="url"
                      value={projectForm.liveLink}
                      onChange={(e) =>
                        setProjectForm((p) => ({
                          ...p,
                          liveLink: e.target.value,
                        }))
                      }
                      placeholder="https://..."
                      className="w-full rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-950 px-3.5 py-2.5 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-neutral-500 mb-1">
                      GitHub URL
                    </label>
                    <input
                      type="url"
                      value={projectForm.githubLink}
                      onChange={(e) =>
                        setProjectForm((p) => ({
                          ...p,
                          githubLink: e.target.value,
                        }))
                      }
                      placeholder="https://github.com/..."
                      className="w-full rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-950 px-3.5 py-2.5 text-sm"
                    />
                  </div>
                </div>

                <label className="flex items-center gap-2.5 text-sm cursor-pointer pt-1">
                  <input
                    type="checkbox"
                    checked={projectForm.published}
                    onChange={(e) =>
                      setProjectForm((p) => ({
                        ...p,
                        published: e.target.checked,
                      }))
                    }
                    className="rounded"
                  />
                  <span>Publish on portfolio immediately</span>
                </label>

                <button
                  type="submit"
                  disabled={savingProject}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-neutral-950 dark:bg-white text-white dark:text-neutral-950 px-6 py-3 text-sm font-medium hover:opacity-90 disabled:opacity-60 cursor-pointer"
                >
                  {savingProject ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <Plus className="w-4 h-4" />
                  )}
                  <span>{editingId ? "Save Changes" : "Add Project"}</span>
                </button>
              </form>
            </div>

            {/* Project List */}
            <div className="lg:col-span-7 space-y-4">
              {projects.map((project) => (
                <article
                  key={project.id}
                  className="rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900/60 p-4 sm:p-5 flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between"
                >
                  <div className="flex items-center gap-4">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-20 h-14 rounded-xl object-cover border border-neutral-200 dark:border-neutral-800 shrink-0"
                    />
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="font-medium text-base">
                          {project.title}
                        </h3>
                        <span
                          className={`rounded-full px-2.5 py-0.5 text-[11px] font-medium ${
                            project.published
                              ? "bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300"
                              : "bg-neutral-100 dark:bg-neutral-800 text-neutral-500"
                          }`}
                        >
                          {project.published ? "Published" : "Draft"}
                        </span>
                      </div>
                      <p className="text-xs text-neutral-500 mt-0.5">
                        {project.category} · {project.technologies.join(", ")}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 self-end sm:self-center">
                    <button
                      type="button"
                      onClick={() => handleTogglePublish(project)}
                      title={project.published ? "Unpublish" : "Publish"}
                      className="w-9 h-9 rounded-full border border-neutral-200 dark:border-neutral-800 flex items-center justify-center hover:bg-neutral-100 dark:hover:bg-neutral-800 cursor-pointer"
                    >
                      {project.published ? (
                        <EyeOff className="w-4 h-4" />
                      ) : (
                        <Eye className="w-4 h-4" />
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => handleEditClick(project)}
                      title="Edit project"
                      className="w-9 h-9 rounded-full border border-neutral-200 dark:border-neutral-800 flex items-center justify-center hover:bg-neutral-100 dark:hover:bg-neutral-800 cursor-pointer"
                    >
                      <Edit3 className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteProject(project.id)}
                      title="Delete project"
                      className="w-9 h-9 rounded-full border border-neutral-200 dark:border-neutral-800 flex items-center justify-center text-red-600 hover:bg-red-50 dark:hover:bg-red-950/40 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}

        {/* CONTENT TAB */}
        {tab === "content" && settings && (
          <form
            onSubmit={handleSaveSettings}
            className="max-w-3xl rounded-3xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900/60 p-6 sm:p-8 space-y-5"
          >
            <h2 className="font-display text-xl font-semibold">
              Portfolio Content &amp; Contact Info
            </h2>

            <div>
              <label className="block text-xs font-medium text-neutral-500 mb-1">
                Hero Headline
              </label>
              <input
                type="text"
                value={settings.heroHeadline}
                onChange={(e) =>
                  setSettings({ ...settings, heroHeadline: e.target.value })
                }
                className="w-full rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-950 px-4 py-2.5 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-neutral-500 mb-1">
                Hero Tagline
              </label>
              <textarea
                rows={2}
                value={settings.heroTagline}
                onChange={(e) =>
                  setSettings({ ...settings, heroTagline: e.target.value })
                }
                className="w-full rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-950 px-4 py-2.5 text-sm resize-none"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-neutral-500 mb-1">
                About Headline
              </label>
              <input
                type="text"
                value={settings.aboutHeadline}
                onChange={(e) =>
                  setSettings({ ...settings, aboutHeadline: e.target.value })
                }
                className="w-full rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-950 px-4 py-2.5 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-neutral-500 mb-1">
                About Bio
              </label>
              <textarea
                rows={3}
                value={settings.aboutBio}
                onChange={(e) =>
                  setSettings({ ...settings, aboutBio: e.target.value })
                }
                className="w-full rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-950 px-4 py-2.5 text-sm resize-none"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-neutral-500 mb-1">
                  Availability Badge
                </label>
                <input
                  type="text"
                  value={settings.availabilityText}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      availabilityText: e.target.value,
                    })
                  }
                  className="w-full rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-950 px-4 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-neutral-500 mb-1">
                  Location
                </label>
                <input
                  type="text"
                  value={settings.location}
                  onChange={(e) =>
                    setSettings({ ...settings, location: e.target.value })
                  }
                  className="w-full rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-950 px-4 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-neutral-500 mb-1">
                  Contact Email
                </label>
                <input
                  type="email"
                  value={settings.contactEmail}
                  onChange={(e) =>
                    setSettings({ ...settings, contactEmail: e.target.value })
                  }
                  className="w-full rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-950 px-4 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-neutral-500 mb-1">
                  Contact Phone
                </label>
                <input
                  type="text"
                  value={settings.contactPhone}
                  onChange={(e) =>
                    setSettings({ ...settings, contactPhone: e.target.value })
                  }
                  className="w-full rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-950 px-4 py-2.5 text-sm"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={savingSettings}
              className="inline-flex items-center gap-2 rounded-full bg-neutral-950 dark:bg-white text-white dark:text-neutral-950 px-7 py-3 text-sm font-medium hover:opacity-90 disabled:opacity-60 cursor-pointer"
            >
              {savingSettings && <Loader2 className="w-4 h-4 animate-spin" />}
              <span>Save Content</span>
            </button>
          </form>
        )}

        {/* MESSAGES TAB */}
        {tab === "messages" && (
          <div className="space-y-4 max-w-4xl">
            {messages.length === 0 ? (
              <div className="rounded-3xl border border-dashed border-neutral-300 dark:border-neutral-800 p-12 text-center text-sm text-neutral-500">
                No contact messages received yet.
              </div>
            ) : (
              messages.map((msg) => (
                <article
                  key={msg.id}
                  className="rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900/60 p-6"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <div className="flex items-center gap-2.5">
                      <Mail className="w-4 h-4 text-neutral-400" />
                      <h3 className="font-medium text-base">{msg.subject}</h3>
                    </div>
                    <time className="text-xs text-neutral-500">
                      {new Date(msg.createdAt).toLocaleString()}
                    </time>
                  </div>
                  <p className="text-xs text-neutral-500 mb-3">
                    From <span className="font-medium">{msg.name}</span> (
                    {msg.email})
                  </p>
                  <p className="text-sm text-neutral-700 dark:text-neutral-300 whitespace-pre-wrap leading-relaxed">
                    {msg.message}
                  </p>
                  <div className="mt-4 pt-3 border-t border-neutral-200/70 dark:border-neutral-800/70 flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => handleToggleMessageRead(msg)}
                      className="text-xs font-medium text-neutral-600 dark:text-neutral-400 hover:text-neutral-950 dark:hover:text-white cursor-pointer"
                    >
                      {msg.read ? "Mark as unread" : "Mark as read"}
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteMessage(msg.id)}
                      className="inline-flex items-center gap-1 text-xs font-medium text-red-600 hover:underline cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Delete</span>
                    </button>
                  </div>
                </article>
              ))
            )}
          </div>
        )}
      </main>
    </div>
  );
}
