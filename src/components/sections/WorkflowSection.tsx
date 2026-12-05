"use client";

import React, { useRef } from "react";
import { WORKFLOW_STEPS } from "@/data/defaultPortfolio";
import { handleSpotlightMove, useRevealOnView } from "@/lib/useRevealOnView";

export function WorkflowSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useRevealOnView(sectionRef, ".workflow-step");

  return (
    <section
      id="workflow"
      ref={sectionRef}
      aria-labelledby="workflow-heading"
      className="py-24 sm:py-32 px-4 sm:px-6 lg:px-8 border-t border-neutral-200/80 dark:border-neutral-800/80"
    >
      <div className="max-w-6xl mx-auto">
        <div className="max-w-2xl mb-14">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-neutral-500 dark:text-neutral-400 mb-3">
            04 · Development Workflow
          </p>
          <h2
            id="workflow-heading"
            className="font-display text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-neutral-950 dark:text-white"
          >
            How I Build &amp; Ship
          </h2>
          <p className="mt-4 text-base text-neutral-600 dark:text-neutral-400">
            A structured, AI-assisted engineering process that balances rapid
            delivery with clean code, security checks, and polish.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {WORKFLOW_STEPS.map((item) => (
            <article
              key={item.step}
              onMouseMove={handleSpotlightMove}
              className="workflow-step interactive-card rounded-3xl border border-neutral-200/90 dark:border-neutral-800 bg-white dark:bg-neutral-900/40 p-6 sm:p-7 flex flex-col justify-between shadow-[0_1px_3px_rgba(0,0,0,0.04)] dark:shadow-none hover:shadow-[0_12px_30px_rgba(0,0,0,0.07)] hover:border-neutral-400 dark:hover:border-neutral-600 hover:-translate-y-1"
            >
              <div>
                <span className="font-mono text-xs text-neutral-400 dark:text-neutral-500">
                  {item.step}
                </span>
                <h3 className="font-display text-xl font-semibold text-neutral-950 dark:text-white mt-3">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                  {item.description}
                </p>
              </div>

              <ul className="mt-6 pt-5 border-t border-neutral-200/70 dark:border-neutral-800/70 flex flex-wrap gap-1.5">
                {item.focus.map((tag) => (
                  <li
                    key={tag}
                    className="rounded-full bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 px-2.5 py-1 text-[11px] font-medium text-neutral-600 dark:text-neutral-400"
                  >
                    {tag}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
