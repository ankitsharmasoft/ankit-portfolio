import { portfolioData } from "@/data/portfolio";
import { GraduationCapIcon, LayersIcon, MapPinIcon } from "./Icons";

export function AboutSection() {
  return (
    <section id="about" className="scroll-mt-20 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-10 flex flex-col gap-2">
          <span
            className="font-mono text-xs font-semibold uppercase tracking-widest"
            style={{ color: "var(--accent)" }}
          >
            01 / About
          </span>
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
            Engineering mobile &amp; web products end to end
          </h2>
        </div>

        <div className="grid gap-6 lg:grid-cols-12">
          <div className="surface-card rounded-2xl p-6 sm:p-8 lg:col-span-7">
            <div className="mb-4 flex items-center gap-2.5">
              <span
                className="flex h-9 w-9 items-center justify-center rounded-xl"
                style={{
                  backgroundColor: "var(--accent-soft)",
                  color: "var(--accent)",
                }}
              >
                <LayersIcon className="h-4 w-4" />
              </span>
              <h3 className="text-base font-semibold">Professional Summary</h3>
            </div>
            <p
              className="text-sm leading-7 sm:text-base"
              style={{ color: "var(--text-secondary)" }}
            >
              {portfolioData.personal.summary}
            </p>
          </div>

          <div className="flex flex-col gap-6 lg:col-span-5">
            <div className="surface-card rounded-2xl p-6 sm:p-7">
              <div className="mb-4 flex items-center gap-2.5">
                <span
                  className="flex h-9 w-9 items-center justify-center rounded-xl"
                  style={{
                    backgroundColor: "var(--accent-soft)",
                    color: "var(--accent)",
                  }}
                >
                  <GraduationCapIcon className="h-4 w-4" />
                </span>
                <h3 className="text-base font-semibold">Education</h3>
              </div>
              <div className="space-y-1.5">
                <p className="font-semibold">{portfolioData.education.degree}</p>
                <p
                  className="text-sm"
                  style={{ color: "var(--text-secondary)" }}
                >
                  {portfolioData.education.institution}
                </p>
                <p
                  className="font-mono text-xs"
                  style={{ color: "var(--accent)" }}
                >
                  {portfolioData.education.period}
                </p>
              </div>
            </div>

            <div className="surface-card rounded-2xl p-6 sm:p-7">
              <div className="mb-3 flex items-center gap-2.5">
                <span
                  className="flex h-9 w-9 items-center justify-center rounded-xl"
                  style={{
                    backgroundColor: "var(--accent-soft)",
                    color: "var(--accent)",
                  }}
                >
                  <MapPinIcon className="h-4 w-4" />
                </span>
                <h3 className="text-base font-semibold">Base &amp; Focus</h3>
              </div>
              <p
                className="text-sm leading-relaxed"
                style={{ color: "var(--text-secondary)" }}
              >
                Based in{" "}
                <span className="font-medium text-[var(--text-primary)]">
                  {portfolioData.personal.location}
                </span>
                . Specialized in clean architecture, real-time sockets, REST APIs,
                B2B mobile commerce, and applied AI/ML computer vision.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
