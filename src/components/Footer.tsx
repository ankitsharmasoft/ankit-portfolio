import { portfolioData } from "@/data/portfolio";

export function Footer() {
  return (
    <footer
      className="mt-auto border-t py-8"
      style={{ borderColor: "var(--border-subtle)" }}
    >
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 text-xs sm:flex-row sm:px-6" style={{ color: "var(--text-muted)" }}>
        <p>
          © 2026 {portfolioData.personal.name}. Built with Next.js &amp;
          Tailwind CSS.
        </p>
        <div className="flex items-center gap-5">
          <a href="#about" className="hover:text-[var(--accent)]">
            About
          </a>
          <a href="#experience" className="hover:text-[var(--accent)]">
            Experience
          </a>
          <a href="#projects" className="hover:text-[var(--accent)]">
            Projects
          </a>
          <a href="#" className="hover:text-[var(--accent)]">
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
