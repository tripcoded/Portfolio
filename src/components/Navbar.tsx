"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { motion } from "framer-motion";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 w-full bg-[#0f172a]/90 backdrop-blur border-b border-gray-800 z-50">

      <div className="max-w-6xl mx-auto flex justify-between items-center px-6 py-4">

        {/* Logo */}
        <h1 className="text-lg font-bold text-white">
          Om.
        </h1>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center space-x-6 text-gray-400">

          <a href="#about" className="hover:text-cyan-400 transition">
            About
          </a>

          <a href="#projects" className="hover:text-cyan-400 transition">
            Projects
          </a>

          <a href="#contact" className="hover:text-cyan-400 transition">
            Contact
          </a>

          <a
            href="/resume.pdf"
            download
            className="ml-4 px-4 py-2 border border-cyan-400 rounded-lg text-cyan-400 hover:bg-cyan-400 hover:text-black transition"
          >
            Resume
          </a>

        </div>

        {/* Hamburger Button */}
        <button
          onClick={() => setOpen(true)}
          className="md:hidden text-white"
        >
          <Menu size={28} />
        </button>

      </div>


      {/* Dark Overlay */}
      {open && (
        <div
          onClick={() => setOpen(false)}
          className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40"
        />
      )}


      {/* Mobile Sidebar */}
      {open && (
        <motion.div
          initial={{ x: "-100%" }}
          animate={{ x: 0 }}
          transition={{ duration: 0.35 }}
          className="fixed top-0 left-0 h-screen w-[75%] bg-[#020617] z-50 p-8 flex flex-col gap-8"
        >

          {/* Close Button */}
          <button
            onClick={() => setOpen(false)}
            className="self-end text-white"
          >
            <X size={28} />
          </button>

          {/* Menu Links */}

          <a
            href="#about"
            onClick={() => setOpen(false)}
            className="text-xl text-gray-300 hover:text-cyan-400 transition"
          >
            About
          </a>

          <a
            href="#projects"
            onClick={() => setOpen(false)}
            className="text-xl text-gray-300 hover:text-cyan-400 transition"
          >
            Projects
          </a>

          <a
            href="#contact"
            onClick={() => setOpen(false)}
            className="text-xl text-gray-300 hover:text-cyan-400 transition"
          >
            Contact
          </a>

          <a
            href="/resume.pdf"
            download
            className="mt-4 px-4 py-2 border border-cyan-400 rounded-lg text-cyan-400 hover:bg-cyan-400 hover:text-black transition w-fit"
          >
            Resume
          </a>

        </motion.div>
      )}

    </nav>
  );
}