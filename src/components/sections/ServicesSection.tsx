"use client";

import React, { useRef } from "react";
import { Check } from "lucide-react";
import { SERVICES } from "@/data/defaultPortfolio";
import { handleSpotlightMove, useRevealOnView } from "@/lib/useRevealOnView";

export function ServicesSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useRevealOnView(sectionRef, ".service-card");

  return (
    <section
      id="services"
      ref={sectionRef}
      aria-labelledby="services-heading"
      className="py-24 sm:py-32 px-4 sm:px-6 lg:px-8 border-t border-neutral-200/80 dark:border-neutral-800/80"
    >
      <div className="max-w-6xl mx-auto">
        <div className="max-w-2xl mb-14">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-neutral-500 dark:text-neutral-400 mb-3">
            05 · Services
          </p>
          <h2
            id="services-heading"
            className="font-display text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-neutral-950 dark:text-white"
          >
            What I Can Build
          </h2>
          <p className="mt-4 text-base text-neutral-600 dark:text-neutral-400">
            Focused web solutions for individuals, startups, and businesses
            looking for speed, clarity, and reliability.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {SERVICES.map((service) => (
            <article
              key={service.number}
              onMouseMove={handleSpotlightMove}
              className="service-card interactive-card rounded-3xl border border-neutral-200/90 dark:border-neutral-800 bg-white dark:bg-neutral-900/50 p-7 sm:p-8 flex flex-col justify-between shadow-[0_1px_3px_rgba(0,0,0,0.04)] dark:shadow-none hover:shadow-[0_14px_34px_rgba(0,0,0,0.07)] hover:border-neutral-400 dark:hover:border-neutral-600 hover:-translate-y-1"
            >
              <div>
                <span className="font-mono text-xs text-neutral-400 dark:text-neutral-500">
                  {service.number}
                </span>
                <h3 className="font-display text-2xl font-semibold text-neutral-950 dark:text-white mt-3">
                  {service.title}
                </h3>
                <p className="mt-3 text-sm sm:text-base text-neutral-600 dark:text-neutral-400 leading-relaxed">
                  {service.description}
                </p>
              </div>

              <ul className="mt-7 pt-6 border-t border-neutral-200/70 dark:border-neutral-800/70 space-y-2.5">
                {service.deliverables.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2.5 text-sm text-neutral-700 dark:text-neutral-300"
                  >
                    <Check className="w-4 h-4 text-neutral-900 dark:text-white shrink-0" />
                    <span>{item}</span>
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
