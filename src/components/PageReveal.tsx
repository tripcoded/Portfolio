"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export default function PageReveal() {
  const [show, setShow] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setShow(false), 1200);
    return () => clearTimeout(timer);
  }, []);

  if (!show) return null;

  const strips = Array.from({ length: 5 });

  return (
    <div className="fixed inset-0 z-[9999] flex pointer-events-none">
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