"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { BriefcaseBusiness, Code2, Megaphone, Sparkles } from "lucide-react";
import Reveal from "@/components/Reveal";
import ScrollTextReveal from "@/components/ScrollTextReveal";
import StrokeHeading from "@/components/StrokeHeading";

type ExperienceItem = {
  role: string;
  organization: string;
  period: string;
  location: string;
  current?: boolean;
  icon: "briefcase" | "code" | "sparkles" | "megaphone";
  highlights: string[];
  tags: string[];
};

// Add, remove, reorder, or edit experience entries here.
// The yellow "CURRENT" badge updates automatically if `period` includes
// "Present" (or "Current" / "Ongoing" / "Now"). You can also override it
// explicitly with `current: true` or `current: false`.
const experiences: ExperienceItem[] = [
  {
    role: "Technical Head",
    organization: "IET TechSphere",
    period: "December 2026 — Present",
    location: "IET Gorakhpur",
    icon: "sparkles",
    highlights: [
      "Lead technical initiatives and oversee the technical work and activities of the IET TechSphere community.",
      "Manage and guide a team of 6–7 members, coordinating responsibilities and execution across technical projects and activities.",
    ],
    tags: ["Technical Leadership", "Team Management", "Technical Operations"],
  },
  {
    role: "Technical Coordinator",
    organization: "IET TechSphere",
    period: "March 2026 — December 2026",
    location: "IET Gorakhpur",
    icon: "sparkles",
    highlights: [
      "Coordinated technical initiatives for the college's technical community and supported student-led technical activities.",
      "Helped plan and coordinate projects, events, and team workflows.",
    ],
    tags: ["Technical Team", "Coordination", "Community"],
  },
  {
    role: "Web Development Internship",
    organization: "InAmigos",
    period: "May 2026 — June 2026",
    location: "Remote",
    icon: "briefcase",
    highlights: [
      "Developed a web platform prototype for the foundation using React and Java.",
      "Collaborated with the team to develop and refine platform features and user-interface components.",
    ],
    tags: ["React", "Java", "Frontend", "Prototype"],
  },
  {
    role: "Open-Source Contribution",
    organization: "GSSoC 2026 · ArduPilot · AOSSIE · EWoC",
    period: "2026",
    location: "Remote",
    icon: "code",
    highlights: [
      "Contributed to open-source software projects through Git and GitHub, collaborating with maintainers and community members on development tasks.",
      "Successfully merged pull requests in repositories such as ArduPilot and AOSSIE, contributing to real-world software development projects.",
      "Participated in open-source initiatives including EWoC and GSSoC, gaining experience in issue tracking, collaborative development, and community-driven workflows.",
    ],
    tags: ["Open Source", "Git", "GitHub", "Pull Requests"],
  },
  {
    role: "Campus Ambassador",
    organization: "eDC IIT Delhi",
    period: "Dec 2025 — Feb 2026",
    location: "Delhi · Remote",
    icon: "megaphone",
    highlights: [
      "Represented Entrepreneurship Development Cell (eDC), IIT Delhi, as a Campus Ambassador, promoting entrepreneurship initiatives and increasing student participation through targeted outreach and engagement campaigns.",
    ],
    tags: ["Entrepreneurship", "Outreach", "Community"],
  },
];

function isExperienceCurrent(experience: ExperienceItem) {
  if (typeof experience.current === "boolean") {
    return experience.current;
  }
  return /\b(present|current|ongoing|now)\b/i.test(experience.period);
}

function NodeIcon({ kind }: { kind: ExperienceItem["icon"] }) {
  const props = { size: 15, strokeWidth: 1.8 };
  switch (kind) {
    case "sparkles":
      return <Sparkles {...props} />;
    case "code":
      return <Code2 {...props} />;
    case "megaphone":
      return <Megaphone {...props} />;
    default:
      return <BriefcaseBusiness {...props} />;
  }
}

