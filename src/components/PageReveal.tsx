"use client";

import { motion } from "framer-motion";

export default function PageReveal() {
  const strips = Array.from({ length: 5 });

  return (
    <div className="fixed inset-0 z-[9999] flex">
      {strips.map((_, i) => (
        <motion.div
          key={i}
          initial={{ y: "-100%" }}
          animate={{ y: "100%" }}
          transition={{
            duration: 0.9,
            delay: i * 0.08,
            ease: "easeInOut",
          }}
          className="flex-1 h-full bg-gradient-to-b from-cyan-400 via-cyan-500 to-cyan-600"
        />
      ))}
    </div>
  );
}