"use client";

import { useCallback, type MouseEvent, type ReactNode } from "react";

type SpotlightCardProps = {
  children: ReactNode;
  className?: string;
  /** Subtle 3D cursor-reactive tilt (disable on large hero wrapper). */
  tilt?: boolean;
};

/**
 * Interactive card with:
 * - Mouse-tracking hairline spotlight border (`[data-spot]`)
 * - Soft inner aurora glow tracking the pointer
 * - Optional subtle 3D tilt reacting smoothly to pointer position
 */
export default function SpotlightCard({
  children,
  className = "",
  tilt = true,
}: SpotlightCardProps) {
  const handleMove = useCallback(
    (event: MouseEvent<HTMLDivElement>) => {
      const el = event.currentTarget;
      const rect = el.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;

      el.style.setProperty("--mx", `${x}px`);
      el.style.setProperty("--my", `${y}px`);

      if (tilt && rect.width > 0 && rect.height > 0) {
        const px = (x / rect.width - 0.5) * 2; // -1 to 1
        const py = (y / rect.height - 0.5) * 2; // -1 to 1
        el.style.setProperty("--rx", `${(-py * 3.5).toFixed(2)}deg`);
        el.style.setProperty("--ry", `${(px * 3.5).toFixed(2)}deg`);
      }
    },
    [tilt]
  );

  const handleLeave = useCallback(
    (event: MouseEvent<HTMLDivElement>) => {
      if (!tilt) return;
      const el = event.currentTarget;
      el.style.setProperty("--rx", "0deg");
      el.style.setProperty("--ry", "0deg");
    },
    [tilt]
  );

  return (
    <div
      data-spot
      data-tilt={tilt ? "" : undefined}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className={`spotlight-card relative ${tilt ? "tilt-card" : ""} ${className}`}
    >
      {children}
    </div>
  );
}
