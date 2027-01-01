"use client";

import { useId, useRef, useState, type MouseEvent } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";

type StrokeHeadingProps = {
  /** Single line or multiple lines of uppercase display text. */
  lines: string[];
  align?: "left" | "center";
  className?: string;
  /** Accessible heading text override (defaults to joined lines). */
  ariaLabel?: string;
};

const FONT_SIZE = 54;
const LINE_HEIGHT = 66;
const CHAR_WIDTH = 34;
const MIN_VIEWBOX_WIDTH = 760;
const STROKE_PERIMETER = 380;

/**
 * Krevo-inspired hollow outlined SVG heading that:
 * 1) Draws its letter strokes smoothly into view on scroll.
 * 2) Smoothly fills with a feathered multi-stop gradient pool following the pointer.
 */
export default function StrokeHeading({
  lines,
  align = "center",
  className = "",
  ariaLabel,
}: StrokeHeadingProps) {
  const prefersReduced = useReducedMotion() ?? false;
  const rawId = useId();
  const uid = rawId.replace(/[^a-zA-Z0-9_-]/g, "");
  const gradId = `sh-grad-${uid}`;
  const maskGradId = `sh-mask-grad-${uid}`;
  const maskId = `sh-mask-${uid}`;

  const svgRef = useRef<SVGSVGElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  const maxChars = Math.max(...lines.map((line) => line.length), 6);
  const viewBoxWidth = Math.max(
    MIN_VIEWBOX_WIDTH,
    Math.round(maxChars * CHAR_WIDTH + 40)
  );
  const viewBoxHeight = lines.length * LINE_HEIGHT + 16;
  const anchor = align === "center" ? "middle" : "start";
  const xPos = align === "center" ? viewBoxWidth / 2 : 4;
  const textLabel = ariaLabel ?? lines.join(" ");

  // Spring-smoothed pointer coordinates inside SVG viewBox space (zero React re-renders).
  const pointerX = useMotionValue(viewBoxWidth / 2);
  const pointerY = useMotionValue(viewBoxHeight / 2);
  const smoothX = useSpring(pointerX, { stiffness: 160, damping: 24, mass: 0.45 });
  const smoothY = useSpring(pointerY, { stiffness: 160, damping: 24, mass: 0.45 });

  const handleMouseMove = (event: MouseEvent<SVGSVGElement>) => {
    if (prefersReduced || !svgRef.current) return;
    const rect = svgRef.current.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;

    const svgX = ((event.clientX - rect.left) / rect.width) * viewBoxWidth;
    const svgY = ((event.clientY - rect.top) / rect.height) * viewBoxHeight;
    pointerX.set(svgX);
    pointerY.set(svgY);
  };

  const handleMouseEnter = (event: MouseEvent<SVGSVGElement>) => {
    if (prefersReduced || !svgRef.current) return;
    const rect = svgRef.current.getBoundingClientRect();
    if (rect.width > 0 && rect.height > 0) {
      const svgX = ((event.clientX - rect.left) / rect.width) * viewBoxWidth;
      const svgY = ((event.clientY - rect.top) / rect.height) * viewBoxHeight;
      pointerX.jump(svgX);
      pointerY.jump(svgY);
    }
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
  };

  return (
    <h2
      aria-label={textLabel}
      className={`select-none ${align === "center" ? "mx-auto flex justify-center" : ""} ${className}`}
    >
      <svg
        ref={svgRef}
        viewBox={`0 0 ${viewBoxWidth} ${viewBoxHeight}`}
        fill="none"
        role="img"
        aria-hidden="true"
        onMouseEnter={handleMouseEnter}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="h-auto w-full max-w-[760px] cursor-default overflow-visible"
        style={{ fontFamily: "var(--font-display), var(--font-sans), sans-serif" }}
      >
        <defs>
          {/* Aesthetic flowing gradient that fills the hollow letters under the cursor */}
          <linearGradient
            id={gradId}
            gradientUnits="userSpaceOnUse"
            x1="0"
            y1="0"
            x2={viewBoxWidth}
            y2={viewBoxHeight}
          >
            <stop offset="0%" stopColor="var(--accent-bright)" />
            <stop offset="32%" stopColor="var(--accent)" />
            <stop offset="65%" stopColor="#7dd3fc" />
            <stop offset="100%" stopColor="var(--highlight)" />
          </linearGradient>

          {/* Soft feathered radial mask centered on the spring-smoothed cursor */}
          <radialGradient
            id={maskGradId}
            gradientUnits="objectBoundingBox"
            cx="50%"
            cy="50%"
            r="50%"
          >
            <stop offset="0%" stopColor="white" stopOpacity="1" />
            <stop offset="45%" stopColor="white" stopOpacity="0.88" />
            <stop offset="78%" stopColor="white" stopOpacity="0.32" />
            <stop offset="100%" stopColor="white" stopOpacity="0" />
          </radialGradient>

          <mask id={maskId}>
            <rect
              x={-120}
              y={-120}
              width={viewBoxWidth + 240}
              height={viewBoxHeight + 240}
              fill="black"
            />
            <motion.circle
              cx={smoothX}
              cy={smoothY}
              fill={`url(#${maskGradId})`}
              initial={{ r: 0 }}
              animate={{ r: isHovered ? 165 : 0 }}
              transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
            />
          </mask>
        </defs>

        {/* Layer 1: Hollow stroke-drawn outline (draws smoothly on scroll) */}
        {lines.map((line, index) => {
          const yPos = index * LINE_HEIGHT + FONT_SIZE;

          return (
            <motion.text
              key={`stroke-${line}-${index}`}
              x={xPos}
              y={yPos}
              textAnchor={anchor}
              fontSize={FONT_SIZE}
              fontWeight={700}
              letterSpacing="0.04em"
              fill="transparent"
              stroke="var(--stroke-heading)"
              strokeWidth={1.6}
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={
                prefersReduced
                  ? { strokeDashoffset: 0, opacity: 1 }
                  : {
                      strokeDasharray: STROKE_PERIMETER,
                      strokeDashoffset: STROKE_PERIMETER,
                      opacity: 0.25,
                    }
              }
              whileInView={{
                strokeDasharray: STROKE_PERIMETER,
                strokeDashoffset: 0,
                opacity: 1,
              }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{
                strokeDashoffset: {
                  duration: 1.5,
                  delay: index * 0.16,
                  ease: [0.37, 0, 0.63, 1],
                },
                opacity: {
                  duration: 0.35,
                  delay: index * 0.16,
                  ease: "easeOut",
                },
              }}
            >
              {line}
            </motion.text>
          );
        })}

        {/* Layer 2: Aesthetic multi-stop color strictly on the hollow border, revealed by cursor mask */}
        {!prefersReduced && (
          <motion.g
            mask={`url(#${maskId})`}
            animate={{ opacity: isHovered ? 1 : 0 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="pointer-events-none"
            style={{ filter: "drop-shadow(0 0 8px rgba(183, 148, 246, 0.35))" }}
          >
            {lines.map((line, index) => {
              const yPos = index * LINE_HEIGHT + FONT_SIZE;

              return (
                <text
                  key={`border-glow-${line}-${index}`}
                  x={xPos}
                  y={yPos}
                  textAnchor={anchor}
                  fontSize={FONT_SIZE}
                  fontWeight={700}
                  letterSpacing="0.04em"
                  fill="transparent"
                  stroke={`url(#${gradId})`}
                  strokeWidth={2.2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  {line}
                </text>
              );
            })}
          </motion.g>
        )}
      </svg>
    </h2>
  );
}