export default function Experience() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion() ?? false;

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 0.75", "end 0.72"],
  });

  const spineScaleY = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    mass: 0.35,
  });

  return (
    <section
      id="experience"
      className="bg-[var(--surface)] px-6 py-28 text-[var(--foreground)] md:px-20"
    >
      <div className="mx-auto max-w-2xl">
        <div className="mb-14 text-center">
          <Reveal variant="up">
            <div className="mb-3 inline-flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.14em] text-[var(--accent)]">
              <span className="kicker-pixel" />
              <span>Journey &amp; Roles</span>
            </div>
          </Reveal>

          <StrokeHeading lines={["EXPERIENCE"]} className="mb-4" />

          <ScrollTextReveal
            text="Roles, internships, community work, and technical coordination along the way."
            className="mx-auto max-w-xl text-base leading-relaxed text-[var(--muted)] md:text-lg"
            offset={["start 0.92", "end 0.7"]}
          />
        </div>

        {/* Subtle single-column editorial spine (no heavy alternating boxes) */}
        <div ref={timelineRef} className="relative">
          {/* Base hairline track */}
          <div
            aria-hidden="true"
            className="absolute bottom-8 left-[17px] top-4 w-[1.5px] bg-[var(--line)]"
          />

          {/* Scroll-scrubbed glowing progress fill */}
          <motion.div
            aria-hidden="true"
            style={{
              scaleY: prefersReduced ? 1 : spineScaleY,
              transformOrigin: "50% 0%",
            }}
            className="absolute bottom-8 left-[17px] top-4 w-[1.5px] bg-gradient-to-b from-[var(--accent)] via-[var(--accent-bright)] to-[var(--highlight)] shadow-[0_0_12px_var(--experience-line-glow)] will-change-transform"
          />

          <div className="space-y-12">
            {experiences.map((experience, index) => {
              const isCurrent = isExperienceCurrent(experience);

              return (
                <motion.article
                  key={`${experience.role}-${experience.organization}`}
                  initial={prefersReduced ? false : { opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.75,
                    delay: Math.min(index, 4) * 0.06,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="group relative grid grid-cols-[36px_1fr] gap-5 md:gap-7"
                >
                  {/* Node marker */}
                  <div className="relative z-10 flex justify-center pt-0.5">
                    <motion.span
                      initial={prefersReduced ? false : { scale: 0.85, opacity: 0.5 }}
                      whileInView={{ scale: 1, opacity: 1 }}
                      viewport={{ once: true, amount: 0.15 }}
                      transition={{
                        duration: 0.55,
                        delay: 0.08,
                        ease: [0.2, 0.9, 0.3, 1.4],
                      }}
                      className={`flex h-9 w-9 items-center justify-center rounded-full border transition-all duration-300 ${isCurrent
                          ? "border-[var(--highlight)] bg-[var(--surface)] text-[var(--highlight)] shadow-[0_0_22px_var(--highlight-current-glow)]"
                          : "border-[var(--border)] bg-[var(--surface)] text-[var(--muted)] group-hover:border-[var(--accent)] group-hover:text-[var(--accent-bright)] group-hover:shadow-[0_0_18px_rgba(183,148,246,0.28)]"
                        }`}
                    >
                      <NodeIcon kind={experience.icon} />
                    </motion.span>
                  </div>

                  {/* Borderless editorial entry */}
                  <div
                    className={
                      index < experiences.length - 1
                        ? "border-b border-[var(--line)] pb-10"
                        : "pb-2"
                    }
                  >
                    <div className="mb-2 flex flex-wrap items-center gap-x-3 gap-y-2">
                      <span className="font-mono text-xs uppercase tracking-[0.08em] text-[var(--accent)]">
                        {experience.period}
                      </span>

                      <span className="text-[var(--soft)]" aria-hidden="true">
                        ·
                      </span>

                      <span className="font-mono text-xs text-[var(--soft)]">
                        {experience.location}
                      </span>

                      {isCurrent && (
                        <span className="rounded-full bg-[var(--highlight)] px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-[#17151a]">
                          Current
                        </span>
                      )}
                    </div>

                    <h3 className="text-xl font-semibold tracking-tight text-[var(--foreground)] md:text-[22px]">
                      {experience.role}
                    </h3>

                    <p className="mt-0.5 text-sm font-medium text-[var(--muted)]">
                      {experience.organization}
                    </p>

                    <ul className="mt-4 space-y-2.5 text-[15px] leading-relaxed text-[var(--muted)]">
                      {experience.highlights.map((highlight) => (
                        <li key={highlight} className="flex gap-3">
                          <span
                            aria-hidden="true"
                            className="mt-[0.58rem] h-1.5 w-1.5 shrink-0 rounded-[1.5px] bg-[var(--highlight)]/85"
                          />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {experience.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-[var(--line)] px-3 py-1 text-xs text-[var(--soft)] transition-colors duration-200 group-hover:border-[var(--border)] group-hover:text-[var(--muted)]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
