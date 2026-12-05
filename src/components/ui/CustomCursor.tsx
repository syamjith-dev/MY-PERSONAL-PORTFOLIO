"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";

interface TrailPoint {
  x: number;
  y: number;
  life: number;
}

/**
 * Custom cursor matching the reference video:
 * - Small glowing comet head with a smooth tapering meteor tail when moving
 * - Clean small hollow ring when hovering over links, buttons, or interactive elements
 */
export function CustomCursor() {
  const ringRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isHoveringInteractive, setIsHoveringInteractive] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const isFinePointer = window.matchMedia(
      "(pointer: fine) and (hover: hover)"
    ).matches;
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (!isFinePointer || prefersReducedMotion) return;

    document.documentElement.classList.add("has-custom-cursor");

    const ring = ringRef.current;
    const canvas = canvasRef.current;
    if (!ring || !canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resizeCanvas = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    const xTo = gsap.quickTo(ring, "x", { duration: 0.08, ease: "power3.out" });
    const yTo = gsap.quickTo(ring, "y", { duration: 0.08, ease: "power3.out" });

    const points: TrailPoint[] = [];
    let cursorX = -100;
    let cursorY = -100;
    let lastX = 0;
    let lastY = 0;
    let hasLast = false;
    let rafId = 0;
    let hovering = false;

    const handleMouseMove = (e: MouseEvent) => {
      setVisible(true);
      cursorX = e.clientX;
      cursorY = e.clientY;
      xTo(e.clientX);
      yTo(e.clientY);

      const dx = hasLast ? e.clientX - lastX : 0;
      const dy = hasLast ? e.clientY - lastY : 0;
      lastX = e.clientX;
      lastY = e.clientY;
      hasLast = true;

      const speed = Math.hypot(dx, dy);
      if (speed > 0.4) {
        points.push({
          x: e.clientX,
          y: e.clientY,
          life: 1,
        });
        if (points.length > 22) {
          points.shift();
        }
      }

      const target = e.target as HTMLElement | null;
      const interactive = Boolean(
        target?.closest("a, button, input, textarea, select, label, [role='button']")
      );
      hovering = interactive;
      setIsHoveringInteractive(interactive);
    };

    const handleMouseDown = () => {
      gsap.to(ring, { scale: 0.8, duration: 0.1, ease: "power2.out" });
    };

    const handleMouseUp = () => {
      gsap.to(ring, { scale: 1, duration: 0.16, ease: "power2.out" });
    };

    const handleMouseLeave = () => {
      setVisible(false);
    };

    const render = () => {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      const isDark = document.documentElement.classList.contains("dark");
      const rgb = isDark ? "255, 255, 255" : "20, 20, 20";

      for (let i = points.length - 1; i >= 0; i--) {
        points[i].life -= 0.055;
        if (points[i].life <= 0) {
          points.splice(i, 1);
        }
      }

      // Draw smooth glowing comet/meteor tail
      if (points.length > 1) {
        ctx.save();
        ctx.shadowBlur = isDark ? 8 : 4;
        ctx.shadowColor = `rgba(${rgb}, 0.55)`;
        for (let i = 1; i < points.length; i++) {
          const prev = points[i - 1];
          const curr = points[i];
          const t = i / points.length;
          const alpha = Math.max(0, curr.life * t * 0.85);
          ctx.beginPath();
          ctx.moveTo(prev.x, prev.y);
          ctx.lineTo(curr.x, curr.y);
          ctx.strokeStyle = `rgba(${rgb}, ${alpha})`;
          ctx.lineWidth = Math.max(0.4, t * curr.life * 2.8);
          ctx.lineCap = "round";
          ctx.stroke();
        }
        ctx.restore();
      }

      // Draw small comet head when not hovering an interactive element
      if (!hovering && cursorX > 0 && cursorY > 0) {
        ctx.save();
        ctx.shadowBlur = isDark ? 10 : 5;
        ctx.shadowColor = `rgba(${rgb}, 0.7)`;
        ctx.beginPath();
        ctx.arc(cursorX, cursorY, 2.4, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${rgb}, 0.95)`;
        ctx.fill();
        ctx.restore();
      }

      rafId = window.requestAnimationFrame(render);
    };

    rafId = window.requestAnimationFrame(render);

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("mousedown", handleMouseDown);
    window.addEventListener("mouseup", handleMouseUp);
    document.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      document.documentElement.classList.remove("has-custom-cursor");
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resizeCanvas);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseup", handleMouseUp);
      document.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-200 transition-opacity duration-200 ${
        visible ? "opacity-100" : "opacity-0"
      }`}
    >
      <canvas ref={canvasRef} className="fixed inset-0 pointer-events-none" />

      {/* Hollow ring shown on link/button hover (matches video 00:02-00:03) */}
      <div
        ref={ringRef}
        className={`fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2 rounded-full border-[1.5px] border-neutral-900 dark:border-white transition-[width,height,opacity] duration-200 will-change-transform ${
          isHoveringInteractive
            ? "w-5 h-5 opacity-100"
            : "w-2 h-2 opacity-0"
        }`}
      />
    </div>
  );
}
