"use client";

import React, { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, Terminal, Code2, Cpu } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);
import { SyamjithPortraitSvg } from "@/components/ui/SyamjithPortraitSvg";
import type { PortfolioSettings } from "@/types/portfolio";

interface HeroSectionProps {
  settings: PortfolioSettings;
}

export function HeroSection({ settings }: HeroSectionProps) {
  const rootRef = useRef<HTMLElement>(null);
  const portraitRef = useRef<HTMLDivElement>(null);
  const bgLayerRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) return;

    const playHeroEntrance = () => {
      if (!rootRef.current) return;
      const staggerTargets = gsap.utils.toArray<HTMLElement>(
        ".hero-stagger",
        rootRef.current
      );
      if (staggerTargets.length === 0) return;
      gsap.fromTo(
        staggerTargets,
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.08,
          ease: "power3.out",
          clearProps: "transform,opacity",
        }
      );
    };

    const ctx = gsap.context(() => {
      const floatTargets = gsap.utils.toArray<HTMLElement>(
        ".hero-float-slow",
        rootRef.current
      );
      if (floatTargets.length > 0) {
        gsap.to(floatTargets, {
          y: -10,
          duration: 3.6,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          stagger: 0.5,
        });
      }

      // Subtle GPU scroll parallax as user scrolls out of Hero
      if (bgLayerRef.current && rootRef.current) {
        gsap.to(bgLayerRef.current, {
          y: -70,
          ease: "none",
          scrollTrigger: {
            trigger: rootRef.current,
            start: "top top",
            end: "bottom top",
            scrub: 0.8,
          },
        });
      }

      if (portraitRef.current && rootRef.current) {
        gsap.to(portraitRef.current, {
          y: -28,
          ease: "none",
          scrollTrigger: {
            trigger: rootRef.current,
            start: "top top",
            end: "bottom top",
            scrub: 0.8,
          },
        });
      }
    }, rootRef);

    window.addEventListener("syamjith:intro-complete", playHeroEntrance, {
      once: true,
    });

    return () => {
      window.removeEventListener("syamjith:intro-complete", playHeroEntrance);
      ctx.revert();
    };
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !bgLayerRef.current ||
      !portraitRef.current
    ) {
      return;
    }

    const rect = e.currentTarget.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width - 0.5;
    const relY = (e.clientY - rect.top) / rect.height - 0.5;

    gsap.to(bgLayerRef.current, {
      x: relX * -18,
      y: relY * -18,
      duration: 0.7,
      ease: "power2.out",
    });

    gsap.to(portraitRef.current, {
      x: relX * 8,
      y: relY * 8,
      duration: 0.7,
      ease: "power2.out",
    });
  };

  return (
    <section
      id="home"
      ref={rootRef}
      onMouseMove={handleMouseMove}
      className="relative min-h-dvh flex items-center justify-center overflow-hidden pt-20 pb-10 px-4 sm:px-6 lg:px-8"
    >
      {/* Animated Architectural Background */}
      <div
        ref={bgLayerRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 select-none overflow-hidden"
      >
        {/* Subtle grid */}
        <div
          className="absolute inset-0 opacity-[0.04] dark:opacity-[0.06]"
          style={{
            backgroundImage:
              "linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)",
            backgroundSize: "64px 64px",
          }}
        />

        {/* Connecting lines SVG */}
        <svg
          className="absolute inset-0 w-full h-full opacity-[0.12] dark:opacity-[0.14]"
          viewBox="0 0 1440 900"
          fill="none"
          preserveAspectRatio="xMidYMid slice"
        >
          <path
            d="M140 220 C 360 220, 420 420, 720 420 C 1020 420, 1080 240, 1300 240"
            stroke="currentColor"
            strokeWidth="1"
            strokeDasharray="4 6"
          />
          <path
            d="M180 680 C 420 680, 480 500, 720 500 C 960 500, 1060 660, 1260 660"
            stroke="currentColor"
            strokeWidth="1"
            strokeDasharray="4 6"
          />
          <circle cx="140" cy="220" r="3.5" fill="currentColor" />
          <circle cx="1300" cy="240" r="3.5" fill="currentColor" />
          <circle cx="180" cy="680" r="3.5" fill="currentColor" />
          <circle cx="1260" cy="660" r="3.5" fill="currentColor" />
        </svg>

        {/* Top-left subtle code snippet */}
        <div className="hero-float-slow hidden md:block absolute top-28 left-8 lg:left-16 rounded-xl border border-neutral-200/80 dark:border-neutral-800/80 bg-white/70 dark:bg-neutral-900/70 backdrop-blur-sm px-4 py-3 text-[11px] font-mono text-neutral-500 dark:text-neutral-400 shadow-xs">
          <div className="flex items-center gap-2 mb-1.5 text-neutral-400">
            <Code2 className="w-3.5 h-3.5" />
            <span>api/portfolio.ts</span>
          </div>
          <pre className="leading-relaxed">
            {`export async function GET() {\n  return NextResponse.json(data);\n}`}
          </pre>
        </div>

        {/* Top-right subtle terminal element */}
        <div className="hero-float-slow hidden md:block absolute top-32 right-8 lg:right-16 rounded-xl border border-neutral-200/80 dark:border-neutral-800/80 bg-white/70 dark:bg-neutral-900/70 backdrop-blur-sm px-4 py-3 text-[11px] font-mono text-neutral-500 dark:text-neutral-400 shadow-xs">
          <div className="flex items-center gap-2 mb-1.5 text-neutral-400">
            <Terminal className="w-3.5 h-3.5" />
            <span>terminal</span>
          </div>
          <p>$ next build --turbopack</p>
          <p className="text-neutral-700 dark:text-neutral-300 mt-0.5">
            ✓ Ready in production
          </p>
        </div>

        {/* Bottom-left subtle UI fragment */}
        <div className="hero-float-slow hidden lg:flex items-center gap-3 absolute bottom-28 left-16 rounded-xl border border-neutral-200/80 dark:border-neutral-800/80 bg-white/70 dark:bg-neutral-900/70 backdrop-blur-sm px-4 py-3 text-xs text-neutral-500 dark:text-neutral-400 shadow-xs">
          <Cpu className="w-4 h-4 text-neutral-700 dark:text-neutral-300" />
          <span>Auth · Validation · Responsive UI</span>
        </div>

        {/* Bottom-right subtle UI wireframe */}
        <div className="hero-float-slow hidden lg:block absolute bottom-28 right-16 w-44 rounded-xl border border-neutral-200/80 dark:border-neutral-800/80 bg-white/70 dark:bg-neutral-900/70 backdrop-blur-sm p-3 shadow-xs">
          <div className="h-2 w-16 rounded-full bg-neutral-300 dark:bg-neutral-700 mb-2" />
          <div className="h-1.5 w-full rounded-full bg-neutral-200 dark:bg-neutral-800 mb-1.5" />
          <div className="h-1.5 w-3/4 rounded-full bg-neutral-200 dark:bg-neutral-800" />
        </div>
      </div>

      {/* Main Centered Hero Content */}
      <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center text-center">
        {/* Availability badge */}
        <div className="hero-stagger inline-flex items-center gap-2 rounded-full border border-neutral-200 dark:border-neutral-800 bg-white/85 dark:bg-neutral-900/80 px-3.5 py-1 text-xs font-medium text-neutral-700 dark:text-neutral-300 mb-4 shadow-xs">
          <span className="h-2 w-2 rounded-full bg-emerald-500" />
          <span>{settings.availabilityText}</span>
        </div>

        {/* Centered Vector-Style SVG Portrait */}
        <div
          ref={portraitRef}
          className="hero-stagger group relative mb-4 transition-transform duration-500 hover:scale-[1.02]"
        >
          <SyamjithPortraitSvg className="w-36 h-40 sm:w-44 sm:h-48 lg:w-44 lg:h-48 text-neutral-900 dark:text-neutral-100 drop-shadow-sm" />
        </div>

        {/* Identity label */}
        <p className="hero-stagger text-[11px] sm:text-xs font-medium uppercase tracking-[0.22em] text-neutral-500 dark:text-neutral-400 mb-2.5">
          Syamjith · Full-Stack Developer · {settings.location}
        </p>

        {/* Headline */}
        <h1 className="hero-stagger font-display text-3xl sm:text-5xl lg:text-[3.5rem] font-semibold tracking-tight text-neutral-950 dark:text-white leading-[1.06] max-w-3xl">
          {settings.heroHeadline}
        </h1>

        {/* Tagline */}
        <p className="hero-stagger mt-3.5 text-sm sm:text-base text-neutral-600 dark:text-neutral-400 max-w-2xl leading-relaxed">
          {settings.heroTagline}
        </p>

        {/* CTA Buttons */}
        <div className="hero-stagger mt-6 flex flex-wrap items-center justify-center gap-3.5">
          <a
            href="#projects"
            className="inline-flex items-center gap-2 rounded-full bg-neutral-950 dark:bg-white text-white dark:text-neutral-950 px-6 py-3 text-sm font-medium transition-all duration-300 hover:opacity-90 hover:-translate-y-0.5"
          >
            <span>View Selected Work</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>

          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-full border border-neutral-300 dark:border-neutral-700 bg-white/70 dark:bg-transparent px-6 py-3 text-sm font-medium text-neutral-900 dark:text-neutral-100 transition-all duration-300 hover:bg-neutral-100 dark:hover:bg-neutral-900 hover:-translate-y-0.5"
          >
            <span>Start a Conversation</span>
          </a>
        </div>
      </div>
    </section>
  );
}
