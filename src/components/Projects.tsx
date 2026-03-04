import Reveal from "@/components/Reveal";
const projects = [
  {
    title: "Track My Bus",
    description:
      "A real-time bus tracking web application that allows users to monitor live bus locations and plan travel efficiently.",
    tech: ["React", "Node.js", "MongoDB"],
    github: "https://github.com/tripcoded",
    demo: "#",
  },
  {
    title: "DealScout",
    description:
      "Backend-powered product search and comparison platform using REST APIs.",
    tech: ["Node.js", "Express", "API"],
    github: "https://github.com/tripcoded",
    demo: "#",
  },
  {
    title: "EduGrow",
    description:
      "Interactive educational platform with responsive UI and dashboards.",
    tech: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com/tripcoded",
    demo: "#",
  },
];

export default function Projects() {
  return (
    <Reveal>
    <section id="projects" className="py-24 px-6 md:px-20 bg-[#0f172a] text-white">
      <h2 className="text-3xl md:text-4xl font-bold mb-12">Projects</h2>

      <div className="grid md:grid-cols-2 gap-8">
        {projects.map((project, index) => (
          <div
            key={index}
            className="border border-gray-800 rounded-xl p-6 hover:border-cyan-400 hover:-translate-y-1 transition-all duration-300"
          >
            <h3 className="text-xl font-semibold mb-3">{project.title}</h3>

            <p className="text-gray-400 mb-4">{project.description}</p>

            <div className="flex flex-wrap gap-2 mb-4">
              {project.tech.map((t, i) => (
                <span
                  key={i}
                  className="text-sm bg-gray-800 px-3 py-1 rounded-md text-gray-300"
                >
                  {t}
                </span>
              ))}
            </div>

            <div className="flex gap-4">
              <a
                href={project.github}
                target="_blank"
                className="text-sm px-4 py-2 border border-gray-700 rounded-lg hover:border-cyan-400 transition"
              >
                GitHub
              </a>

              <a
                href={project.demo}
                className="text-sm px-4 py-2 bg-cyan-500 text-black rounded-lg hover:bg-cyan-400 transition"
              >
                Live Demo
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
    </Reveal>
  );
}