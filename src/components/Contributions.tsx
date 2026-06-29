"use client";

import Reveal from "@/components/Reveal";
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
// const mergedPullRequestsLink = "https://github.com/pulls/authored?q=is%3Apr+author%3A%40me+state%3Aclosed+archived%3Afalse+sort%3Aupdated-desc";

// Add, remove, or reorder contribution cards by editing this array.
const contributions: Contribution[] = [
  {
    title: "Debate AI",
    organization: "AOSSIE",
    date: "2025",
    description:
      "Resolved merge conflicts, restored broken syntax, and fixed buld errors to ensure successful project compilation and maintaining code stability.",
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
    pullRequest: "https://github.com/ABHIJEET-0001/AI-Powered-Career-Advice-/pull/191",
    repository: "https://github.com/ABHIJEET-0001/AI-Powered-Career-Advice-",
  },
  
];

export default function Contributions() {
  return (
    <Reveal>
      <section
        id="contributions"
        className="bg-[var(--surface)] px-6 py-24 text-[var(--foreground)] md:px-20"
      >
        <h2 className="mb-4 text-center text-3xl font-bold md:text-4xl">
          Open Source Contributions
        </h2>

        <p className="mx-auto mb-6 max-w-3xl text-center text-[var(--muted)]">
          Contributions to community projects through pull requests, issue
          fixes, code reviews, and collaborative development.
        </p>

        <div className="mx-auto mb-12 flex max-w-4xl flex-col items-center gap-4 text-center">
          <div className="flex flex-wrap justify-center gap-3">
            {[].map((tag) => (
              <span
                key={tag}
                className="rounded-md bg-[var(--card)] px-3 py-1 text-sm text-[var(--muted)]"
              >
                {tag}
              </span>
            ))}
          </div>

          <p className="text-sm text-[var(--soft)]">
            Contributed to multiple open-source organizations with {totalMergedPullRequests} merged pull requests. Highlighted contirubutions are shown below.
          </p>

          {/* {mergedPullRequestsLink && (
            <a
              href={mergedPullRequestsLink}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-[var(--border)] px-4 py-2 text-sm transition hover:border-cyan-400"
            >
              <GitPullRequest size={16} />
              View All Merged PRs
            </a>
          )} */}
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {contributions.map((contribution, index) => (
            <div
              key={index}
              className="flex h-full flex-col rounded-xl border border-[var(--border)] p-6 transition duration-300 hover:-translate-y-1 hover:border-cyan-400"
            >
              <p className="mb-2 text-sm text-cyan-400">
                {contribution.date}
              </p>

              <h3 className="mb-2 text-xl font-semibold">
                {contribution.title}
              </h3>

              <p className="mb-4 text-sm text-[var(--soft)]">
                {contribution.organization}
              </p>

              <p className="mb-5 text-[var(--muted)]">
                {contribution.description}
              </p>

              <div className="mb-6 flex flex-wrap gap-2">
                {contribution.tech.map((item) => (
                  <span
                    key={item}
                    className="rounded-md bg-[var(--card)] px-3 py-1 text-sm text-[var(--muted)]"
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
                      className="inline-flex items-center gap-2 rounded-lg border border-[var(--border)] px-4 py-2 text-sm transition hover:border-cyan-400"
                    >
                      <GitPullRequest size={16} />
                      Pull Request
                    </a>
                  )}

                  {contribution.repository && (
                    <a
                      href={contribution.repository}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-lg bg-cyan-500 px-4 py-2 text-sm text-black transition hover:bg-cyan-400"
                    >
                      <ExternalLink size={16} />
                      Repository
                    </a>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>
    </Reveal>
  );
}