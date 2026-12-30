"use client";

import Reveal from "@/components/Reveal";
import ScrollTextReveal from "@/components/ScrollTextReveal";
import SpotlightCard from "@/components/SpotlightCard";
import StrokeHeading from "@/components/StrokeHeading";
import { ExternalLink, GitPullRequest } from "lucide-react";

type Contribution = {
  title: string;
  organization: string;
  date: string;
  description: string;
  tech: string[];
  pullRequest?: string;
  repository?: string;
};

const totalMergedPullRequests = 8;

const contributions: Contribution[] = [
  {
    title: "Debate AI",
    organization: "AOSSIE",
    date: "2025",
    description:
      "Resolved merge conflicts, restored broken syntax, and fixed build errors to ensure successful project compilation and maintain code stability.",
    tech: ["Open Source", "Git", "GitHub", "Merge Conflicts"],
    pullRequest: "https://github.com/AOSSIE-Org/DebateAI/pull/139",
    repository: "https://github.com/AOSSIE-Org/DebateAI/tree/main",
  },
  {
    title: "Methodic Configurator",
    organization: "ArduPilot",
    date: "2026",
    description:
      "Fixed a major issue where adding parameters one-by-one through the GUI was inefficient and time-consuming when multiple related parameters needed to be added.",
    tech: ["Open Source", "Git", "GitHub", "GUI"],
    pullRequest: "https://github.com/ArduPilot/MethodicConfigurator/pull/1170",
    repository: "https://github.com/ArduPilot/MethodicConfigurator",
  },
  {
    title: "Ai-Powered Career Advice",
    organization: "Elite Coders",
    date: "2026",
    description:
      "Implemented input validation and contextual error handling for the career search feature, preventing invalid queries and enhancing user experience through meaningful feedback and search guidance.",
    tech: ["Open Source", "Git", "GitHub", "Workflow", "JWT", "Authentication"],
    pullRequest:
      "https://github.com/ABHIJEET-0001/AI-Powered-Career-Advice-/pull/191",
    repository: "https://github.com/ABHIJEET-0001/AI-Powered-Career-Advice-",
  },
];

export default function Contributions() {
  return (
    <section
      id="contributions"
      className="bg-[var(--surface)] px-6 py-28 text-[var(--foreground)] md:px-20"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 text-center">
          <Reveal variant="up">
            <div className="mb-3 inline-flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.14em] text-[var(--accent)]">
              <span className="kicker-pixel" />
              <span>Community Work</span>
            </div>
          </Reveal>

          <StrokeHeading
            lines={["OPEN SOURCE"]}
            ariaLabel="Open Source Contributions"
            className="mb-4"
          />

          <ScrollTextReveal
            text={`Contributed to multiple open-source organizations with ${totalMergedPullRequests} merged pull requests through fixes, reviews, and collaborative workflows.`}
            className="mx-auto max-w-2xl text-base leading-relaxed text-[var(--muted)]"
            offset={["start 0.92", "end 0.7"]}
          />
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {contributions.map((contribution, index) => (
            <Reveal
              key={contribution.title}
              variant="up"
              delay={index * 0.08}
              className="h-full"
            >
              <SpotlightCard className="flex h-full flex-col rounded-2xl border border-[var(--line)] bg-[var(--card-elevated)] p-6 transition duration-300 hover:-translate-y-1">
                <p className="mb-2 font-mono text-xs uppercase tracking-[0.1em] text-[var(--accent)]">
                  {contribution.date}
                </p>

                <h3 className="mb-1 text-xl font-semibold tracking-tight">
                  {contribution.title}
                </h3>

                <p className="mb-4 text-sm text-[var(--soft)]">
                  {contribution.organization}
                </p>

                <p className="mb-5 text-[15px] leading-relaxed text-[var(--muted)]">
                  {contribution.description}
                </p>

                <div className="mb-6 flex flex-wrap gap-2">
                  {contribution.tech.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-[var(--line)] px-3 py-1 text-xs text-[var(--muted)]"
                    >
                      {item}
                    </span>
                  ))}
                </div>

                {(contribution.pullRequest || contribution.repository) && (
                  <div className="mt-auto flex flex-wrap gap-3">
                    {contribution.pullRequest && (
                      <a
                        href={contribution.pullRequest}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] px-4 py-2 text-sm transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
                      >
                        <GitPullRequest size={15} />
                        Pull Request
                      </a>
                    )}

                    {contribution.repository && (
                      <a
                        href={contribution.repository}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 rounded-full bg-[var(--highlight)] px-4 py-2 text-sm font-semibold text-[#17151a] transition hover:brightness-95"
                      >
                        <ExternalLink size={15} />
                        Repository
                      </a>
                    )}
                  </div>
                )}
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
