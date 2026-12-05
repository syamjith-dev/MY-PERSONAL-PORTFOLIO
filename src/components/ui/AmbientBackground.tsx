"use client";

import React, { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * GPU-accelerated, theme-optimized ambient background with drifting
 * monochrome orbs, scroll-scrubbed depth parallax, and subtle dot grid.
 */
export function AmbientBackground() {
  const containerRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const container = containerRef.current;
    if (!container) return;

    const ctx = gsap.context(() => {
      const orb1 = container.querySelector(".ambient-orb-1");
      const orb2 = container.querySelector(".ambient-orb-2");
      const orb3 = container.querySelector(".ambient-orb-3");

      if (orb1) {
        gsap.to(orb1, {
          x: 45,
          y: -35,
          scale: 1.06,
          duration: 14,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
      }

      if (orb2) {
        gsap.to(orb2, {
          x: -40,
          y: 30,
          scale: 0.94,
          duration: 18,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
      }

      if (orb3) {
        gsap.to(orb3, {
          x: 25,
          y: 40,
          duration: 16,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
      }

      // GPU-accelerated scroll-scrubbed depth parallax
      gsap.to(container, {
        y: -80,
        ease: "none",
        scrollTrigger: {
          trigger: document.documentElement,
          start: "top top",
          end: "bottom bottom",
          scrub: 1,
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      {/* Subtle architectural dot/line grid */}
      <div
        className="absolute inset-0 opacity-[0.035] dark:opacity-[0.055] text-neutral-900 dark:text-neutral-100"
        style={{
          backgroundImage:
            "radial-gradient(currentColor 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />

      {/* Drifting monochrome ambient orbs optimized for both light & dark modes */}
      <div className="ambient-orb-1 will-change-transform absolute -top-32 -left-24 h-1054w-105nded-full bg-neutral-200/60 dark:bg-neutral-800/35 blur-3xl" />
      <div className="ambient-orb-2 will-change-transform absolute top-[38%] -right-28 h-115 w-115 rounded-full bg-neutral-200/50 dark:bg-neutral-800/30 blur-3xl" />
      <div className="ambient-orb-3 will-change-transform absolute -bottom-36 left-[25%] h-95 w-95 rounded-full bg-neutral-200/55 dark:bg-neutral-900/50 blur-3xl" />
    </div>
  );
}
