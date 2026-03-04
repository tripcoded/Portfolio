"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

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
        <div className="hidden md:flex space-x-6 text-gray-400">
          <Link href="#about" className="hover:text-cyan-400 transition">
            About
          </Link>
          <a href="#projects" className="hover:text-cyan-400 transition">
            Projects
          </a>
          <Link href="#contact" className="hover:text-cyan-400 transition">
            Contact
          </Link>
            <a
            href="/resume.pdf"
            download
            className="ml-4 px-4 py-2 border border-cyan-400 rounded-lg text-cyan-400 hover:bg-cyan-400 hover:text-black transition"
            >
            Resume
                </a>


        </div>

        {/* Hamburger Icon */}
        <button
          className="md:hidden text-gray-300"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden bg-[#0f172a] border-t border-gray-800 flex flex-col items-center py-6 space-y-4 text-gray-400">

          <Link
            href="#about"
            onClick={() => setOpen(false)}
            className="hover:text-cyan-400 transition"
          >
            About
          </Link>

          <Link
            href="#projects"
            onClick={() => setOpen(false)}
            className="hover:text-cyan-400 transition"
          >
            Projects
          </Link>

          <Link
            href="#contact"
            onClick={() => setOpen(false)}
            className="hover:text-cyan-400 transition"
          >
            Contact
          </Link>

        </div>
      )}
    </nav>
  );
}