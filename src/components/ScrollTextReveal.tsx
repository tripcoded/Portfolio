"use client";

import { useRef } from "react";
import {
  motion,
  type MotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";

type ScrollTextRevealProps = {
  text: string;
  className?: string;
  as?: "p" | "h2" | "h3" | "span";
  /** Minimum opacity of unrevealed words (default 0.16, matching Krevo). */
  baseOpacity?: number;
  /** ScrollTrigger-style offset window for scrub progression. */
  offset?: [string, string];
  /** Add a subtle vertical settle as each word lights up. */
  subtleLift?: boolean;
};

function RevealWord({
  word,
  progress,
  range,
  baseOpacity,
  subtleLift,
}: {
  word: string;
  progress: MotionValue<number>;
  range: [number, number];
  baseOpacity: number;
  subtleLift: boolean;
}) {
  const opacity = useTransform(progress, range, [baseOpacity, 1]);
  const y = useTransform(progress, range, subtleLift ? [6, 0] : [0, 0]);

  return (
    <motion.span
      style={{ opacity, y }}
      className="inline-block will-change-[opacity,transform]"
    >
      {word}
    </motion.span>
  );
}

/**
 * Scroll-scrubbed word-by-word illumination reveal.
 * Words transition smoothly from a muted silhouette (~16% opacity) to full ink
 * in sequence as the reader scrolls through the block (reversible both directions).
 */
export default function ScrollTextReveal({
  text,
  className = "",
  as = "p",
  baseOpacity = 0.16,
  offset = ["start 0.88", "end 0.58"],
  subtleLift = false,
}: ScrollTextRevealProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion() ?? false;

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: offset as ["start 0.88", "end 0.58"],
  });

  // Gentle spring catch-up approximating GSAP's `scrub: 0.4`.
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    mass: 0.35,
  });

  const words = text.trim().split(/\s+/);
  const Tag = as;

  if (prefersReduced) {
    return <Tag className={className}>{text}</Tag>;
  }

  return (
    <div ref={containerRef}>
      <Tag className={className}>
        {words.map((word, index) => {
          // Slight overlap between consecutive words creates a silky wave instead of hard steps.
          const total = Math.max(words.length, 1);
          const windowSize = Math.min(0.32, Math.max(0.12, 3.2 / total));
          const start = (index / total) * (1 - windowSize);
          const end = Math.min(1, start + windowSize);

          return (
            <span key={`${word}-${index}`} className="inline-block">
              <RevealWord
                word={word}
                progress={smoothProgress}
                range={[start, end]}
                baseOpacity={baseOpacity}
                subtleLift={subtleLift}
              />
              {index < words.length - 1 ? "\u00A0" : ""}
            </span>
          );
        })}
      </Tag>
    </div>
  );
}
