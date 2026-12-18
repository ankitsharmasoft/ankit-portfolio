"use client";

import { useState } from "react";
import { portfolioData } from "@/data/portfolio";
import {
  ArrowUpRightIcon,
  CheckIcon,
  CopyIcon,
  MailIcon,
  MapPinIcon,
} from "./Icons";

export function Hero() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(portfolioData.personal.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API may be blocked in restricted contexts.
    }
  };

  return (
    <section className="relative overflow-hidden pt-16 pb-20 sm:pt-24 sm:pb-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full opacity-25 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(34,211,238,0.45) 0%, rgba(52,211,153,0.18) 45%, transparent 72%)",
        }}
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <div
            className="mb-6 inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-medium"
            style={{
              borderColor: "var(--border-strong)",
              backgroundColor: "var(--accent-soft)",
              color: "var(--accent)",
            }}
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            {portfolioData.personal.availability}
          </div>

          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
            Hi, I&apos;m{" "}
            <span className="text-gradient">{portfolioData.personal.name}</span>
          </h1>

          <p
            className="mt-3 font-mono text-sm font-medium sm:text-base"
            style={{ color: "var(--accent)" }}
          >
            {portfolioData.personal.role}
          </p>

          <p
            className="mt-5 max-w-2xl text-base leading-relaxed sm:text-lg"
            style={{ color: "var(--text-secondary)" }}
          >
            {portfolioData.personal.tagline}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold text-slate-950 transition-transform hover:scale-[1.02]"
              style={{
                background:
                  "linear-gradient(135deg, var(--accent) 0%, var(--accent-secondary) 100%)",
              }}
            >
              Explore Work
              <ArrowUpRightIcon className="h-4 w-4" />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-xl border px-5 py-3 text-sm font-semibold transition-colors hover:border-[var(--border-strong)]"
              style={{
                borderColor: "var(--border-subtle)",
                backgroundColor: "var(--bg-elevated)",
              }}
            >
              <MailIcon className="h-4 w-4" />
              Contact Me
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-2 rounded-xl border px-4 py-3 font-mono text-xs transition-colors hover:border-[var(--border-strong)]"
              style={{
                borderColor: "var(--border-subtle)",
                backgroundColor: "var(--bg-elevated)",
                color: "var(--text-secondary)",
              }}
            >
              {copied ? (
                <>
                  <CheckIcon className="h-3.5 w-3.5 text-emerald-400" />
                  <span className="text-emerald-400">Copied!</span>
                </>
              ) : (
                <>
                  <CopyIcon className="h-3.5 w-3.5" />
                  <span>{portfolioData.personal.email}</span>
                </>
              )}
            </button>
          </div>

          <div
            className="mt-8 flex flex-wrap items-center gap-5 text-xs sm:text-sm"
            style={{ color: "var(--text-muted)" }}
          >
            <span className="inline-flex items-center gap-1.5">
              <MapPinIcon className="h-4 w-4 text-[var(--accent)]" />
              {portfolioData.personal.location}
            </span>
            <span className="h-1 w-1 rounded-full bg-slate-600" />
            <span>BCA, University of Rajasthan</span>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="surface-card relative rounded-2xl p-6 shadow-2xl">
            <div className="mb-4 flex items-center justify-between border-b pb-3" style={{ borderColor: "var(--border-subtle)" }}>
              <div className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
              </div>
              <span
                className="font-mono text-[11px]"
                style={{ color: "var(--text-muted)" }}
              >
                ankit.config.ts
              </span>
            </div>

            <pre className="whitespace-pre-wrap break-words font-mono text-xs leading-6">
              <code>
                <span style={{ color: "var(--code-keyword)" }}>const</span>{" "}
                <span style={{ color: "var(--code-ident)" }}>developer</span> ={" "}
                {"{\n"}
                {"  "}name:{" "}
                <span style={{ color: "var(--code-string)" }}>
                  &quot;Ankit Sharma&quot;
                </span>
                ,{"\n"}
                {"  "}experience:{" "}
                <span style={{ color: "var(--code-string)" }}>
                  &quot;3+ Years&quot;
                </span>
                ,{"\n"}
                {"  "}role:{" "}
                <span style={{ color: "var(--code-string)" }}>
                  &quot;SWE @ Groxlabs&quot;
                </span>
                ,{"\n"}
                {"  "}mobile: [
                <span style={{ color: "var(--code-string)" }}>
                  &quot;Flutter&quot;
                </span>
                ,{" "}
                <span style={{ color: "var(--code-string)" }}>
                  &quot;Dart&quot;
                </span>
                ,{" "}
                <span style={{ color: "var(--code-string)" }}>
                  &quot;GetX&quot;
                </span>
                ],{"\n"}
                {"  "}web: [
                <span style={{ color: "var(--code-string)" }}>
                  &quot;Next.js&quot;
                </span>
                ,{" "}
                <span style={{ color: "var(--code-string)" }}>
                  &quot;React&quot;
                </span>
                ,{" "}
                <span style={{ color: "var(--code-string)" }}>
                  &quot;TypeScript&quot;
                </span>
                ],{"\n"}
                {"  "}backend: [
                <span style={{ color: "var(--code-string)" }}>
                  &quot;Node.js&quot;
                </span>
                ,{" "}
                <span style={{ color: "var(--code-string)" }}>
                  &quot;Dart Shelf&quot;
                </span>
                ,{" "}
                <span style={{ color: "var(--code-string)" }}>
                  &quot;Socket.io&quot;
                </span>
                ],{"\n"}
                {"  "}data: [
                <span style={{ color: "var(--code-string)" }}>
                  &quot;MySQL&quot;
                </span>
                ,{" "}
                <span style={{ color: "var(--code-string)" }}>
                  &quot;Supabase&quot;
                </span>
                ,{" "}
                <span style={{ color: "var(--code-string)" }}>
                  &quot;Firebase&quot;
                </span>
                ],{"\n"}
                {"  "}aiVision: [
                <span style={{ color: "var(--code-string)" }}>
                  &quot;OCR&quot;
                </span>
                ,{" "}
                <span style={{ color: "var(--code-string)" }}>
                  &quot;YOLO&quot;
                </span>
                ,{" "}
                <span style={{ color: "var(--code-string)" }}>
                  &quot;PDF&quot;
                </span>
                ]{"\n"}
                {"};"}
              </code>
            </pre>

            <div className="mt-5 grid grid-cols-2 gap-3 border-t pt-4" style={{ borderColor: "var(--border-subtle)" }}>
              {portfolioData.stats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-xl border px-3 py-2.5"
                  style={{
                    borderColor: "var(--border-subtle)",
                    backgroundColor: "var(--bg-secondary)",
                  }}
                >
                  <div
                    className="text-[11px] uppercase tracking-wider"
                    style={{ color: "var(--text-muted)" }}
                  >
                    {stat.label}
                  </div>
                  <div className="mt-0.5 text-xs font-semibold sm:text-sm">
                    {stat.value}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
