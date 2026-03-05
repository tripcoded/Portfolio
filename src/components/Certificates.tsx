"use client";

import Reveal from "@/components/Reveal";

const certificates = [
  {
    title: "Machine Learning Training",
    issuer: "Acmegrade",
    date: "Jun 2025 – Jul 2025",
    link: "/certificates/mltraining.pdf",
  },
  {
    title: "Artificial Intelligence",
    issuer: "Samsung Innovation Campus",
    date: "Jul 2025 – Oct 2025",
    link: "/certificates/samsungai.pdf",
  },
  {
    title: "ECWoC 2026 Open Source Contributor",
    issuer: "Elite Coders",
    date: "2026",
    link: "/certificates/ecwoc-id.png",
  },
  {
    title: "Paranox 2.0 Hackathon Finalist",
    issuer: "TechXNinjas",
    date: "2025",
    link: "/certificates/paranoxfinalist.jpeg",
  },
];

export default function Certificates() {
  return (
    <Reveal>
      <section
        id="certificates"
        className="py-24 px-6 md:px-20 bg-[#020617] text-white"
      >
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
          Certificates
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {certificates.map((cert, index) => (
            <div
              key={index}
              className="border border-gray-800 rounded-xl p-6 hover:border-cyan-400 hover:-translate-y-1 transition duration-300"
            >
              <h3 className="text-xl font-semibold mb-2">
                {cert.title}
              </h3>

              <p className="text-gray-400 text-sm">
                {cert.issuer}
              </p>

              <p className="text-gray-500 text-sm mb-4">
                {cert.date}
              </p>

              <a
                href={cert.link}
                target="_blank"
                className="inline-block px-4 py-2 bg-cyan-500 text-black rounded-lg hover:bg-cyan-400 transition"
              >
                View Certificate
              </a>
            </div>
          ))}

        </div>
      </section>
    </Reveal>
  );
}