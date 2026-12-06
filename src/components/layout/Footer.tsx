import React from "react";
import Link from "next/link";
import { FaGithub, FaInstagram, FaLinkedin, FaWhatsapp } from "react-icons/fa";
import type { PortfolioSettings } from "@/types/portfolio";
import { SOCIAL_LINKS } from "@/data/defaultPortfolio";

interface FooterProps {
  settings: PortfolioSettings;
}

export function Footer({ settings }: FooterProps) {
  return (
    <footer className="border-t border-neutral-200/80 dark:border-neutral-800/80 py-14 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto flex flex-col gap-10">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <Link
              href="/#home"
              className="font-display text-xl font-semibold tracking-tight text-neutral-950 dark:text-white"
            >
              syamjith<span className="text-neutral-400">.dev</span>
            </Link>
            <p className="mt-2 text-sm text-neutral-500 dark:text-neutral-400">
              AI-assisted Full-Stack Developer · {settings.location}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-sm text-neutral-600 dark:text-neutral-400">
            <a
              href="#about"
              className="hover:text-neutral-950 dark:hover:text-white transition-colors"
            >
              About
            </a>
            <a
              href="#skills"
              className="hover:text-neutral-950 dark:hover:text-white transition-colors"
            >
              Skills
            </a>
            <a
              href="#projects"
              className="hover:text-neutral-950 dark:hover:text-white transition-colors"
            >
              Projects
            </a>
            <a
              href="#services"
              className="hover:text-neutral-950 dark:hover:text-white transition-colors"
            >
              Services
            </a>
            <a
              href="#contact"
              className="hover:text-neutral-950 dark:hover:text-white transition-colors"
            >
              Contact
            </a>
            <Link
              href="/admin"
              className="hover:text-neutral-950 dark:hover:text-white transition-colors"
            >
              Admin
            </Link>
          </div>
        </div>

        <div className="pt-8 border-t border-neutral-200/70 dark:border-neutral-800/70 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-500 dark:text-neutral-400">
          <p suppressHydrationWarning>
            © {new Date().getFullYear()} Syamjith. All rights reserved.
          </p>

          <div className="flex items-center gap-4">
            <a
              href={SOCIAL_LINKS.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="hover:text-neutral-950 dark:hover:text-white transition-colors"
            >
              <FaGithub className="w-4 h-4" />
            </a>
            <a
              href={SOCIAL_LINKS.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="hover:text-neutral-950 dark:hover:text-white transition-colors"
            >
              <FaInstagram className="w-4 h-4" />
            </a>
            <a
              href={SOCIAL_LINKS.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className="hover:text-neutral-950 dark:hover:text-white transition-colors"
            >
              <FaWhatsapp className="w-4 h-4" />
            </a>
            <a
              href={SOCIAL_LINKS.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="hover:text-neutral-950 dark:hover:text-white transition-colors"
            >
              <FaLinkedin className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
