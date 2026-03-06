import Reveal from "@/components/Reveal";
import { Github, Linkedin, Mail, Instagram, Twitter } from "lucide-react";
export default function Contact() {
  return (
    <Reveal>
      <section
        id="contact"
        className="py-24 px-6 md:px-20 bg-[var(--surface)] text-[var(--foreground)]"
      >
        <div className="max-w-5xl mx-auto">

        {/* Heading */}
            <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
            Have an Idea? <span className="text-cyan-400">Let&apos;s Build It Together.</span>
            </h2>

        {/* Cards */}

        <div className="grid md:grid-cols-2 gap-8">

          {/* Email Card */}

          <div className="border border-[var(--border)] rounded-xl p-8 hover:border-cyan-400 transition">

            <h3 className="text-xl font-semibold mb-4">
              Shoot me an email
            </h3>

            <p className="text-[var(--muted)] mb-6">
              Interested in working together or discussing a project?
              Feel free to reach out.
            </p>

            <a
              href="mailto:omabhishektripathi@gmail.com"
              className="inline-flex items-center gap-3 px-5 py-3 border border-[var(--border)] rounded-lg hover:border-cyan-400 transition"
            >
              <Mail size={18} />
              Email Me
            </a>

          </div>

          {/* Social Card */}

          <div className="border border-[var(--border)] rounded-xl p-8 hover:border-cyan-400 transition">

            <h3 className="text-xl font-semibold mb-4">
              Connect With Me
            </h3>

            <p className="text-[var(--muted)] mb-6">
              You can also find me on these platforms.
            </p>

            <div className="flex flex-wrap gap-6 text-[var(--muted)]">

              <a
                href="https://github.com/tripcoded"
                target="_blank"
                className="hover:text-cyan-400 hover:shadow-lg hover:shadow-cyan-500/10 transition flex items-center gap-2"
              >
                <Github size={20} />
                GitHub
              </a>

              <a
                href="https://www.linkedin.com/in/omabhishektripathi/"
                target="_blank"
                className="hover:text-cyan-400 hover:shadow-lg hover:shadow-cyan-500/10 transition flex items-center gap-2"
              >
                <Linkedin size={20} />
                LinkedIn
              </a>

              <a
                href="https://www.instagram.com/omabhishektripathi/"
                target="_blank"
                className="hover:text-cyan-400 hover:shadow-lg hover:shadow-cyan-500/10 transition flex items-center gap-2"
            >
                <Instagram size={20} />
                Instagram
            </a>

            <a
                href="https://x.com/OmTripathi64609"
                target="_blank"
                className="hover:text-cyan-400 hover:shadow-lg hover:shadow-cyan-500/10 transition flex items-center gap-2"
            >
                <Twitter size={20} />
                X
            </a>

            </div>

          </div>

        </div>

      </div>
    </section>
    </Reveal>
  );
}
