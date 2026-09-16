import Reveal from "@/components/Reveal";
import { BriefcaseBusiness, CalendarDays, MapPin } from "lucide-react";

type ExperienceItem = {
  role: string;
  organization: string;
  period: string;
  location: string;
  current?: boolean;
  highlights: string[];
  tags: string[];
};

// Add, remove, reorder, or edit experience entries here.
const experiences: ExperienceItem[] = [
  {
    role: "Technical Coordinator",
    organization: "IET TechSphere",
    period: "2026 - Present",
    location: "IET Gorakhpur",
    current: true,
    highlights: [
      "Coordinate technical initiatives for the college's technical community and support student-led technical activities.",
      "Help with planning, collaboration, and execution across projects, events, and team workflows.",
    ],
    tags: ["Leadership", "Technical Team", "Coordination"],
  },
  {
    role: "Web Development Internship",
    organization: "InAmigos",
    period: "May 2026 - May 2026",
    location: "Remote",
    highlights: [
      "Developed a web platform prototype for the foundation using React and Java.",
      "Collaborated with the team to develop and refine platform features and user-interface components.",
    ],
    tags: ["React", "Java", "Frontend", "Prototype"],
  },
  {
    role: "Open-Source Contribution",
    organization: "GSSoC 2026, ArduPilot, AOSSIE, EWoC",
    period: "2026",
    location: "Remote",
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
    period: "December 2025 - February 2026",
    location: "Delhi, Remote",
    highlights: [
      "Represented Entrepreneurship Development Cell (eDC), IIT Delhi, as a Campus Ambassador, promoting entrepreneurship initiatives and increasing student participation through targeted outreach and engagement campaigns.",
    ],
    tags: ["Entrepreneurship", "Outreach", "Community"],
  },
];

export default function Experience() {
  return (
    <Reveal>
      <section
        id="experience"
        className="bg-[var(--surface)] px-6 py-24 text-[var(--foreground)] md:px-20"
      >
        <div className="mx-auto max-w-5xl">
          <h2 className="mb-4 text-center text-3xl font-bold md:text-4xl">
            Experience
          </h2>

          <p className="mx-auto mb-14 max-w-3xl text-center text-[var(--muted)]">
            Roles, internships, community work, and technical coordination
            experience.
          </p>

          <div className="relative">
            <div className="absolute left-4 top-0 h-full w-[2px] bg-[var(--border)] lg:left-1/2 lg:-translate-x-1/2" />

            <div className="space-y-10">
              {experiences.map((experience, index) => (
                <article
                  key={`${experience.role}-${experience.organization}`}
                  className={`relative pl-12 lg:flex lg:pl-0 ${
                    index % 2 === 0 ? "lg:justify-start" : "lg:justify-end"
                  }`}
                >
                  <span className="absolute left-4 top-7 h-4 w-4 -translate-x-1/2 rounded-full border-4 border-[var(--surface)] bg-cyan-400 lg:left-1/2" />

                  <div className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6 transition duration-300 hover:-translate-y-1 hover:border-cyan-400 lg:w-[46%]">
                    <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <div className="mb-2 flex items-center gap-2 text-sm text-cyan-400">
                          <BriefcaseBusiness size={16} />
                          <span>{experience.organization}</span>
                        </div>

                        <h3 className="text-xl font-semibold">
                          {experience.role}
                        </h3>
                      </div>

                      {experience.current && (
                        <span className="rounded-md bg-cyan-500 px-3 py-1 text-xs font-semibold text-black">
                          Current
                        </span>
                      )}
                    </div>

                    <div className="mb-5 flex flex-wrap gap-x-5 gap-y-2 text-sm text-[var(--soft)]">
                      <span className="inline-flex items-center gap-2">
                        <CalendarDays size={15} />
                        {experience.period}
                      </span>
                      <span className="inline-flex items-center gap-2">
                        <MapPin size={15} />
                        {experience.location}
                      </span>
                    </div>

                    <ul className="space-y-3 text-[var(--muted)]">
                      {experience.highlights.map((highlight) => (
                        <li key={highlight} className="flex gap-3">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-6 flex flex-wrap gap-2">
                      {experience.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md bg-[var(--card)] px-3 py-1 text-sm text-[var(--muted)]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
    </Reveal>
  );
}
