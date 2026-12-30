"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useState } from "react";

/**
 * Subtle editorial fade entrance (softer and quicker than the original 5-strip wipe).
 */
export default function PageReveal() {
  const prefersReduced = useReducedMotion() ?? false;
  const [show, setShow] = useState(true);

  if (!show || prefersReduced) return null;

  return (
    <motion.div
      aria-hidden="true"
      initial={{ opacity: 1 }}
      animate={{ opacity: 0 }}
      transition={{ duration: 0.6, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
      onAnimationComplete={() => setShow(false)}
      className="pointer-events-none fixed inset-0 z-[9999] bg-[var(--background)]"
    />
  );
}
