"use client";

import { Github, Linkedin, ArrowDown, Download } from "lucide-react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import SpotlightCard from "@/components/SpotlightCard";

const POWER3_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];
const NAME_LINES = ["Om Abhishek", "Tripathi"];
const NAME_STROKE_PERIMETER = 380;

export default function Hero() {
  const prefersReduced = useReducedMotion() ?? false;

  return (
    <section className="relative overflow-hidden bg-[var(--background)] px-6 pb-28 pt-32 text-[var(--foreground)] md:px-20">
      {/* Subtle top ambient violet glow + breathing horizon rim */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[520px]"
        style={{
          background:
            "radial-gradient(60% 55% at 50% 0%, rgba(183, 148, 246, 0.14), transparent 72%)",
        }}
      />
      <div
        aria-hidden="true"
        className="hero-rim pointer-events-none absolute inset-x-0 bottom-0 h-44"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[var(--accent)]/40 to-transparent"
      />

      {/* HERO CONTAINER (stable, zero scroll-linked jitter) */}
      <div className="relative z-10 mx-auto max-w-6xl">
        <SpotlightCard
          tilt={false}
          className="rounded-3xl border border-[var(--line)] bg-[var(--card-elevated)] p-8 md:p-16"
        >
          <div className="flex w-full flex-col-reverse items-center justify-between gap-12 md:flex-row">
            {/* TEXT SIDE */}
            <div className="max-w-xl">
              <motion.div
                initial={prefersReduced ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: POWER3_OUT }}
                className="mb-5 inline-flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.14em] text-[var(--accent)]"
              >
                <span className="kicker-pixel" />
                <span>Software &amp; Machine Learning</span>
              </motion.div>

              <motion.h1
                initial={prefersReduced ? false : { opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.75, delay: 0.08, ease: POWER3_OUT }}
                aria-label="Hi, I'm Om Abhishek Tripathi"
                className="text-4xl font-bold leading-[1.1] tracking-tight md:text-6xl"
              >
                <span className="block">Hi, I&apos;m</span>
                <svg
                  viewBox="0 0 460 144"
                  fill="none"
                  role="img"
                  aria-hidden="true"
                  className="mt-0.5 block h-auto w-[min(100%,276px)] overflow-visible md:w-[min(100%,460px)]"
                  style={{ fontFamily: "var(--font-sans)" }}
                >
                  <defs>
                    <linearGradient
                      id="hero-name-gradient"
                      x1="0%"
                      y1="0%"
                      x2="100%"
                      y2="0%"
                    >
                      <stop
                        offset="0%"
                        style={{ stopColor: "var(--accent-bright)" }}
                      />
                      <stop
                        offset="50%"
                        style={{ stopColor: "var(--accent)" }}
                      />
                      <stop
                        offset="100%"
                        style={{ stopColor: "var(--highlight)" }}
                      />
                    </linearGradient>
                  </defs>

                  {NAME_LINES.map((line, index) => {
                    const yPos = index === 0 ? 56 : 122;
                    const delay = 0.14 + index * 0.16;

                    return (
                      <motion.text
                        key={line}
                        x={0}
                        y={yPos}
                        textAnchor="start"
                        fontSize={60}
                        fontWeight={700}
                        letterSpacing="-0.025em"
                        fill="url(#hero-name-gradient)"
                        stroke="url(#hero-name-gradient)"
                        strokeWidth={1.6}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        initial={
                          prefersReduced
                            ? {
                                strokeDashoffset: 0,
                                strokeOpacity: 0,
                                fillOpacity: 1,
                              }
                            : {
                                strokeDasharray: NAME_STROKE_PERIMETER,
                                strokeDashoffset: NAME_STROKE_PERIMETER,
                                strokeOpacity: 1,
                                fillOpacity: 0,
                              }
                        }
                        animate={{
                          strokeDasharray: NAME_STROKE_PERIMETER,
                          strokeDashoffset: 0,
                          strokeOpacity: 0,
                          fillOpacity: 1,
                        }}
                        transition={{
                          strokeDashoffset: {
                            duration: 1.45,
                            delay,
                            ease: [0.37, 0, 0.63, 1],
                          },
                          fillOpacity: {
                            duration: 0.7,
                            delay: delay + 0.9,
                            ease: "easeOut",
                          },
                          strokeOpacity: {
                            duration: 0.55,
                            delay: delay + 1.1,
                            ease: "easeOut",
                          },
                        }}
                      >
                        {line}
                      </motion.text>
                    );
                  })}
                </svg>
              </motion.h1>

              <motion.p
                initial={prefersReduced ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.75, delay: 0.16, ease: POWER3_OUT }}
                className="mt-6 text-lg leading-relaxed text-[var(--muted)] md:text-xl"
              >
                B.Tech IT student building software projects, exploring Machine
                Learning to create intelligent systems, and practicing Data
                Structures and Algorithms to strengthen problem-solving skills.
              </motion.p>

              <motion.div
                initial={prefersReduced ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.24, ease: POWER3_OUT }}
                className="mt-8 flex flex-wrap gap-3.5"
              >
                <a
                  href="#projects"
                  className="rounded-full bg-[var(--highlight)] px-6 py-3 text-sm font-semibold text-[#17151a] transition hover:brightness-95"
                >
                  View Projects
                </a>

                <a
                  href="/resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-[var(--border)] px-6 py-3 text-sm font-medium transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
                >
                  View Resume
                </a>

                <a
                  href="/resume.pdf"
                  download="Om-Abhishek-Tripathi-Resume.pdf"
                  aria-label="Download resume"
                  title="Download resume"
                  className="-ml-1.5 flex h-10 w-10 items-center justify-center self-center text-[var(--muted)] transition hover:text-[var(--accent)]"
                >
                  <Download
                    size={15}
                    strokeWidth={1.8}
                    className="transition-transform duration-300 hover:translate-y-0.5"
                  />
                </a>
              </motion.div>

              {/* Social icons */}
              <motion.div
                initial={prefersReduced ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.32, ease: POWER3_OUT }}
                className="mt-8 flex items-center gap-6 text-[var(--muted)]"
              >
                <a
                  href="https://github.com/tripcoded"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="transition hover:text-[var(--accent)]"
                >
                  <Github size={22} />
                </a>

                <a
                  href="https://www.linkedin.com/in/omabhishektripathi/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="transition hover:text-[var(--accent)]"
                >
                  <Linkedin size={22} />
                </a>

                <span className="h-4 w-px bg-[var(--line)]" aria-hidden="true" />

                <a
                  href="#about"
                  className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.12em] text-[var(--soft)] transition hover:text-[var(--accent)]"
                >
                  Scroll to explore
                  <ArrowDown size={13} />
                </a>
              </motion.div>
            </div>

            {/* IMAGE SIDE */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.85, delay: 0.14, ease: POWER3_OUT }}
              className="flex justify-center md:justify-end"
            >
              <div className="relative rounded-full p-1.5">
                <div
                  aria-hidden="true"
                  className="absolute inset-0 rounded-full bg-gradient-to-br from-[var(--accent)]/55 via-transparent to-[var(--highlight)]/45"
                />
                <Image
                  src="/profile.jpeg"
                  alt="Om Abhishek Tripathi"
                  width={320}
                  height={320}
                  priority
                  className="relative h-[170px] w-[170px] rounded-full border border-[var(--line)] object-cover md:h-[300px] md:w-[300px]"
                />
              </div>
            </motion.div>
          </div>
        </SpotlightCard>
      </div>
    </section>
  );
}
