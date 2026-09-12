"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import { motion } from "framer-motion";
import ThemeToggle from "./ThemeToggle";

export default function Navbar() {
  const [open, setOpen] = useState<boolean>(false);

  return (
    <>
      <nav className="fixed top-0 w-full bg-[var(--surface)] backdrop-blur border-b border-[var(--border)] z-50">
        <div className="max-w-6xl mx-auto flex items-center justify-between px-6 py-4">

          {/* LEFT SIDE */}
          <div className="flex items-center gap-4">

            <button
              onClick={() => setOpen(true)}
              className="lg:hidden"
            >
              <Menu size={26} />
            </button>

            <h1 className="text-lg font-bold">
              Om.
            </h1>

          </div>

          {/* RIGHT SIDE */}
          <div className="flex items-center gap-6">

            {/* Desktop navigation */}
            <div className="hidden lg:flex items-center gap-6 text-[var(--muted)]">

              <a href="#about" className="hover:text-cyan-400 transition">
                About
              </a>
              <a href="#tech-stack" className="hover:text-cyan-400 transition">
                Tech Stack
              </a>
              <a href="#experience" className="hover:text-cyan-400 transition">
                Experience
              </a>
              <a href="#projects" className="hover:text-cyan-400 transition">
                Projects
              </a>
              <a href="#contributions" className="hover:text-cyan-400 transition">
                Contributions
              </a>
              <a href="#education" className="hover:text-cyan-400 transition">
                Education
              </a>
              <a href="#certificates" className="hover:text-cyan-400 transition">
                Certificates
              </a>
              <a href="#contact" className="hover:text-cyan-400 transition">
                Contact
              </a>

            </div>



            {/* Resume button always visible */}
            <div className="flex items-center gap-4">
              <ThemeToggle />
              <a
                href="/resume.pdf"
                download
                className="px-4 py-2 border border-cyan-400 rounded-lg text-cyan-400 hover:bg-cyan-400 hover:text-black transition"
              >
                Resume
              </a>
            </div>

          </div>

        </div>
      </nav>


      {/* OVERLAY */}
      {open && (
        <div
          onClick={() => setOpen(false)}
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40"
        />
      )}


      {/* SIDEBAR */}
      <motion.div
        initial={{ x: "-100%" }}
        animate={{ x: open ? 0 : "-100%" }}
        transition={{ duration: 0.35 }}
        className="fixed top-0 left-0 h-screen w-[75%] bg-[var(--surface-strong)] z-50 p-8 flex flex-col"
      >

        {/* CLOSE BUTTON */}
        <div className="flex justify-end">
          <button onClick={() => setOpen(false)}>
            <X size={28} />
          </button>
        </div>

        {/* MENU ITEMS */}
        <div className="mt-12 flex flex-col gap-8 text-xl text-[var(--muted)]">

          <a
            href="#about"
            onClick={() => setOpen(false)}
            className="hover:text-cyan-400 transition"
          >
            About
          </a>
          <a
            href="#tech-stack"
            onClick={() => setOpen(false)}
            className="hover:text-cyan-400 transition"
          >
            Tech Stack
          </a>
          <a
            href="#experience"
            onClick={() => setOpen(false)}
            className="hover:text-cyan-400 transition"
          >
            Experience
          </a>

          <a
            href="#projects"
            onClick={() => setOpen(false)}
            className="hover:text-cyan-400 transition"
          >
            Projects
          </a>
          <a
            href="#contributions"
            onClick={() => setOpen(false)}
            className="hover:text-cyan-400 transition"
          >
            Contributions
          </a>
          <a
            href="#education"
            onClick={() => setOpen(false)}
            className="hover:text-cyan-400 transition"
          >
            Education
          </a>
          <a
            href="#certificates"
            onClick={() => setOpen(false)}
            className="hover:text-cyan-400 transition"
          >
            Certificates
          </a>

          <a
            href="#contact"
            onClick={() => setOpen(false)}
            className="hover:text-cyan-400 transition"
          >
            Contact
          </a>

        </div>

      </motion.div>
    </>
  );
}
