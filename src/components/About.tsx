import Reveal from "@/components/Reveal";
export default function About() {
  return (
    <Reveal>
      <section id="about" className="py-24 px-6 md:px-20 bg-[var(--surface)] text-[var(--foreground)]">
        
        <h2 className="text-3xl md:text-4xl font-bold mb-8">
          About Me
      </h2>

      <p className="max-w-3xl text-[var(--muted)] leading-relaxed text-lg">
        I am a B.Tech Information Technology student with a strong interest in
        building scalable web applications. I have worked on full-stack and
        frontend projects using modern technologies like React, Node.js and
        MongoDB.
        <br />
        <br />
        Alongside web development, I am actively exploring Machine Learning and
        strengthening my foundation in Python and algorithms to move toward
        intelligent systems development.
      </p>

    </section>
    
    </Reveal>
  );
}
