"use client";

import {
  BrainCircuit,
  Code2,
  LayoutTemplate,
  Server,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import Reveal from "@/components/Reveal";
import ScrollTextReveal from "@/components/ScrollTextReveal";
import SpotlightCard from "@/components/SpotlightCard";
import StrokeHeading from "@/components/StrokeHeading";

type SkillGroup = {
  index: string;
  category: string;
  summary: string;
  icon: LucideIcon;
  accent: string;
  span: string;
  items: string[];
};

const skillGroups: SkillGroup[] = [
  {
    index: "01",
    category: "Languages",
    summary: "Core foundations for systems & web apps",
    icon: Code2,
    accent: "#d8cef8",
    span: "lg:col-span-2",
    items: ["Python", "C", "JavaScript", "TypeScript"],
  },
  {
    index: "02",
    category: "Front-End",
    summary: "Responsive, motion-rich user interfaces",
    icon: LayoutTemplate,
    accent: "#b794f6",
    span: "lg:col-span-2",
    items: [
      "React",
      "Next.js",
      "HTML5",
      "CSS3",
      "Tailwind CSS",
      "Responsive Design",
    ],
  },
  {
    index: "03",
    category: "Backend & Data",
    summary: "APIs, real-time sockets & persistence",
    icon: Server,
    accent: "#7dd3fc",
    span: "lg:col-span-2",
    items: ["Node.js", "FastAPI", "Flask", "MongoDB", "REST APIs", "WebSockets"],
  },
  {
    index: "04",
    category: "AI / ML & RAG",
    summary: "Retrieval-augmented & LLM-powered intelligent pipelines",
    icon: BrainCircuit,
    accent: "var(--highlight)",
    span: "lg:col-span-3",
    items: [
      "RAG",
      "LangChain",
      "ChromaDB",
      "LLM APIs",
      "Google Gemini API",
      "Groq",
    ],
  },
  {
    index: "05",
    category: "Practices & Tools",
    summary: "Problem solving, open-source workflows & shipping",
    icon: Wrench,
    accent: "#b794f6",
    span: "lg:col-span-3",
    items: [
      "Data Structures & Algorithms",
      "OOP",
      "Git",
      "GitHub",
      "Code Reviews",
      "Vercel",
    ],
  },
];

export default function TechStack() {
  return (
    <section
      id="tech-stack"
      className="relative overflow-hidden bg-[var(--background)] px-6 py-28 text-[var(--foreground)] md:px-20"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-28 top-16 h-64 w-64 rounded-full bg-[var(--accent)]/10 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 bottom-10 h-64 w-64 rounded-full bg-[var(--highlight)]/8 blur-[120px]"
      />

      <div className="relative z-10 mx-auto max-w-6xl">
        <div className="mb-14 text-center">
          <Reveal variant="up">
            <div className="mb-3 inline-flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.14em] text-[var(--accent)]">
              <span className="kicker-pixel" />
              <span>Tools &amp; Technologies</span>
            </div>
          </Reveal>

          <StrokeHeading lines={["TECH STACK"]} className="mb-4" />

          <ScrollTextReveal
            text="Technologies, AI tools, frameworks, and engineering practices I use to build real-world projects and intelligent solutions."
            className="mx-auto max-w-2xl text-base leading-relaxed text-[var(--muted)] md:text-lg"
            offset={["start 0.92", "end 0.7"]}
          />
        </div>

        {/* Interactive Bento Grid with Spotlight + 3D Tilt */}
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-6">
          {skillGroups.map((group, idx) => {
            const Icon = group.icon;

            return (
              <Reveal
                key={group.category}
                variant="up"
                delay={idx * 0.06}
                className={`h-full ${group.span}`}
              >
                <SpotlightCard className="group flex h-full flex-col rounded-2xl border border-[var(--line)] bg-[var(--card-elevated)] p-6">
                  {/* Top row: Icon + watermark index */}
                  <div className="mb-5 flex items-start justify-between gap-4">
                    <span
                      className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--line)] bg-[var(--card)] transition-transform duration-300 group-hover:scale-105"
                      style={{ color: group.accent }}
                    >
                      <Icon size={20} strokeWidth={1.7} />
                    </span>

                    <span
                      aria-hidden="true"
                      className="font-mono text-3xl font-bold tracking-tight text-[var(--foreground)]/10 transition-colors duration-300 group-hover:text-[var(--accent)]/40"
                    >
                      {group.index}
                    </span>
                  </div>

                  {/* Category title & summary */}
                  <h3 className="text-xl font-semibold tracking-tight text-[var(--foreground)]">
                    {group.category}
                  </h3>
                  <p className="mt-1 mb-6 text-sm text-[var(--soft)]">
                    {group.summary}
                  </p>

                  {/* Interactive skill pills */}
                  <div className="mt-auto flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className="inline-flex items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--card)] px-3.5 py-1.5 text-[13px] font-medium text-[var(--muted)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent)]/75 hover:bg-[var(--accent-soft)] hover:text-[var(--foreground)]"
                      >
                        <span
                          aria-hidden="true"
                          className="h-1.5 w-1.5 rounded-full opacity-75"
                          style={{ backgroundColor: group.accent }}
                        />
                        {item}
                      </span>
                    ))}
                  </div>
                </SpotlightCard>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
