"use client";

import Reveal from "@/components/Reveal";
import ScrollTextReveal from "@/components/ScrollTextReveal";
import SpotlightCard from "@/components/SpotlightCard";
import StrokeHeading from "@/components/StrokeHeading";
import { ArrowUpRight } from "lucide-react";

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
  {
    title: "Elite Hack 1.0 Participant",
    issuer: "Elite Coders",
    date: "2026",
    link: "/certificates/elitehack1.0.png",
  },
  {
    title: "IBM Granite Models for Software Development",
    issuer: "IBM",
    date: "2026",
    link: "/certificates/IBMgranite.jpeg",
  },
  {
    title: "IBM SkillsBuild AI Strategy & Business Intelligence Internship",
    issuer: "CSRBOX, AICTE",
    date: "2026",
    link: "/certificates/ibm_internship.pdf",
  },
];

export default function Certificates() {
  return (
    <section
      id="certificates"
      className="bg-[var(--surface)] px-6 py-28 text-[var(--foreground)] md:px-20"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-14 text-center">
          <Reveal variant="up">
            <div className="mb-3 inline-flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.14em] text-[var(--accent)]">
              <span className="kicker-pixel" />
              <span>Credentials &amp; Awards</span>
            </div>
          </Reveal>

          <StrokeHeading lines={["CERTIFICATES"]} className="mb-4" />

          <ScrollTextReveal
            text="Training programs, hackathons, and certifications spanning AI, ML, and software development."
            className="mx-auto max-w-2xl text-base leading-relaxed text-[var(--muted)]"
            offset={["start 0.92", "end 0.7"]}
          />
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {certificates.map((cert, index) => (
            <Reveal
              key={cert.title}
              variant="up"
              delay={(index % 3) * 0.07}
              className="h-full"
            >
              <SpotlightCard className="flex h-full flex-col rounded-2xl border border-[var(--line)] bg-[var(--card-elevated)] p-6 transition duration-300 hover:-translate-y-1">
                <p className="mb-2 font-mono text-xs uppercase tracking-[0.08em] text-[var(--accent)]">
                  {cert.date}
                </p>

                <h3 className="mb-2 text-lg font-semibold leading-snug tracking-tight">
                  {cert.title}
                </h3>

                <p className="mb-6 text-sm text-[var(--muted)]">{cert.issuer}</p>

                <a
                  href={cert.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-auto inline-flex w-fit items-center gap-1.5 rounded-full border border-[var(--border)] px-4 py-2 text-sm font-medium transition hover:border-[var(--highlight)] hover:bg-[var(--highlight)] hover:text-[#17151a]"
                >
                  View Certificate
                  <ArrowUpRight size={15} />
                </a>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
