"use client";

import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full backdrop-blur-md bg-[#0f172a]/80 border-b border-gray-800 z-50">
      <div className="max-w-6xl mx-auto px-6 py-5 flex justify-between items-center">
        
        <h1 className="text-lg font-bold text-white">
          Om.
        </h1>

        <div className="space-x-6 hidden md:flex text-gray-400">
          <Link href="#about" className="hover:text-cyan-400 transition">
            About
          </Link>

          <Link href="#projects" className="hover:text-cyan-400 transition">
            Projects
          </Link>

          <Link href="#contact" className="hover:text-cyan-400 transition">
            Contact
          </Link>
        </div>

      </div>
    </nav>
  );
}