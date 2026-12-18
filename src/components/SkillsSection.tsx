import { portfolioData } from "@/data/portfolio";

export function SkillsSection() {
  return (
    <section id="skills" className="scroll-mt-20 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-10 flex flex-col gap-2">
          <span
            className="font-mono text-xs font-semibold uppercase tracking-widest"
            style={{ color: "var(--accent)" }}
          >
            04 / Technical Skills
          </span>
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
            Stack &amp; Capabilities
          </h2>
          <p
            className="max-w-2xl text-sm sm:text-base"
            style={{ color: "var(--text-secondary)" }}
          >
            Tools and frameworks I use daily across mobile, web, backend APIs,
            databases, and computer vision.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {portfolioData.skills.map((group) => (
            <div
              key={group.id}
              className="surface-card flex flex-col rounded-2xl p-6"
            >
              <div>
                <h3 className="text-base font-semibold">{group.title}</h3>
                <p
                  className="mt-1.5 text-xs leading-relaxed sm:text-sm"
                  style={{ color: "var(--text-secondary)" }}
                >
                  {group.description}
                </p>
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-lg border px-3 py-1 font-mono text-xs transition-colors hover:border-[var(--border-strong)]"
                    style={{
                      borderColor: "var(--border-subtle)",
                      backgroundColor: "var(--bg-secondary)",
                      color: "var(--text-primary)",
                    }}
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
