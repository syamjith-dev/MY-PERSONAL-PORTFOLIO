"use client";

import React, { useMemo, useRef, useState } from "react";
import { AI_TOOLS, CORE_SKILLS } from "@/data/defaultPortfolio";
import { handleSpotlightMove, useRevealOnView } from "@/lib/useRevealOnView";

type FilterTab = "all" | "frontend" | "backend" | "ai";

export function SkillsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [filter, setFilter] = useState<FilterTab>("all");

  useRevealOnView(sectionRef, ".skill-card", [filter]);

  const filteredCore = useMemo(() => {
    if (filter === "all") return CORE_SKILLS;
    if (filter === "frontend") {
      return CORE_SKILLS.filter((s) =>
        ["Frontend", "Framework", "Styling", "Language"].includes(s.category)
      );
    }
    if (filter === "backend") {
      return CORE_SKILLS.filter((s) =>
        ["Backend", "Database", "Version Control"].includes(s.category)
      );
    }
    return [];
  }, [filter]);

  const showAiTools = filter === "all" || filter === "ai";

  return (
    <section
      id="skills"
      ref={sectionRef}
      aria-labelledby="skills-heading"
      className="py-24 sm:py-32 px-4 sm:px-6 lg:px-8 border-t border-neutral-200/80 dark:border-neutral-800/80"
    >
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-neutral-500 dark:text-neutral-400 mb-3">
              02 · Technical Stack
            </p>
            <h2
              id="skills-heading"
              className="font-display text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-neutral-950 dark:text-white"
            >
              Technologies &amp; AI Tools
            </h2>
            <p className="mt-4 text-base text-neutral-600 dark:text-neutral-400">
              The core web technologies I build with and the AI development tools
              I use to ship clean, tested features efficiently.
            </p>
          </div>

          {/* Interactive Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter skills and tools"
            className="inline-flex flex-wrap gap-1.5 rounded-full border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900/70 p-1 shadow-[0_1px_2px_rgba(0,0,0,0.04)]"
          >
            {(
              [
                { id: "all", label: "All" },
                { id: "frontend", label: "Frontend" },
                { id: "backend", label: "Backend & DB" },
                { id: "ai", label: "AI Tools" },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={filter === tab.id}
                onClick={() => setFilter(tab.id)}
                className={`rounded-full px-4 py-1.5 text-xs font-medium transition-all duration-200 cursor-pointer ${
                  filter === tab.id
                    ? "bg-neutral-950 dark:bg-white text-white dark:text-neutral-950 shadow-xs"
                    : "text-neutral-600 dark:text-neutral-400 hover:text-neutral-950 dark:hover:text-white"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Core Technologies */}
        {filteredCore.length > 0 && (
          <div className="mb-14">
            <h3 className="text-xs font-medium uppercase tracking-[0.18em] text-neutral-500 dark:text-neutral-400 mb-5">
              Core Engineering Stack
            </h3>
            <ul className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3.5">
              {filteredCore.map((skill) => (
                <li
                  key={skill.name}
                  onMouseMove={handleSpotlightMove}
                  className="skill-card interactive-card group rounded-2xl border border-neutral-200/90 dark:border-neutral-800 bg-white dark:bg-neutral-900/50 px-5 py-4 shadow-[0_1px_3px_rgba(0,0,0,0.04)] dark:shadow-none hover:shadow-[0_10px_28px_rgba(0,0,0,0.07)] hover:border-neutral-400 dark:hover:border-neutral-600 hover:-translate-y-1"
                >
                  <p className="font-medium text-neutral-950 dark:text-white text-sm sm:text-base transition-transform duration-200 group-hover:translate-x-0.5">
                    {skill.name}
                  </p>
                  <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-1">
                    {skill.category}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* AI Workflow Tools */}
        {showAiTools && (
          <div>
            <h3 className="text-xs font-medium uppercase tracking-[0.18em] text-neutral-500 dark:text-neutral-400 mb-5">
              AI-Assisted Development Tools
            </h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
              {AI_TOOLS.map((tool) => (
                <li
                  key={tool.name}
                  onMouseMove={handleSpotlightMove}
                  className="skill-card interactive-card group rounded-2xl border border-neutral-200/90 dark:border-neutral-800 bg-white dark:bg-neutral-900/40 px-5 py-4 shadow-[0_1px_3px_rgba(0,0,0,0.04)] dark:shadow-none hover:shadow-[0_10px_28px_rgba(0,0,0,0.07)] hover:border-neutral-400 dark:hover:border-neutral-600 hover:-translate-y-1"
                >
                  <p className="font-medium text-neutral-950 dark:text-white text-sm sm:text-base transition-transform duration-200 group-hover:translate-x-0.5">
                    {tool.name}
                  </p>
                  <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-1 leading-relaxed">
                    {tool.role}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}
