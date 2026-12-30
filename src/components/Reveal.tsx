"use client";

import { type ReactNode } from "react";
import { motion, useReducedMotion, type Variants } from "framer-motion";

export type RevealVariant =
  | "up"
  | "left"
  | "right"
  | "scale"
  | "fade"
  | "blur"
  | "arch";

const POWER3_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

const variantMap: Record<RevealVariant, Variants> = {
  up: {
    hidden: { opacity: 0, y: 34 },
    visible: { opacity: 1, y: 0 },
  },
  left: {
    hidden: { opacity: 0, x: -34 },
    visible: { opacity: 1, x: 0 },
  },
  right: {
    hidden: { opacity: 0, x: 34 },
    visible: { opacity: 1, x: 0 },
  },
  scale: {
    hidden: { opacity: 0, scale: 0.9, y: 16 },
    visible: { opacity: 1, scale: 1, y: 0 },
  },
  fade: {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
  },
  blur: {
    hidden: { opacity: 0, y: 16, filter: "blur(10px)" },
    visible: { opacity: 1, y: 0, filter: "blur(0px)" },
  },
  arch: {
    hidden: { opacity: 0.2, clipPath: "inset(92% 0% 0% 0%)" },
    visible: { opacity: 1, clipPath: "inset(0% 0% 0% 0%)" },
  },
};

type RevealProps = {
  children: ReactNode;
  variant?: RevealVariant;
  delay?: number;
  duration?: number;
  className?: string;
};

/**
 * Refined trigger-once content reveal inspired by Krevo's `data-reveal` presets.
 */
export default function Reveal({
  children,
  variant = "up",
  delay = 0,
  duration,
  className = "",
}: RevealProps) {
  const prefersReduced = useReducedMotion() ?? false;

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  const effectiveDuration = duration ?? (variant === "arch" ? 1.15 : 0.85);

  return (
    <motion.div
      variants={variantMap[variant]}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.12, margin: "0px 0px -6% 0px" }}
      transition={{
        duration: effectiveDuration,
        delay,
        ease: POWER3_OUT,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
