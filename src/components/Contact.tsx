"use client";

import Reveal from "@/components/Reveal";
import ScrollTextReveal from "@/components/ScrollTextReveal";
import SpotlightCard from "@/components/SpotlightCard";
import StrokeHeading from "@/components/StrokeHeading";
import { AnimatePresence, motion } from "framer-motion";
import { Github, Instagram, Linkedin, Mail, Twitter, X } from "lucide-react";
import { type FormEvent, useEffect, useState } from "react";

type Status =
  | { type: "idle"; message: string }
  | { type: "success"; message: string }
  | { type: "error"; message: string };

const initialStatus: Status = { type: "idle", message: "" };
const initialForm = { name: "", email: "", message: "" };

function DiscordIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={className}
      fill="currentColor"
    >
      <path d="M20.317 4.369A19.791 19.791 0 0 0 15.347 3c-.21.375-.444.864-.608 1.249a18.27 18.27 0 0 0-5.487 0A12.64 12.64 0 0 0 8.643 3a19.736 19.736 0 0 0-4.968 1.367C.533 9.046-.32 13.58.099 18.057a19.9 19.9 0 0 0 6.084 3.089c.492-.67.93-1.38 1.301-2.125-.666-.25-1.301-.562-1.902-.932.159-.117.315-.239.465-.364 3.674 1.689 7.657 1.689 11.284 0 .152.124.308.247.466.364-.6.37-1.236.682-1.902.932.37.744.808 1.454 1.3 2.125A19.872 19.872 0 0 0 23.9 18.057c.49-5.177-.838-9.674-3.583-13.688ZM8.02 15.331c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.418 2.157-2.418 1.21 0 2.176 1.094 2.156 2.418 0 1.334-.955 2.419-2.156 2.419Zm7.974 0c-1.183 0-2.156-1.085-2.156-2.419 0-1.333.955-2.418 2.156-2.418 1.21 0 2.176 1.094 2.157 2.418 0 1.334-.947 2.419-2.157 2.419Z" />
    </svg>
  );
}

