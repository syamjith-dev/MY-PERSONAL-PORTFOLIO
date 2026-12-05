"use client";

import React, { useRef } from "react";
import gsap from "gsap";

interface ParticleDispersionTextProps {
  text: string;
  className?: string;
  align?: "center" | "left";
}

/**
 * Interactive text effect inspired by the reference video:
 * characters near the cursor smoothly disperse with subtle blur & offset
 * and settle back cleanly as the cursor passes.
 */
export function ParticleDispersionText({
  text,
  className = "",
  align = "center",
}: ParticleDispersionTextProps) {
  const containerRef = useRef<HTMLSpanElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLSpanElement>) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const container = containerRef.current;
    if (!container) return;

    const chars = container.querySelectorAll<HTMLSpanElement>(".disp-char");
    chars.forEach((char) => {
      const rect = char.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = cx - e.clientX;
      const dy = cy - e.clientY;
      const dist = Math.hypot(dx, dy);
      const radius = 95;

      if (dist < radius) {
        const force = (1 - dist / radius) * 14;
        const angle = Math.atan2(dy, dx);
        gsap.to(char, {
          x: Math.cos(angle) * force,
          y: Math.sin(angle) * force - 2,
          opacity: 0.25 + (dist / radius) * 0.75,
          filter: `blur(${((1 - dist / radius) * 3.5).toFixed(1)}px)`,
          duration: 0.25,
          ease: "power2.out",
        });
      } else {
        gsap.to(char, {
          x: 0,
          y: 0,
          opacity: 1,
          filter: "blur(0px)",
          duration: 0.45,
          ease: "power3.out",
        });
      }
    });
  };

  const handleMouseLeave = () => {
    const container = containerRef.current;
    if (!container) return;
    const chars = container.querySelectorAll<HTMLSpanElement>(".disp-char");
    gsap.to(chars, {
      x: 0,
      y: 0,
      opacity: 1,
      filter: "blur(0px)",
      duration: 0.5,
      stagger: 0.01,
      ease: "power3.out",
    });
  };

  return (
    <span
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`inline-flex flex-wrap ${
        align === "left" ? "justify-start" : "justify-center"
      } ${className}`}
    >
      {text.split("").map((char, idx) => (
        <span
          key={idx}
          className="disp-char inline-block will-change-transform"
        >
          {char === " " ? "\u00A0" : char}
        </span>
      ))}
    </span>
  );
}
