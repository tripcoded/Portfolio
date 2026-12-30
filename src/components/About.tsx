import Reveal from "@/components/Reveal";
import ScrollTextReveal from "@/components/ScrollTextReveal";
import StrokeHeading from "@/components/StrokeHeading";

export default function About() {
  return (
    <section
      id="about"
      className="bg-[var(--surface)] px-6 py-28 text-[var(--foreground)] md:px-20"
    >
      <div className="mx-auto max-w-5xl">
        <Reveal variant="up">
          <div className="mb-3 inline-flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.14em] text-[var(--accent)]">
            <span className="kicker-pixel" />
            <span>About Me</span>
          </div>
        </Reveal>

        <StrokeHeading
          align="left"
          lines={["BUILDING SOFTWARE", "THAT THINKS & SCALES"]}
          ariaLabel="Building software that thinks and scales"
          className="mb-10"
        />

        <div className="max-w-3xl space-y-7">
          <ScrollTextReveal
            text="I am a B.Tech Information Technology student with a strong interest in building scalable web applications. I have worked on full-stack and frontend projects using modern technologies like React, Node.js, and MongoDB."
            className="text-xl font-medium leading-relaxed tracking-[-0.01em] text-[var(--foreground)] md:text-2xl"
            offset={["start 0.88", "end 0.56"]}
          />

          <ScrollTextReveal
            text="Alongside web development, I am exploring Machine Learning and strengthening my foundation in Python and algorithms to build intelligent systems."
            className="text-xl font-medium leading-relaxed tracking-[-0.01em] text-[var(--foreground)] md:text-2xl"
            offset={["start 0.88", "end 0.58"]}
          />
        </div>

        <Reveal variant="up" delay={0.1} className="mt-10">
          <div className="border-l-2 border-[var(--accent)]/65 pl-5 text-sm leading-relaxed text-[var(--muted)]">
            Currently pursuing B.Tech IT at IET Gorakhpur (2024–2028) · Focused on
            full-stack engineering, AI/RAG systems, and open-source collaboration.
          </div>
        </Reveal>
      </div>
    </section>
  );
}
