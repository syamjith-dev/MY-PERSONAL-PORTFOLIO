"use client";

import React, { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);
import { FaGithub } from "react-icons/fa";
import type { Project } from "@/types/portfolio";
import { handleSpotlightMove, useRevealOnView } from "@/lib/useRevealOnView";

interface ProjectsSectionProps {
  projects: Project[];
}

export function ProjectsSection({ projects }: ProjectsSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useRevealOnView(sectionRef, ".project-card", [projects.length]);

  useLayoutEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const imgs = gsap.utils.toArray<HTMLElement>(".project-parallax-img", section);
      imgs.forEach((img) => {
        gsap.fromTo(
          img,
          { yPercent: -5, scale: 1.08 },
          {
            yPercent: 5,
            scale: 1.08,
            ease: "none",
            scrollTrigger: {
              trigger: img.closest("article") || img,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.8,
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [projects.length]);

  return (
    <section
      id="projects"
      ref={sectionRef}
      aria-labelledby="projects-heading"
      className="py-24 sm:py-32 px-4 sm:px-6 lg:px-8 border-t border-neutral-200/80 dark:border-neutral-800/80"
    >
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-14">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-neutral-500 dark:text-neutral-400 mb-3">
              03 · Selected Work
            </p>
            <h2
              id="projects-heading"
              className="font-display text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-neutral-950 dark:text-white"
            >
              Featured Projects
            </h2>
          </div>
          <p className="text-sm text-neutral-600 dark:text-neutral-400 max-w-sm">
            Real-world web applications built with clean UI, responsive
            layouts, and full-stack architecture.
          </p>
        </div>

        {projects.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-neutral-300 dark:border-neutral-800 bg-white dark:bg-transparent p-12 text-center text-neutral-500 dark:text-neutral-400">
            No published projects yet. Add or publish projects from the{" "}
            <a href="/admin" className="underline text-neutral-900 dark:text-white">
              admin panel
            </a>
            .
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {projects.map((project) => (
              <article
                key={project.id}
                onMouseMove={handleSpotlightMove}
                className="project-card interactive-card group rounded-3xl border border-neutral-200/90 dark:border-neutral-800 bg-white dark:bg-neutral-900/50 overflow-hidden shadow-[0_2px_8px_rgba(0,0,0,0.04)] dark:shadow-none hover:shadow-[0_18px_40px_rgba(0,0,0,0.08)] hover:border-neutral-400 dark:hover:border-neutral-600 hover:-translate-y-1.5"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-neutral-100 dark:bg-neutral-900 border-b border-neutral-200/80 dark:border-neutral-800/80">
                  <img
                    src={project.image}
                    alt={`${project.title} project preview`}
                    width={1200}
                    height={750}
                    loading="lazy"
                    decoding="async"
                    className="project-parallax-img w-full h-full object-cover will-change-transform transition-transform duration-700 ease-out group-hover:scale-[1.12]"
                  />
                </div>

                <div className="p-6 sm:p-8">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center rounded-full border border-neutral-200 dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-800/50 px-3 py-1 text-xs font-medium text-neutral-700 dark:text-neutral-300">
                      {project.category}
                    </span>
                  </div>

                  <h3 className="font-display text-2xl sm:text-3xl font-semibold text-neutral-950 dark:text-white mt-4">
                    {project.title}
                  </h3>

                  <p className="mt-3 text-sm sm:text-base text-neutral-600 dark:text-neutral-400 leading-relaxed">
                    {project.description}
                  </p>

                  <ul className="flex flex-wrap gap-2 mt-5">
                    {project.technologies.map((tech) => (
                      <li
                        key={tech}
                        className="rounded-full bg-neutral-100 dark:bg-neutral-800/80 px-3 py-1 text-xs font-medium text-neutral-700 dark:text-neutral-300"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap items-center gap-3 mt-7 pt-6 border-t border-neutral-200/80 dark:border-neutral-800/80">
                    {project.liveLink && (
                      <a
                        href={project.liveLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group/btn inline-flex items-center gap-1.5 rounded-full bg-neutral-950 dark:bg-white text-white dark:text-neutral-950 px-5 py-2.5 text-xs sm:text-sm font-medium transition-all hover:opacity-90 hover:-translate-y-0.5"
                      >
                        <span>Live Demo</span>
                        <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                      </a>
                    )}

                    {project.githubLink && (
                      <a
                        href={project.githubLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full border border-neutral-300 dark:border-neutral-700 px-5 py-2.5 text-xs sm:text-sm font-medium text-neutral-900 dark:text-neutral-100 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
                      >
                        <FaGithub className="w-3.5 h-3.5" />
                        <span>GitHub</span>
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
