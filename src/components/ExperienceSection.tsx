"use client";

import { useState } from "react";
import { portfolioData } from "@/data/portfolio";
import { BriefcaseIcon } from "./Icons";

export function ExperienceSection() {
  const [expandedId, setExpandedId] = useState<string>(
    portfolioData.experiences[0].id
  );

  return (
    <section id="experience" className="scroll-mt-20 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-10 flex flex-col gap-2">
          <span
            className="font-mono text-xs font-semibold uppercase tracking-widest"
            style={{ color: "var(--accent)" }}
          >
            02 / Experience
          </span>
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
            Professional Journey
          </h2>
          <p
            className="max-w-2xl text-sm sm:text-base"
            style={{ color: "var(--text-secondary)" }}
          >
            Progression from cross-platform Flutter engineering to full-stack web
            systems, real-time features, and production deployments.
          </p>
        </div>

        <div className="relative space-y-6 before:absolute before:top-2 before:bottom-2 before:left-4 before:w-px before:bg-[var(--border-subtle)] sm:before:left-6">
          {portfolioData.experiences.map((exp) => {
            const isExpanded = expandedId === exp.id;
            return (
              <div key={exp.id} className="relative pl-11 sm:pl-16">
                <span
                  className="absolute top-6 left-2.5 flex h-3.5 w-3.5 items-center justify-center rounded-full border-2 sm:left-[18px]"
                  style={{
                    borderColor: exp.current
                      ? "var(--accent-secondary)"
                      : "var(--accent)",
                    backgroundColor: "var(--bg-primary)",
                  }}
                />

                <article className="surface-card rounded-2xl p-6 sm:p-7">
                  <div className="flex flex-col items-start justify-between gap-3 sm:flex-row">
                    <div>
                      <div className="flex flex-wrap items-center gap-2.5">
                        <h3 className="text-lg font-semibold sm:text-xl">
                          {exp.role}
                        </h3>
                        <span
                          className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium"
                          style={{
                            backgroundColor: "var(--accent-soft)",
                            color: "var(--accent)",
                          }}
                        >
                          <BriefcaseIcon className="h-3 w-3" />
                          {exp.company}
                        </span>
                        {exp.current && (
                          <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-xs font-medium text-emerald-400">
                            Current
                          </span>
                        )}
                      </div>
                      <p
                        className="mt-2 text-sm leading-relaxed"
                        style={{ color: "var(--text-secondary)" }}
                      >
                        {exp.summary}
                      </p>
                    </div>

                    <div className="flex shrink-0 items-center gap-3">
                      <span
                        className="whitespace-nowrap rounded-lg border px-3 py-1 font-mono text-xs"
                        style={{
                          borderColor: "var(--border-subtle)",
                          color: "var(--text-secondary)",
                        }}
                      >
                        {exp.period}
                      </span>
                    </div>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {exp.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border px-2.5 py-1 font-mono text-[11px]"
                        style={{
                          borderColor: "var(--border-subtle)",
                          backgroundColor: "var(--bg-secondary)",
                          color: "var(--text-secondary)",
                        }}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="mt-4">
                    <button
                      type="button"
                      onClick={() =>
                        setExpandedId(isExpanded ? "" : exp.id)
                      }
                      className="font-mono text-xs font-medium transition-colors hover:underline"
                      style={{ color: "var(--accent)" }}
                    >
                      {isExpanded
                        ? "Hide key responsibilities ↑"
                        : `View ${exp.highlights.length} responsibilities ↓`}
                    </button>

                    {isExpanded && (
                      <ul className="mt-4 grid gap-2 border-t pt-4 sm:grid-cols-2" style={{ borderColor: "var(--border-subtle)" }}>
                        {exp.highlights.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2.5 text-sm leading-relaxed"
                            style={{ color: "var(--text-secondary)" }}
                          >
                            <span
                              className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
                              style={{ backgroundColor: "var(--accent)" }}
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </article>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
