import Reveal from "@/components/Reveal";
export default function TechStack() {
  const skills = [
    "Python",
    "C++",
    "JavaScript",
    "React",
    "Node.js",
    "MongoDB",
    "HTML",
    "CSS",
    "Git",
    "Machine Learning"
  ];

  return (
    <Reveal>
    <section className="py-24 px-6 md:px-20 bg-[#0f172a] text-white">
      
      <h2 className="text-3xl md:text-4xl font-bold mb-12">
        Tech Stack
      </h2>

      <div className="flex flex-wrap gap-4">
        {skills.map((skill, index) => (
          <span
            key={index}
            className="px-4 py-2 bg-gray-800 rounded-lg text-gray-300 hover:bg-cyan-500 hover:text-black transition"
          >
            {skill}
          </span>
        ))}
      </div>

    </section>
    </Reveal>
  );
}