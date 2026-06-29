"use client";

import { Github, Linkedin } from "lucide-react";
import Image from "next/image";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="bg-[var(--surface)] text-[var(--foreground)] px-6 md:px-20 pt-28 pb-24 relative overflow-hidden">

      {/* Background glow */}
      <div className="absolute top-[-200px] left-[-200px] w-[500px] h-[500px] bg-cyan-500/20 rounded-full blur-[150px]"></div>
      <div className="absolute bottom-[-200px] right-[-200px] w-[500px] h-[500px] bg-purple-500/20 rounded-full blur-[150px]"></div>

      {/* HERO CONTAINER BOX */}

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 max-w-6xl mx-auto border border-[var(--border)] rounded-xl p-10 md:p-16 hover:border-cyan-400 transition"
      >

        <div className="w-full flex flex-col-reverse md:flex-row items-center justify-between gap-12">

          {/* TEXT SIDE */}

          <div className="max-w-xl">

            <h1 className="text-4xl md:text-6xl font-bold leading-tight">
              Hi, I&apos;m <span className="text-cyan-400">Om Abhishek Tripathi</span>
            </h1>

            <p className="mt-6 text-lg md:text-xl text-[var(--muted)]">
              B.Tech IT student building software projects, exploring Machine Learning to create intelligent systems, and practicing Data Structures and Algorithms to strengthen problem-solving skills.

            </p>

            <div className="mt-8 flex flex-wrap gap-4">

              <a
                href="#projects"
                className="px-6 py-3 bg-cyan-500 text-black rounded-lg font-semibold hover:bg-cyan-400 transition"
              >
                View Projects
              </a>

              <a
                href="/resume.pdf"
                download
                className="px-6 py-3 border border-[var(--border)] rounded-lg hover:border-cyan-400 transition"
              >
                Download Resume
              </a>

            </div>

            {/* Social icons */}

            <div className="flex gap-6 mt-8 text-[var(--muted)]">

              <a
                href="https://github.com/tripcoded"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-cyan-400 transition"
              >
                <Github size={28} />
              </a>

              <a
                href="https://www.linkedin.com/in/omabhishektripathi/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-cyan-400 transition"
              >
                <Linkedin size={28} />
              </a>

            </div>

          </div>

          {/* IMAGE SIDE */}

          <div className="flex justify-center md:justify-end">

            <Image
              src="/profile.jpeg"
              alt="Om Abhishek Tripathi"
              width={320}
              height={320}
              className="w-[150px] md:w-[320px] h-[150px] md:h-[320px] object-cover rounded-full border-4 border-cyan-400 shadow-lg shadow-cyan-500/20"
            />

          </div>

        </div>

      </motion.div>

    </section>
  );
}
