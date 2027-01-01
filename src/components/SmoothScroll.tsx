"use client";

import { useEffect } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";

/**
 * Silky, jitter-free inertial smooth scrolling (Lenis-inspired damped glide)
 * plus a fixed top scrubbed gradient scroll progress bar.
 *
 * Key anti-jitter guarantees:
 * - Frame-rate-independent exponential damping (consistent across 60/120/144Hz)
 * - Integer pixel rounding + skip duplicate scrollTo calls (no sub-pixel vibration)
 * - Native `scroll-behavior: auto` so CSS never fights rAF
 * - Leaves trackpad momentum, nested dialogs (AriaBot/Contact), keyboard & touch intact
 */
export default function SmoothScroll() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 32,
    restDelta: 0.001,
  });
  const opacity = useTransform(scaleX, [0, 0.003], [0, 1]);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    // Higher = snappier, lower = floatier. ~7.2 matches Lenis's `lerp: 0.11` @ 60fps.
    const DAMPING = 7.2;
    const WHEEL_MULTIPLIER = 1.05;

    let currentY = window.scrollY;
    let targetY = window.scrollY;
    let lastWrittenY = Math.round(currentY);
    let rafId: number | null = null;
    let lastTime = 0;

    const getMaxScroll = () =>
      Math.max(
        0,
        document.documentElement.scrollHeight - window.innerHeight
      );

    const clamp = (value: number, min: number, max: number) =>
      Math.min(Math.max(value, min), max);

    const stopLoop = () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
      lastTime = 0;
    };

    const syncFromWindow = () => {
      currentY = window.scrollY;
      targetY = window.scrollY;
      lastWrittenY = Math.round(currentY);
    };

    const hasScrollableAncestor = (
      target: EventTarget | null,
      deltaY: number
    ): boolean => {
      let node = target instanceof HTMLElement ? target : null;

      while (
        node &&
        node !== document.body &&
        node !== document.documentElement
      ) {
        if (node.hasAttribute("data-lenis-prevent")) {
          return true;
        }

        const style = window.getComputedStyle(node);
        const overflowY = style.overflowY;
        const canScrollY =
          (overflowY === "auto" || overflowY === "scroll") &&
          node.scrollHeight > node.clientHeight + 1;

        if (canScrollY) {
          const atTop = node.scrollTop <= 0;
          const atBottom =
            node.scrollTop + node.clientHeight >= node.scrollHeight - 1;
          if ((deltaY < 0 && !atTop) || (deltaY > 0 && !atBottom)) {
            return true;
          }
          if (node.closest('[role="dialog"]')) {
            return true;
          }
        }

        node = node.parentElement;
      }

      return false;
    };

    const tick = (now: number) => {
      if (lastTime === 0) {
        lastTime = now;
      }

      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const maxScroll = getMaxScroll();
      targetY = clamp(targetY, 0, maxScroll);

      const alpha = 1 - Math.exp(-DAMPING * dt);
      currentY += (targetY - currentY) * alpha;

      const remaining = Math.abs(targetY - currentY);
      if (remaining < 0.5) {
        currentY = targetY;
        const finalY = Math.round(currentY);
        if (finalY !== lastWrittenY) {
          window.scrollTo(0, finalY);
          lastWrittenY = finalY;
        }
        stopLoop();
        return;
      }

      const nextY = Math.round(currentY);
      if (nextY !== lastWrittenY) {
        window.scrollTo(0, nextY);
        lastWrittenY = nextY;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (rafId === null) {
        lastTime = 0;
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const onWheel = (event: WheelEvent) => {
      // Allow browser zoom and horizontal-dominant gestures.
      if (event.ctrlKey || event.metaKey) return;
      if (Math.abs(event.deltaX) > Math.abs(event.deltaY)) return;

      // Respect locked body scroll (contact dialog, overlays).
      if (document.body.style.overflow === "hidden") return;

      // Leave nested scroll containers (AriaBot chat, dialogs, textareas) native.
      if (hasScrollableAncestor(event.target, event.deltaY)) return;

      event.preventDefault();

      let deltaY = event.deltaY;
      if (event.deltaMode === 1) {
        deltaY *= 32;
      } else if (event.deltaMode === 2) {
        deltaY *= window.innerHeight;
      }

      // If no animation is active, anchor from the exact current scroll position.
      if (rafId === null) {
        syncFromWindow();
      }

      // Cap extreme sudden spikes while keeping normal mouse/trackpad scroll fluid.
      const clampedDelta = clamp(deltaY * WHEEL_MULTIPLIER, -260, 260);
      targetY = clamp(targetY + clampedDelta, 0, getMaxScroll());
      startLoop();
    };

    const onScroll = () => {
      // Keep synced on native scrollbars, touch swipes, or programmatic jumps.
      if (rafId === null) {
        syncFromWindow();
      }
    };

    const onKeyDown = (event: KeyboardEvent) => {
      const active = document.activeElement;
      const isTyping =
        active instanceof HTMLInputElement ||
        active instanceof HTMLTextAreaElement ||
        (active instanceof HTMLElement && active.isContentEditable);
      if (isTyping) return;

      if (
        [
          "ArrowDown",
          "ArrowUp",
          "PageDown",
          "PageUp",
          "Home",
          "End",
          " ",
        ].includes(event.key)
      ) {
        stopLoop();
        syncFromWindow();
      }
    };

    const onPointerDown = () => {
      // Cancel wheel glide immediately when user grabs the scrollbar or touches.
      stopLoop();
      syncFromWindow();
    };

    const onResize = () => {
      targetY = clamp(targetY, 0, getMaxScroll());
      if (rafId === null) {
        syncFromWindow();
      }
    };

    const onAnchorClick = (event: MouseEvent) => {
      const target = event.target instanceof HTMLElement ? event.target : null;
      const anchor = target?.closest('a[href^="#"]') as HTMLAnchorElement | null;
      if (!anchor) return;

      const href = anchor.getAttribute("href");
      if (!href) return;

      if (href === "#") {
        event.preventDefault();
        if (rafId === null) syncFromWindow();
        targetY = 0;
        startLoop();
        return;
      }

      const section = document.querySelector(href) as HTMLElement | null;
      if (!section) return;

      event.preventDefault();
      const scrollMarginTop =
        parseFloat(window.getComputedStyle(section).scrollMarginTop) || 88;
      const destination = clamp(
        section.getBoundingClientRect().top + window.scrollY - scrollMarginTop,
        0,
        getMaxScroll()
      );

      if (rafId === null) syncFromWindow();
      targetY = destination;
      window.history.replaceState(null, "", href);
      startLoop();
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("keydown", onKeyDown, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });
    document.addEventListener("click", onAnchorClick);

    return () => {
      stopLoop();
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("click", onAnchorClick);
    };
  }, []);

  return (
    <motion.div
      aria-hidden="true"
      className="scroll-progress"
      style={{ scaleX, opacity }}
    />
  );
}