export default function Contact() {
  const [isPanelOpen, setIsPanelOpen] = useState(false);
  const [form, setForm] = useState(initialForm);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<Status>(initialStatus);

  useEffect(() => {
    if (!isPanelOpen) {
      return;
    }

    const previousOverflow = document.body.style.overflow;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsPanelOpen(false);
      }
    }

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isPanelOpen]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const payload = {
      name: form.name.trim(),
      email: form.email.trim(),
      message: form.message.trim(),
    };

    if (!payload.name || !payload.email || !payload.message) {
      setStatus({
        type: "error",
        message: "Fill all fields before sending.",
      });
      return;
    }

    setIsSubmitting(true);
    setStatus(initialStatus);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const data = (await response.json()) as {
        error?: string;
        message?: string;
      };

      if (!response.ok) {
        throw new Error(data.error ?? "Message could not be sent.");
      }

      setForm(initialForm);
      setStatus({
        type: "success",
        message: data.message ?? "Message sent.",
      });
    } catch (error) {
      setStatus({
        type: "error",
        message:
          error instanceof Error ? error.message : "Message could not be sent.",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section
      id="contact"
      className="bg-[var(--background)] px-6 py-28 text-[var(--foreground)] md:px-20"
    >
      <div className="mx-auto max-w-5xl">
        <div className="mb-14 text-center">
          <Reveal variant="up">
            <div className="mb-3 inline-flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.14em] text-[var(--accent)]">
              <span className="kicker-pixel" />
              <span>Say Hello</span>
            </div>
          </Reveal>

          <StrokeHeading
            lines={["LET'S BUILD TOGETHER"]}
            ariaLabel="Have an idea? Let's build it together."
            className="mb-4"
          />

          <ScrollTextReveal
            text="Open to internships, freelance projects, open-source collaborations, and conversations about AI and engineering."
            className="mx-auto max-w-2xl text-base leading-relaxed text-[var(--muted)]"
            offset={["start 0.96", "end 0.8"]}
          />
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <Reveal variant="up" delay={0}>
            <SpotlightCard className="h-full rounded-2xl border border-[var(--line)] bg-[var(--card-elevated)] p-8 transition duration-300 hover:-translate-y-1">
              <h3 className="mb-4 text-xl font-semibold tracking-tight">
                Get in Touch
              </h3>

              <p className="mb-6 text-[var(--muted)]">
                Interested in working together or discussing a project? Feel
                free to reach out.
              </p>

              <div className="flex flex-col items-start gap-4">
                <button
                  type="button"
                  onClick={() => setIsPanelOpen(true)}
                  className="inline-flex items-center justify-center gap-3 rounded-full bg-[var(--highlight)] px-6 py-3 text-sm font-semibold text-[#17151a] transition hover:brightness-95"
                >
                  <Mail size={17} />
                  Send a Message
                </button>

                <a
                  href="mailto:omabhishektripathi@gmail.com"
                  className="text-sm text-[var(--muted)] transition hover:text-[var(--accent)]"
                >
                  Prefer email? Open your mail app
                </a>
              </div>
            </SpotlightCard>
          </Reveal>

          <Reveal variant="up" delay={0.08}>
            <SpotlightCard className="h-full rounded-2xl border border-[var(--line)] bg-[var(--card-elevated)] p-8 transition duration-300 hover:-translate-y-1">
              <h3 className="mb-4 text-xl font-semibold tracking-tight">
                Connect With Me
              </h3>

              <p className="mb-6 text-[var(--muted)]">
                You can also find me on these platforms.
              </p>

              <div className="flex flex-wrap gap-5 text-[var(--muted)]">
                <a
                  href="https://github.com/tripcoded"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 text-sm transition hover:text-[var(--accent)]"
                >
                  <Github size={18} />
                  GitHub
                </a>

                <a
                  href="https://www.linkedin.com/in/omabhishektripathi/"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 text-sm transition hover:text-[var(--accent)]"
                >
                  <Linkedin size={18} />
                  LinkedIn
                </a>

                <a
                  href="https://www.instagram.com/omabhishektripathi/"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 text-sm transition hover:text-[var(--accent)]"
                >
                  <Instagram size={18} />
                  Instagram
                </a>

                <a
                  href="https://x.com/OmTripathi64609"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 text-sm transition hover:text-[var(--accent)]"
                >
                  <Twitter size={18} />
                  X
                </a>

                <a
                  href="https://discord.com/users/omabhitripathi"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 text-sm transition hover:text-[var(--accent)]"
                >
                  <DiscordIcon className="h-[18px] w-[18px]" />
                  Discord
                </a>
              </div>
            </SpotlightCard>
          </Reveal>
        </div>
      </div>

      <AnimatePresence>
        {isPanelOpen ? (
          <>
            <motion.button
              type="button"
              aria-label="Close message panel"
              className="fixed inset-0 z-40 bg-slate-950/60 backdrop-blur-md"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsPanelOpen(false)}
            />

            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="contact-panel-title"
              data-lenis-prevent
              className="fixed inset-x-4 bottom-4 z-50 max-h-[90vh] overflow-y-auto rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-2xl shadow-slate-950/40 sm:inset-x-8 md:inset-y-8 md:left-1/2 md:w-full md:max-w-2xl md:-translate-x-1/2 md:p-8"
              initial={{ opacity: 0, y: 24, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 24, scale: 0.98 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              onClick={(event) => event.stopPropagation()}
            >
              <div className="mb-6 flex items-start justify-between gap-4">
                <div>
                  <h3
                    id="contact-panel-title"
                    className="text-2xl font-semibold text-[var(--foreground)]"
                  >
                    Send a Message
                  </h3>
                </div>

                <button
                  type="button"
                  onClick={() => setIsPanelOpen(false)}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border)] text-[var(--muted)] transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
                  aria-label="Close message panel"
                >
                  <X size={18} />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="grid gap-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="sr-only" htmlFor="contact-name">
                    Your name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    autoComplete="name"
                    value={form.name}
                    onChange={(event) =>
                      setForm((current) => ({
                        ...current,
                        name: event.target.value,
                      }))
                    }
                    className="w-full rounded-xl border border-[var(--border)] bg-[var(--background)]/40 px-4 py-3 text-[var(--foreground)] outline-none transition placeholder:text-[var(--soft)] focus:border-[var(--accent)]"
                    placeholder="Name"
                    maxLength={80}
                  />

                  <label className="sr-only" htmlFor="contact-email">
                    Your email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    autoComplete="email"
                    value={form.email}
                    onChange={(event) =>
                      setForm((current) => ({
                        ...current,
                        email: event.target.value,
                      }))
                    }
                    className="w-full rounded-xl border border-[var(--border)] bg-[var(--background)]/40 px-4 py-3 text-[var(--foreground)] outline-none transition placeholder:text-[var(--soft)] focus:border-[var(--accent)]"
                    placeholder="Email"
                    maxLength={120}
                  />
                </div>

                <label className="sr-only" htmlFor="contact-message">
                  Your message
                </label>
                <textarea
                  id="contact-message"
                  value={form.message}
                  onChange={(event) =>
                    setForm((current) => ({
                      ...current,
                      message: event.target.value,
                    }))
                  }
                  className="min-h-40 w-full rounded-xl border border-[var(--border)] bg-[var(--background)]/40 px-4 py-3 text-[var(--foreground)] outline-none transition placeholder:text-[var(--soft)] focus:border-[var(--accent)]"
                  placeholder="Message"
                  maxLength={2000}
                />

                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex items-center gap-3 rounded-full bg-[var(--highlight)] px-6 py-2.5 text-sm font-semibold text-[#17151a] transition hover:brightness-95 disabled:opacity-60"
                  >
                    {isSubmitting ? "Sending..." : "Send"}
                  </button>
                </div>

                <p
                  aria-live="polite"
                  className={
                    status.type === "error"
                      ? "text-sm text-rose-400"
                      : status.type === "success"
                        ? "text-sm text-emerald-400"
                        : "sr-only"
                  }
                >
                  {status.message}
                </p>
              </form>
            </motion.div>
          </>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
