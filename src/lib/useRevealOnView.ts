"use client";

import { useEffect, type RefObject } from "react";
import gsap from "gsap";

/**
 * Reliable IntersectionObserver + GSAP reveal that never leaves
 * elements stuck at opacity: 0 when scrolling fast or jumping via anchors.
 */
export function useRevealOnView(
  containerRef: RefObject<HTMLElement | null>,
  selector: string,
  deps: unknown[] = []
) {
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const targets = Array.from(container.querySelectorAll<HTMLElement>(selector));
    if (targets.length === 0) return;

    if (prefersReducedMotion) {
      targets.forEach((el) => {
        el.style.opacity = "1";
        el.style.transform = "none";
      });
      return;
    }

    let hasAnimated = false;

    const play = () => {
      if (hasAnimated) return;
      hasAnimated = true;
      gsap.fromTo(
        targets,
        { y: 20, opacity: 0, filter: "blur(6px)" },
        {
          y: 0,
          opacity: 1,
          filter: "blur(0px)",
          duration: 0.65,
          stagger: 0.06,
          ease: "power3.out",
          clearProps: "transform,opacity,filter",
        }
      );
    };

    // If already in viewport on mount, animate immediately
    const rect = container.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.95) {
      play();
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          play();
          observer.disconnect();
        }
      },
      { threshold: 0.04, rootMargin: "0px 0px -30px 0px" }
    );

    observer.observe(container);

    return () => {
      observer.disconnect();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}

export function handleSpotlightMove(e: React.MouseEvent<HTMLElement>) {
  const rect = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
  e.currentTarget.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
}
