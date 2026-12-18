"use client";

import { useState } from "react";
import {
  portfolioData,
  type ProjectCategory,
} from "@/data/portfolio";
import { ArrowUpRightIcon, CpuIcon, LayersIcon, SmartphoneIcon } from "./Icons";

const categories: ProjectCategory[] = ["All", "Full-Stack", "Flutter", "AI / ML"];

function CategoryIcon({ category }: { category: Exclude<ProjectCategory, "All"> }) {
  if (category === "Flutter") return <SmartphoneIcon className="h-4 w-4" />;
  if (category === "AI / ML") return <CpuIcon className="h-4 w-4" />;
  return <LayersIcon className="h-4 w-4" />;
}

export function ProjectsSection() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("All");

  const filtered =
    activeCategory === "All"
      ? portfolioData.projects
      : portfolioData.projects.filter((p) => p.category === activeCategory);

  return (
    <section id="projects" className="scroll-mt-20 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div className="flex flex-col gap-2">
            <span
              className="font-mono text-xs font-semibold uppercase tracking-widest"
              style={{ color: "var(--accent)" }}
            >
              03 / Selected Work
            </span>
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
              Featured Engineering Systems
            </h2>
            <p
              className="max-w-xl text-sm sm:text-base"
              style={{ color: "var(--text-secondary)" }}
            >
              Key systems architected across mobile marketplaces, real-time web
              platforms, and applied AI/ML computer vision.
            </p>
          </div>

          <div
            className="inline-flex flex-wrap gap-1.5 rounded-xl border p-1"
            style={{
              borderColor: "var(--border-subtle)",
              backgroundColor: "var(--bg-elevated)",
            }}
            role="tablist"
            aria-label="Filter projects by category"
          >
            {categories.map((cat) => {
              const active = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(cat)}
                  className="rounded-lg px-3 py-1.5 text-xs font-medium transition-all"
                  style={
                    active
                      ? {
                          backgroundColor: "var(--accent-soft)",
                          color: "var(--accent)",
                          border: "1px solid var(--border-strong)",
                        }
                      : {
                          color: "var(--text-secondary)",
                          border: "1px solid transparent",
                        }
                  }
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {filtered.map((project) => (
            <article
              key={project.id}
              className="surface-card flex flex-col justify-between rounded-2xl p-6 sm:p-7"
            >
              <div>
                <div className="mb-4 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <span
                      className="flex h-9 w-9 items-center justify-center rounded-xl"
                      style={{
                        backgroundColor: "var(--accent-soft)",
                        color: "var(--accent)",
                      }}
                    >
                      <CategoryIcon category={project.category} />
                    </span>
                    <div>
                      <span
                        className="font-mono text-[11px]"
                        style={{ color: "var(--text-muted)" }}
                      >
                        {project.subtitle}
                      </span>
                    </div>
                  </div>
                  <span
                    className="rounded-full border px-2.5 py-0.5 font-mono text-[11px]"
                    style={{
                      borderColor: "var(--border-strong)",
                      color: "var(--accent)",
                    }}
                  >
                    {project.badge}
                  </span>
                </div>

                <h3 className="text-xl font-semibold tracking-tight">
                  {project.title}
                </h3>

                <p
                  className="mt-2.5 text-sm leading-relaxed"
                  style={{ color: "var(--text-secondary)" }}
                >
                  {project.description}
                </p>

                <ul className="mt-5 space-y-2">
                  {project.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-xs leading-relaxed sm:text-sm"
                      style={{ color: "var(--text-secondary)" }}
                    >
                      <span
                        className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full"
                        style={{ backgroundColor: "var(--accent-secondary)" }}
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div
                className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t pt-4"
                style={{ borderColor: "var(--border-subtle)" }}
              >
                <div className="flex flex-wrap gap-1.5">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border px-2 py-0.5 font-mono text-[11px]"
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

                {(project.liveUrl || project.repoUrl) && (
                  <div className="flex items-center gap-3">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-semibold hover:underline"
                        style={{ color: "var(--accent)" }}
                      >
                        Live
                        <ArrowUpRightIcon className="h-3.5 w-3.5" />
                      </a>
                    )}
                    {project.repoUrl && (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-semibold hover:underline"
                        style={{ color: "var(--accent)" }}
                      >
                        Code
                        <ArrowUpRightIcon className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
