"use client";

import React, { useState } from "react";
import { CheckCircle2, Loader2, Mail, MapPin, Phone, Send } from "lucide-react";
import type { PortfolioSettings } from "@/types/portfolio";
import { ParticleDispersionText } from "@/components/ui/ParticleDispersionText";
import { SOCIAL_LINKS } from "@/data/defaultPortfolio";

interface ContactSectionProps {
  settings: PortfolioSettings;
}

export function ContactSection({ settings }: ContactSectionProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState(""); // Honeypot field

  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");
  const [feedback, setFeedback] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("loading");
    setFeedback("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          subject,
          message,
          website,
        }),
      });

      const data = (await res.json().catch(() => ({}))) as {
        error?: string;
        message?: string;
      };

      if (!res.ok) {
        setStatus("error");
        setFeedback(data.error || "Something went wrong. Please try again.");
        return;
      }

      setStatus("success");
      setFeedback(
        data.message || "Thank you for reaching out. I will reply soon."
      );
      setName("");
      setEmail("");
      setSubject("");
      setMessage("");
      setWebsite("");
    } catch {
      setStatus("error");
      setFeedback("Network error. Please try again later.");
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="py-24 sm:py-32 px-4 sm:px-6 lg:px-8 border-t border-neutral-200/70 dark:border-neutral-800/70"
    >
      <div className="max-w-6xl mx-auto">
        {/* Video-inspired interactive dispersion email banner */}
        <div className="relative mb-16 rounded-3xl border border-neutral-200/90 dark:border-neutral-800 bg-white dark:bg-neutral-900/50 px-6 py-12 sm:py-16 text-center shadow-[0_2px_10px_rgba(0,0,0,0.04)] dark:shadow-none overflow-hidden">
          {/* Subtle stippled noise frame inspired by the reference video */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-2 rounded-2xl border border-dashed border-neutral-300/70 dark:border-neutral-700/60 opacity-70"
          />
          <p className="relative text-[11px] font-mono uppercase tracking-[0.26em] text-neutral-500 dark:text-neutral-400 mb-4">
            GET IN TOUCH
          </p>
          <a
            href={`mailto:${settings.contactEmail}`}
            className="relative inline-block font-display text-2xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-neutral-950 dark:text-white"
          >
            <ParticleDispersionText text={settings.contactEmail} />
          </a>
          <p className="relative mt-4 text-xs sm:text-sm text-neutral-500 dark:text-neutral-400">
            or reach out on{" "}
            <a
              href={SOCIAL_LINKS.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-4 text-neutral-800 dark:text-neutral-200 hover:text-neutral-950 dark:hover:text-white"
            >
              LinkedIn
            </a>{" "}
            /{" "}
            <a
              href={SOCIAL_LINKS.github}
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-4 text-neutral-800 dark:text-neutral-200 hover:text-neutral-950 dark:hover:text-white"
            >
              GitHub
            </a>
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
        {/* Left info */}
        <div className="lg:col-span-5">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-neutral-500 dark:text-neutral-400 mb-3">
            07 · Contact
          </p>
          <h2
            id="contact-heading"
            className="font-display text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-neutral-950 dark:text-white"
          >
            Let&apos;s Work Together
          </h2>
          <p className="mt-4 text-base text-neutral-600 dark:text-neutral-400 leading-relaxed">
            Have a website, web application, or freelance project in mind? Share
            your goals and timeline, and I&apos;ll respond with the next step.
          </p>

          <div className="mt-10 space-y-5 text-sm">
            <a
              href={`mailto:${settings.contactEmail}`}
              className="flex items-center gap-3.5 text-neutral-700 dark:text-neutral-300 hover:text-neutral-950 dark:hover:text-white transition-colors"
            >
              <span className="w-10 h-10 rounded-full border border-neutral-200 dark:border-neutral-800 flex items-center justify-center shrink-0">
                <Mail className="w-4 h-4" />
              </span>
              <span>{settings.contactEmail}</span>
            </a>

            <a
              href={`tel:${settings.contactPhone.replace(/\s+/g, "")}`}
              className="flex items-center gap-3.5 text-neutral-700 dark:text-neutral-300 hover:text-neutral-950 dark:hover:text-white transition-colors"
            >
              <span className="w-10 h-10 rounded-full border border-neutral-200 dark:border-neutral-800 flex items-center justify-center shrink-0">
                <Phone className="w-4 h-4" />
              </span>
              <span>{settings.contactPhone}</span>
            </a>

            <div className="flex items-center gap-3.5 text-neutral-700 dark:text-neutral-300">
              <span className="w-10 h-10 rounded-full border border-neutral-200 dark:border-neutral-800 flex items-center justify-center shrink-0">
                <MapPin className="w-4 h-4" />
              </span>
              <span>{settings.location}</span>
            </div>
          </div>
        </div>

        {/* Right form */}
        <div className="lg:col-span-7">
          <form
            onSubmit={handleSubmit}
            className="rounded-3xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900/50 p-6 sm:p-8 space-y-5"
          >
            {/* Honeypot field for spam protection */}
            <div className="hidden" aria-hidden="true">
              <label htmlFor="contact-website">Website</label>
              <input
                id="contact-website"
                name="website"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-xs font-medium uppercase tracking-wider text-neutral-600 dark:text-neutral-400 mb-2"
                >
                  Name *
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  minLength={2}
                  maxLength={100}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  autoComplete="name"
                  className="w-full rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-950 px-4 py-3 text-sm text-neutral-950 dark:text-white placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-neutral-900 dark:focus:ring-white"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-xs font-medium uppercase tracking-wider text-neutral-600 dark:text-neutral-400 mb-2"
                >
                  Email *
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  maxLength={160}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  autoComplete="email"
                  className="w-full rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-950 px-4 py-3 text-sm text-neutral-950 dark:text-white placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-neutral-900 dark:focus:ring-white"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-subject"
                className="block text-xs font-medium uppercase tracking-wider text-neutral-600 dark:text-neutral-400 mb-2"
              >
                Subject *
              </label>
              <input
                id="contact-subject"
                name="subject"
                type="text"
                required
                minLength={2}
                maxLength={160}
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="Project inquiry, freelance collaboration, etc."
                className="w-full rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-950 px-4 py-3 text-sm text-neutral-950 dark:text-white placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-neutral-900 dark:focus:ring-white"
              />
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block text-xs font-medium uppercase tracking-wider text-neutral-600 dark:text-neutral-400 mb-2"
              >
                Message *
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={5}
                required
                minLength={10}
                maxLength={3000}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell me about your project, goals, and timeline..."
                className="w-full resize-none rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-950 px-4 py-3 text-sm text-neutral-950 dark:text-white placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-neutral-900 dark:focus:ring-white"
              />
            </div>

            {status === "error" && (
              <p
                role="alert"
                className="rounded-xl border border-red-200 dark:border-red-900/60 bg-red-50 dark:bg-red-950/40 px-4 py-3 text-sm text-red-700 dark:text-red-300"
              >
                {feedback}
              </p>
            )}

            {status === "success" && (
              <p
                role="status"
                className="flex items-center gap-2 rounded-xl border border-emerald-200 dark:border-emerald-900/60 bg-emerald-50 dark:bg-emerald-950/40 px-4 py-3 text-sm text-emerald-700 dark:text-emerald-300"
              >
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>{feedback}</span>
              </p>
            )}

            <button
              type="submit"
              disabled={status === "loading"}
              className="inline-flex items-center justify-center gap-2 w-full sm:w-auto rounded-full bg-neutral-950 dark:bg-white text-white dark:text-neutral-950 px-7 py-3.5 text-sm font-medium transition-opacity hover:opacity-90 disabled:opacity-60 cursor-pointer"
            >
              {status === "loading" ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Sending...</span>
                </>
              ) : (
                <>
                  <Send className="w-4 h-4" />
                  <span>Send Message</span>
                </>
              )}
            </button>
          </form>
        </div>
        </div>
      </div>
    </section>
  );
}
