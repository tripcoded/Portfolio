import Image from "next/image";
import Reveal from "@/components/Reveal";
import ScrollTextReveal from "@/components/ScrollTextReveal";
import SpotlightCard from "@/components/SpotlightCard";
import StrokeHeading from "@/components/StrokeHeading";

const projects = [
  {
    title: "ARIA – Personal AI Assistant",
    description:
      "A personal AI assistant designed to store knowledge, retrieve context from PDFs, YouTube videos, and GitHub repositories, and provide context-aware responses. The backend currently runs locally due to resource constraints, while the frontend and AI pipeline are fully implemented.",
    tech: ["Next.js", "Python", "LangChain", "ChromaDB", "Groq API"],
    image: "/aria.png",
    github: "https://github.com/tripcoded/ARIA-mypersonalAI",
    demo: "https://aria-mypersonal-ai.vercel.app/",
  },
  {
    title: "Theft Alert-Extension",
    description:
      "Contributed to integrating Google Gemini for AI-based phishing analysis and supported the FastAPI backend architecture and analysis pipeline design. Also contributed to documenting the system architecture, APIs, and workflows.",
    tech: ["Chromium V3", "Python", "Google Gemini", "FastAPI"],
    image: "/Theftalert.png",
    github:
      "https://github.com/tripcoded/Phishing-and-Fraud-Detection-Extension",
  },
  {
    title: "Track My Bus",
    description:
      "Real-time bus tracking web application that allows users to monitor live bus locations and plan travel efficiently using location-based updates. Independently designed and implemented the entire system, including its architecture, development, and real-time tracking features.",
    tech: ["React", "Node.js", "MongoDB"],
    image: "/trackmybus.png",
    github: "https://github.com/tripcoded/Track-My-Bus.git",
    demo: "https://track-my-bus-teal.vercel.app",
  },
  {
    title: "DealScout",
    description:
      "Product search and comparison platform powered by backend APIs. Worked on the backend development and integration of DealScout, implementing APIs and server-side logic to support product search and price comparison features.",
    tech: ["Node.js", "Express"],
    image: "/dealscout.png",
    github: "https://github.com/tripcoded/DealScout.git",
    demo: "https://inquisitive-quokka-bc4bab.netlify.app/",
  },
  {
    title: "EduGrow",
    description:
      "Interactive educational platform with dashboards and responsive UI. Contributed primarily to frontend development.",
    tech: ["HTML", "CSS", "JS"],
    image: "/edugrow.png",
    github: "https://github.com/tripcoded/EduGrow.git",
    demo: "https://edu-grow-zeta.vercel.app/",
  },
  {
    title: "StudyBuddy",
    description:
      "A collaborative study platform where students can find study partners, share resources, and stay productive together.",
    tech: ["Next.js", "React", "Node.js"],
    image: "/Studybuddy.png",
    github: "https://github.com/tripcoded/Studybuddy",
    demo: "https://studybuddy-black-seven.vercel.app/",
  },
];

export default function Projects() {
  return (
    <section
      id="projects"
      className="bg-[var(--background)] px-6 py-28 text-[var(--foreground)] md:px-20"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-14 text-center">
          <Reveal variant="up">
            <div className="mb-3 inline-flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.14em] text-[var(--accent)]">
              <span className="kicker-pixel" />
              <span>Selected Work</span>
            </div>
          </Reveal>

          <StrokeHeading lines={["PROJECTS"]} className="mb-4" />

          <ScrollTextReveal
            text="Full-stack apps, AI pipelines, and browser tools crafted from idea to deployment."
            className="mx-auto max-w-2xl text-base leading-relaxed text-[var(--muted)] md:text-lg"
            offset={["start 0.92", "end 0.7"]}
          />
        </div>

        <div className="grid gap-7 md:grid-cols-2">
          {projects.map((project, index) => (
            <Reveal
              key={project.title}
              variant="up"
              delay={(index % 2) * 0.08}
              className="h-full"
            >
              <SpotlightCard className="flex h-full flex-col rounded-2xl border border-[var(--line)] bg-[var(--card-elevated)] p-5 transition duration-300 hover:-translate-y-1">
                <div className="mb-5 overflow-hidden rounded-xl border border-[var(--line)] bg-[var(--surface-strong)]">
                  <Image
                    src={project.image}
                    alt={project.title}
                    width={800}
                    height={500}
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="aspect-[16/10] w-full object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.2,0.7,0.2,1)] hover:scale-[1.04]"
                  />
                </div>

                <div className="flex flex-1 flex-col">
                  <h3 className="mb-2 text-xl font-semibold tracking-tight md:text-2xl">
                    {project.title}
                  </h3>

                  <p className="mb-5 text-[15px] leading-relaxed text-[var(--muted)]">
                    {project.description}
                  </p>

                  <div className="mb-6 flex flex-wrap gap-2">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="rounded-full border border-[var(--line)] bg-[var(--card)] px-3 py-1 text-xs text-[var(--muted)]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="mt-auto flex flex-wrap gap-3">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-full border border-[var(--border)] px-4 py-2 text-sm transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
                    >
                      GitHub
                    </a>

                    {project.demo && (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded-full bg-[var(--highlight)] px-4 py-2 text-sm font-semibold text-[#17151a] transition hover:brightness-95"
                      >
                        Live Demo
                      </a>
                    )}
                  </div>
                </div>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
