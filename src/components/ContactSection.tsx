"use client";

import { useState, type FormEvent } from "react";
import { portfolioData } from "@/data/portfolio";
import {
  CheckIcon,
  CopyIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
  SendIcon,
} from "./Icons";

export function ContactSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "sent">("idle");
  const [copiedField, setCopiedField] = useState<"email" | "phone" | null>(null);

  const handleCopy = async (value: string, field: "email" | "phone") => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      // Clipboard API may be unavailable in restricted contexts.
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `Portfolio Inquiry from ${name.trim() || "Visitor"}`
    );
    const body = encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`
    );
    window.location.href = `mailto:${portfolioData.personal.email}?subject=${subject}&body=${body}`;
    setStatus("sent");
  };

  return (
    <section id="contact" className="scroll-mt-20 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-10 flex flex-col gap-2">
          <span
            className="font-mono text-xs font-semibold uppercase tracking-widest"
            style={{ color: "var(--accent)" }}
          >
            05 / Contact
          </span>
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
            Let&apos;s build something together
          </h2>
          <p
            className="max-w-xl text-sm sm:text-base"
            style={{ color: "var(--text-secondary)" }}
          >
            Looking for a Full-Stack or Flutter Developer? Reach out directly via
            email, phone, or send a quick message below.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-5">
            <div className="surface-card flex items-center justify-between rounded-2xl p-5">
              <div className="flex items-center gap-3.5">
                <span
                  className="flex h-10 w-10 items-center justify-center rounded-xl"
                  style={{
                    backgroundColor: "var(--accent-soft)",
                    color: "var(--accent)",
                  }}
                >
                  <MailIcon className="h-4 w-4" />
                </span>
                <div>
                  <div
                    className="text-xs"
                    style={{ color: "var(--text-muted)" }}
                  >
                    Email
                  </div>
                  <a
                    href={`mailto:${portfolioData.personal.email}`}
                    className="font-mono text-sm font-medium hover:underline"
                  >
                    {portfolioData.personal.email}
                  </a>
                </div>
              </div>
              <button
                type="button"
                onClick={() =>
                  handleCopy(portfolioData.personal.email, "email")
                }
                aria-label="Copy email address"
                className="flex h-9 w-9 items-center justify-center rounded-lg border transition-colors hover:border-[var(--border-strong)]"
                style={{ borderColor: "var(--border-subtle)" }}
              >
                {copiedField === "email" ? (
                  <CheckIcon className="h-4 w-4 text-emerald-400" />
                ) : (
                  <CopyIcon className="h-4 w-4" />
                )}
              </button>
            </div>

            <div className="surface-card flex items-center justify-between rounded-2xl p-5">
              <div className="flex items-center gap-3.5">
                <span
                  className="flex h-10 w-10 items-center justify-center rounded-xl"
                  style={{
                    backgroundColor: "var(--accent-soft)",
                    color: "var(--accent)",
                  }}
                >
                  <PhoneIcon className="h-4 w-4" />
                </span>
                <div>
                  <div
                    className="text-xs"
                    style={{ color: "var(--text-muted)" }}
                  >
                    Phone
                  </div>
                  <a
                    href={`tel:${portfolioData.personal.phone}`}
                    className="font-mono text-sm font-medium hover:underline"
                  >
                    +91 {portfolioData.personal.phone}
                  </a>
                </div>
              </div>
              <button
                type="button"
                onClick={() =>
                  handleCopy(portfolioData.personal.phone, "phone")
                }
                aria-label="Copy phone number"
                className="flex h-9 w-9 items-center justify-center rounded-lg border transition-colors hover:border-[var(--border-strong)]"
                style={{ borderColor: "var(--border-subtle)" }}
              >
                {copiedField === "phone" ? (
                  <CheckIcon className="h-4 w-4 text-emerald-400" />
                ) : (
                  <CopyIcon className="h-4 w-4" />
                )}
              </button>
            </div>

            <div className="surface-card flex items-center gap-3.5 rounded-2xl p-5">
              <span
                className="flex h-10 w-10 items-center justify-center rounded-xl"
                style={{
                  backgroundColor: "var(--accent-soft)",
                  color: "var(--accent)",
                }}
              >
                <MapPinIcon className="h-4 w-4" />
              </span>
              <div>
                <div
                  className="text-xs"
                  style={{ color: "var(--text-muted)" }}
                >
                  Location
                </div>
                <div className="text-sm font-medium">
                  {portfolioData.personal.location}
                </div>
              </div>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="surface-card rounded-2xl p-6 sm:p-8 lg:col-span-7"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-1.5 block text-xs font-medium"
                  style={{ color: "var(--text-secondary)" }}
                >
                  Your Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Rahul Verma"
                  className="w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none transition-colors focus:border-[var(--accent)]"
                  style={{
                    borderColor: "var(--border-subtle)",
                    backgroundColor: "var(--bg-secondary)",
                  }}
                />
              </div>
              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-1.5 block text-xs font-medium"
                  style={{ color: "var(--text-secondary)" }}
                >
                  Your Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="rahul@company.com"
                  className="w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none transition-colors focus:border-[var(--accent)]"
                  style={{
                    borderColor: "var(--border-subtle)",
                    backgroundColor: "var(--bg-secondary)",
                  }}
                />
              </div>
            </div>

            <div className="mt-4">
              <label
                htmlFor="contact-message"
                className="mb-1.5 block text-xs font-medium"
                style={{ color: "var(--text-secondary)" }}
              >
                Project or Role Details
              </label>
              <textarea
                id="contact-message"
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell me about your app, product, or team..."
                className="w-full resize-none rounded-xl border px-3.5 py-2.5 text-sm outline-none transition-colors focus:border-[var(--accent)]"
                style={{
                  borderColor: "var(--border-subtle)",
                  backgroundColor: "var(--bg-secondary)",
                }}
              />
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold text-slate-950 transition-transform hover:scale-[1.02]"
                style={{
                  background:
                    "linear-gradient(135deg, var(--accent) 0%, var(--accent-secondary) 100%)",
                }}
              >
                <SendIcon className="h-4 w-4" />
                Send Message
              </button>

              {status === "sent" && (
                <span className="text-xs font-medium text-emerald-400">
                  Opening your email client with your message pre-filled.
                </span>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
