"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useState } from "react";
"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useState } from "react";
import Reveal from "@/components/Reveal";

const skills = [
  "Python",
  "C",
  "Flask",
  "TypeScript",
  "JavaScript",
  "React",
  "Node.js",
  "MongoDB",
  "HTML",
  "CSS",
  "Git",
  "Machine Learning",
  "Artificial Intelligence",
  "RAG",
  "Transformers",

];

const accentColors = [
  "#22d3ee",
  "#60a5fa",
  "#4ade80",
  "#f59e0b",
  "#fb7185",
  "#a78bfa",
];

function getAccent(index: number) {
  return accentColors[index % accentColors.length];
}

function getFloatAnimation(index: number, reduceMotion: boolean) {
  if (reduceMotion) {
    return { scale: 1 };
  }

  const direction = index % 2 === 0 ? 1 : -1;

  return {
    x: [0, 4 * direction, -3 * direction, 0],
    y: [0, -8, 4, 0],
    rotate: [0, 1 * direction, -1 * direction, 0],
  };
}

function getFloatTransition(index: number, reduceMotion: boolean) {
  return {
    duration: 7.2 + (index % 4) * 0.6,
    repeat: reduceMotion ? 0 : Infinity,
    delay: index * 0.08,
    ease: "easeInOut" as const,
  };
}

export default function TechStack() {
  const shouldReduceMotion = useReducedMotion();
  const [active, setActive] = useState<string | null>(null);

  return (
    <Reveal>
      <section
        id="tech-stack"
        className="relative overflow-hidden bg-[var(--surface)] px-6 py-24 text-[var(--foreground)] md:px-20"
      >
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute left-[-7rem] top-12 h-64 w-64 rounded-full bg-cyan-400/12 blur-[100px]" />
          <div className="absolute bottom-[-6rem] right-[-4rem] h-64 w-64 rounded-full bg-sky-500/10 blur-[100px]" />
        </div>

        <div className="relative z-10 mx-auto max-w-5xl">
          <h2 className="mb-12 text-center text-3xl font-bold md:text-4xl">
            Tech Stack
          </h2>
      <section
        id="tech-stack"
        className="relative overflow-hidden bg-[var(--surface)] px-6 py-24 text-[var(--foreground)] md:px-20"
      >
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute left-[-7rem] top-12 h-64 w-64 rounded-full bg-cyan-400/12 blur-[100px]" />
          <div className="absolute bottom-[-6rem] right-[-4rem] h-64 w-64 rounded-full bg-sky-500/10 blur-[100px]" />
        </div>

        <div className="relative z-10 mx-auto max-w-5xl">
          <h2 className="mb-12 text-center text-3xl font-bold md:text-4xl">
            Tech Stack
          </h2>

          <div className="flex flex-wrap items-center justify-center gap-5 md:gap-7">
            {skills.map((skill, index) => {
              const accent = getAccent(index);
              const isActive = active === skill;

              return (
                <motion.button
                  key={skill}
                  type="button"
                  onClick={() => setActive(isActive ? null : skill)}
                  onMouseEnter={() => setActive(skill)}
                  onMouseLeave={() => setActive(null)}
                  whileHover={{
                    scale: 1.04,
                    y: -4,
                    boxShadow: `0 16px 32px ${accent}2b`,
                  }}
                  whileTap={{ scale: 0.97 }}
                  animate={getFloatAnimation(index, shouldReduceMotion)}
                  transition={getFloatTransition(index, shouldReduceMotion)}
                  className="rounded-2xl border px-6 py-4 text-sm font-semibold tracking-[0.08em] transition-all duration-300 md:px-8 md:py-5 md:text-base"
                  style={{
                    borderColor: isActive ? accent : "var(--border)",
                    color: isActive ? accent : "var(--foreground)",
                    background: isActive
                      ? `linear-gradient(135deg, ${accent}18, transparent), var(--card)`
                      : "var(--card)",
                    boxShadow: isActive
                      ? `0 20px 50px ${accent}22`
                      : "0 10px 30px rgba(15, 23, 42, 0.08)",
                    backdropFilter: "blur(12px)",
                  }}
                >
                  {skill}
                </motion.button>
              );
            })}
          </div>
        </div>
      </section>
    </Reveal>
  );
}
