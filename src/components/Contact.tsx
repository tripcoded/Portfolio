"use client";

import Reveal from "@/components/Reveal";
import { AnimatePresence, motion } from "framer-motion";
import { Github, Instagram, Linkedin, Mail, Twitter, X } from "lucide-react";
import { type FormEvent, useEffect, useState } from "react";

type Status =
  | { type: "idle"; message: string }
  | { type: "success"; message: string }
  | { type: "error"; message: string };

const initialStatus: Status = { type: "idle", message: "" };
const initialForm = { name: "", email: "", message: "" };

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

      const data = (await response.json()) as { error?: string; message?: string };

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
        message: error instanceof Error ? error.message : "Message could not be sent.",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <Reveal>
      <section
        id="contact"
        className="bg-[var(--surface)] px-6 py-24 text-[var(--foreground)] md:px-20"
      >
        <div className="mx-auto max-w-5xl">
          <h2 className="mb-12 text-center text-3xl font-bold md:text-4xl">
            Have an Idea?{" "}
            <span className="text-cyan-400">Let&apos;s Build It Together.</span>
          </h2>

          <div className="grid gap-8 md:grid-cols-2">
            <div className="rounded-xl border border-[var(--border)] p-8 transition hover:border-cyan-400">
              <h3 className="mb-4 text-xl font-semibold">Shoot me an email</h3>

              <p className="mb-6 text-[var(--muted)]">
                Interested in working together or discussing a project? Feel
                free to reach out.
              </p>

              <button
                type="button"
                onClick={() => setIsPanelOpen(true)}
                className="inline-flex items-center gap-3 rounded-lg border border-[var(--border)] px-5 py-3 transition hover:border-cyan-400"
              >
                <Mail size={18} />
                Email Me
              </button>
            </div>

            <div className="rounded-xl border border-[var(--border)] p-8 transition hover:border-cyan-400">
              <h3 className="mb-4 text-xl font-semibold">Connect With Me</h3>

              <p className="mb-6 text-[var(--muted)]">
                You can also find me on these platforms.
              </p>

              <div className="flex flex-wrap gap-6 text-[var(--muted)]">
                <a
                  href="https://github.com/tripcoded"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 transition hover:text-cyan-400 hover:shadow-lg hover:shadow-cyan-500/10"
                >
                  <Github size={20} />
                  GitHub
                </a>

                <a
                  href="https://www.linkedin.com/in/omabhishektripathi/"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 transition hover:text-cyan-400 hover:shadow-lg hover:shadow-cyan-500/10"
                >
                  <Linkedin size={20} />
                  LinkedIn
                </a>

                <a
                  href="https://www.instagram.com/omabhishektripathi/"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 transition hover:text-cyan-400 hover:shadow-lg hover:shadow-cyan-500/10"
                >
                  <Instagram size={20} />
                  Instagram
                </a>

                <a
                  href="https://x.com/OmTripathi64609"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 transition hover:text-cyan-400 hover:shadow-lg hover:shadow-cyan-500/10"
                >
                  <Twitter size={20} />
                  X
                </a>
              </div>
            </div>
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
                className="fixed inset-x-4 bottom-4 z-50 max-h-[90vh] overflow-y-auto rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-2xl shadow-slate-950/40 sm:inset-x-8 md:inset-y-8 md:left-1/2 md:w-full md:max-w-2xl md:-translate-x-1/2 md:p-8"
                initial={{ opacity: 0, y: 24, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 24, scale: 0.98 }}
                transition={{ duration: 0.22, ease: "easeOut" }}
                onClick={(event) => event.stopPropagation()}
              >
                <div className="mb-6 flex items-start justify-between gap-4">
                  <div>
                    <h3
                      id="contact-panel-title"
                      className="text-2xl font-semibold text-[var(--foreground)]"
                    >
                      Send a quick message
                    </h3>
                   
                  </div>

                  <button
                    type="button"
                    onClick={() => setIsPanelOpen(false)}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border)] text-[var(--muted)] transition hover:border-cyan-400 hover:text-cyan-400"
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
                        setForm((current) => ({ ...current, name: event.target.value }))
                      }
                      className="w-full rounded-xl border border-[var(--border)] bg-[var(--background)]/30 px-4 py-3 text-[var(--foreground)] outline-none transition placeholder:text-[var(--soft)] focus:border-cyan-400"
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
                        setForm((current) => ({ ...current, email: event.target.value }))
                      }
                      className="w-full rounded-xl border border-[var(--border)] bg-[var(--background)]/30 px-4 py-3 text-[var(--foreground)] outline-none transition placeholder:text-[var(--soft)] focus:border-cyan-400"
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
                      setForm((current) => ({ ...current, message: event.target.value }))
                    }
                    className="min-h-40 w-full rounded-xl border border-[var(--border)] bg-[var(--background)]/30 px-4 py-3 text-[var(--foreground)] outline-none transition placeholder:text-[var(--soft)] focus:border-cyan-400"
                    placeholder="Message"
                    maxLength={2000}
                  />

                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="inline-flex items-center gap-3 rounded-lg border border-[var(--border)] px-5 py-3 transition hover:border-cyan-400"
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
    </Reveal>
  );
}
