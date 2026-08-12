import Image from "next/image";
import Reveal from "@/components/Reveal";
const projects = [
  {
    title: "ARIA – Personal AI Assistant",
    description:
      "A personal AI assistant designed to store knowledge, retrieve context from PDFs, YouTube videos, and GitHub repositories, and respond naturally like a conversational assistant.The backend currently runs locally due to resource constraints, while the frontend and AI pipeline are fully implemented.",
    tech: ["Next.js", "Python", "LangChain", "ChromaDB", "Groq API"],
    image: "/aria.png",
    github: "https://github.com/tripcoded/ARIA-mypersonalAI",
    demo: "https://aria-mypersonal-ai.vercel.app/"
  },
  {
    title: "Theft Alert-Extension",
    description:
      "Contributed to integrating Google Gemini for AI-based phishing analysis and supported FastAPI backend architecture and analysis-pipeline design. Also contirbuted in documentation the system architecture, APIs, and workflows..",
    tech: ["Chrommium V3", "Python", "Google Gemini", "FastAPI"],
    image: "/Theftalert.png",
    github: "https://github.com/tripcoded/Phishing-and-Fraud-Detection-Extension",
  },
  {
    title: "Track My Bus",
    description:
      "Real-time bus tracking web application that allows users to monitor live bus locations and plan travel efficiently using location-based updates. Independently designed and implemented the entire system, including architecture, development, and integration of real-time tracking features from end to end .",
    tech: ["React", "Node.js", "MongoDB"],
    image: "/trackmybus.png",
    github: "https://github.com/tripcoded/Track-My-Bus.git",
    demo: "https://track-my-bus-teal.vercel.app",
  },
  {
    title: "DealScout",
    description:
      "Product search and comparison platform powered by backend APIs.Worked on the backend development and integration of DealScout, implementing APIs and server-side logic to support product search and price comparison features",
    tech: ["Node.js", "Express"],
    image: "/dealscout.png",
    github: "https://github.com/tripcoded/DealScout.git",
    demo: "https://inquisitive-quokka-bc4bab.netlify.app/",
  },
  {
    title: "EduGrow",
    description:
      "Interactive educational platform with dashboards and responsive UI.Contributed primarily to frontend development .",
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
    <Reveal>
    <section id="projects" className="py-24 px-6 md:px-20 bg-[var(--surface)] text-[var(--foreground)]">
      <h2 className="text-3xl md:text-4xl font-bold mb-12">Projects</h2>

      <div className="grid md:grid-cols-2 gap-8">
{projects.map((project, index) => (
  <div key={index}>
    <div className="overflow-hidden rounded-lg mb-4">
      <Image
        src={project.image}
        alt={project.title}
        width={500}
        height={300}
        className="rounded-lg transition-transform duration-500 hover:scale-110"
      />
    </div>
    <h3 className="text-2xl font-semibold mb-2">{project.title}</h3>

    <p className="text-[var(--muted)] mb-4">{project.description}</p>

    <div className="flex flex-wrap gap-2 mb-4">
      {project.tech.map((t, i) => (
        <span
          key={i}
          className="text-sm bg-[var(--card)] px-3 py-1 rounded-md text-[var(--muted)]"
        >
          {t}
        </span>
      ))}
    </div>

    <div className="flex gap-4">
      <a
        href={project.github}
        target="_blank"
        className="text-sm px-4 py-2 border border-[var(--border)] rounded-lg hover:border-cyan-400 transition"
      >
        GitHub
      </a>

      {project.demo && (
        <a
          href={project.demo}
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm px-4 py-2 bg-cyan-500 text-black rounded-lg hover:bg-cyan-400 transition"
        >
          Live Demo
        </a>
      )}
    </div>
  </div>
))}
      </div>
    </section>
    </Reveal>
  );
}
