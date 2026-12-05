"use client";

import React, { useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Check, Copy } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);
import { FaGithub, FaInstagram, FaLinkedin, FaWhatsapp } from "react-icons/fa";
import type { PortfolioSettings } from "@/types/portfolio";
import { SOCIAL_LINKS } from "@/data/defaultPortfolio";
import { useRevealOnView } from "@/lib/useRevealOnView";
import { ParticleDispersionText } from "@/components/ui/ParticleDispersionText";

interface AboutSectionProps {
  settings: PortfolioSettings;
}

export function AboutSection({ settings }: AboutSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const [copied, setCopied] = useState(false);

  useRevealOnView(sectionRef, ".about-reveal");

  useLayoutEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!sectionRef.current || !cardRef.current) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px)", () => {
        if (!cardRef.current || !sectionRef.current) return;
        gsap.fromTo(
          cardRef.current,
          { y: 24 },
          {
            y: -24,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.9,
            },
          }
        );
      });
      return () => mm.revert();
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(settings.contactEmail);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="about"
      ref={sectionRef}
      aria-labelledby="about-heading"
      className="py-24 sm:py-32 px-4 sm:px-6 lg:px-8 border-t border-neutral-200/70 dark:border-neutral-800/70"
    >
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        {/* Left: Story */}
        <div className="lg:col-span-7">
          <p className="about-reveal text-xs font-medium uppercase tracking-[0.2em] text-neutral-500 dark:text-neutral-400 mb-3">
            01 · About Me
          </p>

          <h2
            id="about-heading"
            className="about-reveal font-display text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-neutral-950 dark:text-white leading-tight"
          >
            <ParticleDispersionText text={settings.aboutHeadline} align="left" />
          </h2>

          <p className="about-reveal mt-6 text-base sm:text-lg text-neutral-600 dark:text-neutral-400 leading-relaxed">
            {settings.aboutBio}
          </p>

          <p className="about-reveal mt-4 text-base text-neutral-600 dark:text-neutral-400 leading-relaxed">
            Based in {settings.location}, I work across the full stack with{" "}
            <span className="text-neutral-900 dark:text-neutral-200 font-medium">
              HTML, CSS, JavaScript, React, Next.js, TypeScript, Node.js,
              Express.js, and APIs
            </span>
            — pairing modern engineering fundamentals with AI tools like{" "}
            <span className="text-neutral-900 dark:text-neutral-200 font-medium">
              ChatGPT, Antigravity, Codex, GitHub Copilot, and Claude
            </span>
            .
          </p>

          {/* Actions & Socials */}
          <div className="about-reveal mt-8 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-2 rounded-full border border-neutral-300 dark:border-neutral-700 px-5 py-2.5 text-sm font-medium text-neutral-900 dark:text-neutral-100 hover:bg-neutral-950 hover:text-white dark:hover:bg-white dark:hover:text-neutral-950 transition-colors cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-emerald-500" />
                  <span>Copied {settings.contactEmail}</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" />
                  <span>Copy email</span>
                </>
              )}
            </button>

            <div className="flex items-center gap-2.5">
              <a
                href={SOCIAL_LINKS.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="w-10 h-10 rounded-full border border-neutral-200 dark:border-neutral-800 flex items-center justify-center text-neutral-700 dark:text-neutral-300 hover:border-neutral-950 dark:hover:border-white hover:text-neutral-950 dark:hover:text-white transition-colors"
              >
                <FaGithub className="w-4 h-4" />
              </a>
              <a
                href={SOCIAL_LINKS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram profile"
                className="w-10 h-10 rounded-full border border-neutral-200 dark:border-neutral-800 flex items-center justify-center text-neutral-700 dark:text-neutral-300 hover:border-neutral-950 dark:hover:border-white hover:text-neutral-950 dark:hover:text-white transition-colors"
              >
                <FaInstagram className="w-4 h-4" />
              </a>
              <a
                href={SOCIAL_LINKS.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="w-10 h-10 rounded-full border border-neutral-200 dark:border-neutral-800 flex items-center justify-center text-neutral-700 dark:text-neutral-300 hover:border-neutral-950 dark:hover:border-white hover:text-neutral-950 dark:hover:text-white transition-colors"
              >
                <FaWhatsapp className="w-4 h-4" />
              </a>
              <a
                href={SOCIAL_LINKS.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="w-10 h-10 rounded-full border border-neutral-200 dark:border-neutral-800 flex items-center justify-center text-neutral-700 dark:text-neutral-300 hover:border-neutral-950 dark:hover:border-white hover:text-neutral-950 dark:hover:text-white transition-colors"
              >
                <FaLinkedin className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Right: Portrait & Focus Specs Card */}
        <div ref={cardRef} className="lg:col-span-5 about-reveal will-change-transform">
          <div className="rounded-3xl border border-neutral-200/90 dark:border-neutral-800 bg-white dark:bg-neutral-900/60 p-6 sm:p-8 shadow-[0_2px_10px_rgba(0,0,0,0.04)] dark:shadow-none">
            <div className="overflow-hidden rounded-2xl border border-neutral-200/80 dark:border-neutral-800 mb-6 aspect-[4/4.3] bg-neutral-200 dark:bg-neutral-800">
              <img
                src="/images/myImage.webp"
                alt="Syamjith — Full-Stack Developer"
                width={480}
                height={520}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover object-top"
              />
            </div>

            <dl className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <dt className="text-neutral-500 dark:text-neutral-400 text-xs">
                  Role
                </dt>
                <dd className="font-medium text-neutral-950 dark:text-white mt-0.5">
                  AI-Assisted Full-Stack
                </dd>
              </div>
              <div>
                <dt className="text-neutral-500 dark:text-neutral-400 text-xs">
                  Location
                </dt>
                <dd className="font-medium text-neutral-950 dark:text-white mt-0.5">
                  Kannur, Kerala
                </dd>
              </div>
              <div>
                <dt className="text-neutral-500 dark:text-neutral-400 text-xs">
                  Core Focus
                </dt>
                <dd className="font-medium text-neutral-950 dark:text-white mt-0.5">
                  UI, Auth & APIs
                </dd>
              </div>
              <div>
                <dt className="text-neutral-500 dark:text-neutral-400 text-xs">
                  Workflow
                </dt>
                <dd className="font-medium text-neutral-950 dark:text-white mt-0.5">
                  Speed & Security
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
