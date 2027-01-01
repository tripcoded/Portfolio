"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { GraduationCap } from "lucide-react";
import Reveal from "@/components/Reveal";
import ScrollTextReveal from "@/components/ScrollTextReveal";
import StrokeHeading from "@/components/StrokeHeading";

const education = [
  {
    year: "2024 — 2028",
    title: "B.Tech in Information Technology",
    place: "IET Gorakhpur (DDU University)",
    Grade: "CGPA: 8.26/10",
    current: true,

  },
  {
    year: "2022 — 2023",
    title: "Class 12 – Science",
    Grade: "Percentage: 85.4%",
    place: "Senior Secondary Education",
  },
  {
    year: "2020 — 2021",
    title: "Class 10",
    Grade: "Percentage: 84%",
    place: "Secondary Education",
  },
];

export default function Education() {
  const listRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion() ?? false;

  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ["start 0.78", "end 0.75"],
  });

  const spineScaleY = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    mass: 0.35,
  });

  return (
    <section
      id="education"
      className="bg-[var(--background)] px-6 py-28 text-[var(--foreground)] md:px-20"
    >
      <div className="mx-auto max-w-2xl">
        <div className="mb-14 text-center">
          <Reveal variant="up">
            <div className="mb-3 inline-flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.14em] text-[var(--accent)]">
              <span className="kicker-pixel" />
              <span>Academic Background</span>
            </div>
          </Reveal>

          <StrokeHeading lines={["EDUCATION"]} className="mb-4" />

          <ScrollTextReveal
            text="Foundations in computer science, engineering, and analytical problem solving."
            className="mx-auto max-w-lg text-base leading-relaxed text-[var(--muted)]"
            offset={["start 0.92", "end 0.7"]}
          />
        </div>

        <div ref={listRef} className="relative">
          <div
            aria-hidden="true"
            className="absolute bottom-6 left-[17px] top-4 w-[1.5px] bg-[var(--line)]"
          />

          <motion.div
            aria-hidden="true"
            style={{
              scaleY: prefersReduced ? 1 : spineScaleY,
              transformOrigin: "50% 0%",
            }}
            className="absolute bottom-6 left-[17px] top-4 w-[1.5px] bg-gradient-to-b from-[var(--accent)] via-[var(--accent-bright)] to-[var(--highlight)] shadow-[0_0_10px_var(--education-line-glow)] will-change-transform"
          />

          <div className="space-y-10">
            {education.map((item, index) => (
              <motion.div
                key={item.title}
                initial={prefersReduced ? false : { opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.75,
                  delay: index * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group relative grid grid-cols-[36px_1fr] gap-5 md:gap-7"
              >
                <div className="relative z-10 flex justify-center pt-0.5">
                  <span
                    className={`flex h-9 w-9 items-center justify-center rounded-full border transition-all duration-300 ${
                      item.current
                        ? "border-[var(--highlight)] bg-[var(--background)] text-[var(--highlight)] shadow-[0_0_18px_var(--highlight-current-glow-soft)]"
                        : "border-[var(--border)] bg-[var(--background)] text-[var(--muted)] group-hover:border-[var(--accent)] group-hover:text-[var(--accent-bright)]"
                    }`}
                  >
                    <GraduationCap size={15} strokeWidth={1.8} />
                  </span>
                </div>

                <div
                  className={
                    index < education.length - 1
                      ? "border-b border-[var(--line)] pb-8"
                      : ""
                  }
                >
                  <div className="mb-1.5 flex flex-wrap items-center gap-3">
                    <span className="font-mono text-xs uppercase tracking-[0.08em] text-[var(--accent)]">
                      {item.year}
                    </span>
                    {item.current && (
                      <span className="rounded-full bg-[var(--highlight)] px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-[#17151a]">
                        Pursuing
                      </span>
                    )}
                  </div>

                  <h3 className="text-xl font-semibold tracking-tight">
                    {item.title}
                  </h3>

                  <p className="mt-1 text-sm text-[var(--muted)]">
                    {item.place}
                  </p>
                  <p className="mt-1 text-sm text-[var(--muted)]">
                    {item.Grade}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
