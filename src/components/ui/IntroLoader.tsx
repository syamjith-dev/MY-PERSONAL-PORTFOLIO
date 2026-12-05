"use client";

import React, { useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";

export function IntroLoader() {
  const [visible, setVisible] = useState(true);
  const [percent, setPercent] = useState(0);
  const overlayRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      setVisible(false);
      return;
    }

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const counter = { value: 0 };

    const overlay = overlayRef.current;
    const bar = barRef.current;
    if (!overlay || !bar) return;

    const chars = gsap.utils.toArray<HTMLElement>(".intro-char", overlay);
    const sub = overlay.querySelector(".intro-sub");
    const contents = gsap.utils.toArray<HTMLElement>(".intro-content", overlay);

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          document.body.style.overflow = prevOverflow;
          window.dispatchEvent(new Event("syamjith:intro-complete"));
          setVisible(false);
        },
      });

      if (chars.length > 0) {
        tl.from(chars, {
          y: 36,
          opacity: 0,
          duration: 0.45,
          stagger: 0.045,
          ease: "power3.out",
        });
      }
      if (sub) {
        tl.from(
          sub,
          {
            y: 14,
            opacity: 0,
            duration: 0.4,
            ease: "power2.out",
          },
          "-=0.2"
        );
      }
      tl.to(
        counter,
        {
          value: 100,
          duration: 1.1,
          ease: "power2.inOut",
          onUpdate: () => {
            setPercent(Math.round(counter.value));
          },
        },
        0.1
      )
        .to(
          bar,
          {
            scaleX: 1,
            duration: 1.1,
            ease: "power2.inOut",
          },
          0.1
        );
      if (contents.length > 0) {
        tl.to(contents, {
          opacity: 0,
          y: -18,
          duration: 0.35,
          ease: "power2.in",
        });
      }
      tl.to(
        overlay,
        {
          yPercent: -100,
          duration: 0.85,
          ease: "power4.inOut",
        },
        "-=0.1"
      );
    }, overlayRef);

    return () => {
      document.body.style.overflow = prevOverflow;
      ctx.revert();
    };
  }, []);

  const handleSkip = () => {
    document.body.style.overflow = "";
    window.dispatchEvent(new Event("syamjith:intro-complete"));
    setVisible(false);
  };

  if (!visible) return null;

  const title = "SYAMJITH";

  return (
    <div
      ref={overlayRef}
      role="dialog"
      aria-label="Portfolio loading intro"
      className="fixed inset-0 z-100 flex flex-col justify-between bg-neutral-950 text-neutral-50 dark:bg-black px-6 py-8 sm:px-12 sm:py-10 select-none"
    >
      {/* Top Bar */}
      <div className="intro-content flex items-center justify-between text-xs font-mono tracking-widest text-neutral-400 uppercase">
        <span>syamjith.dev</span>
        <button
          type="button"
          onClick={handleSkip}
          className="rounded-full border border-neutral-800 px-3 py-1 text-[11px] text-neutral-400 hover:text-white hover:border-neutral-600 transition-colors cursor-pointer"
        >
          Skip
        </button>
      </div>

      {/* Center Kinetic Typography */}
      <div className="intro-content flex flex-col items-center text-center">
        <div className="overflow-hidden">
          <h2 className="font-display text-5xl sm:text-7xl md:text-8xl font-semibold tracking-tight flex">
            {title.split("").map((char, idx) => (
              <span key={idx} className="intro-char inline-block">
                {char}
              </span>
            ))}
          </h2>
        </div>

        <p className="intro-sub mt-4 text-xs sm:text-sm font-mono uppercase tracking-[0.28em] text-neutral-400">
          Code · AI · Digital Craft
        </p>

        {/* Hairline Progress Bar */}
        <div className="mt-8 w-48 sm:w-64 h-px bg-neutral-800 overflow-hidden">
          <div
            ref={barRef}
            className="h-full w-full bg-white origin-left scale-x-0 will-change-transform"
          />
        </div>
      </div>

      {/* Bottom Counter */}
      <div className="intro-content flex items-center justify-between text-xs font-mono text-neutral-500">
        <span>KANNUR · INDIA</span>
        <span className="tabular-nums text-neutral-200">
          {String(percent).padStart(2, "0")}%
        </span>
      </div>
    </div>
  );
}
