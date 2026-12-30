"use client";

import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import ThemeToggle from "./ThemeToggle";

const navItems = [
  { href: "#about", id: "about", label: "About" },
  { href: "#tech-stack", id: "tech-stack", label: "Tech Stack" },
  { href: "#experience", id: "experience", label: "Experience" },
  { href: "#projects", id: "projects", label: "Projects" },
  { href: "#contributions", id: "contributions", label: "Contributions" },
  { href: "#education", id: "education", label: "Education" },
  { href: "#certificates", id: "certificates", label: "Certificates" },
  { href: "#contact", id: "contact", label: "Contact" },
];

type PillStyle = {
  left: number;
  width: number;
  visible: boolean;
};

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [isSolid, setIsSolid] = useState(false);
  const [activeId, setActiveId] = useState<string>("");
  const [pill, setPill] = useState<PillStyle>({
    left: 0,
    width: 0,
    visible: false,
  });

  const desktopNavRef = useRef<HTMLDivElement>(null);
  const linkRefs = useRef<Record<string, HTMLAnchorElement | null>>({});

  // Keep navbar always visible; solidify background after scrolling slightly.
  useEffect(() => {
    const onScroll = () => {
      setIsSolid(window.scrollY > 24);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Accurate scroll-position spy using viewport center-upper probe line (45%).
  useEffect(() => {
    let rafId: number | null = null;

    const updateActiveSection = () => {
      rafId = null;

      const nearBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 48;
      if (nearBottom) {
        const lastId = navItems[navItems.length - 1].id;
        setActiveId((prev) => (prev === lastId ? prev : lastId));
        return;
      }

      const probeY = window.innerHeight * 0.45;
      let current = "";

      for (const item of navItems) {
        const el = document.getElementById(item.id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= probeY) {
          current = item.id;
        }
      }

      setActiveId((prev) => (prev === current ? prev : current));
    };

    const scheduleUpdate = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(updateActiveSection);
      }
    };

    updateActiveSection();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate, { passive: true });

    return () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
    };
  }, []);

  // Measure active link via offsetLeft/offsetWidth (immune to parent translateY transforms).
  useEffect(() => {
    const updatePill = () => {
      if (!activeId) {
        setPill((prev) => (prev.visible ? { ...prev, visible: false } : prev));
        return;
      }

      const link = linkRefs.current[activeId];
      if (!link) return;

      setPill({
        left: link.offsetLeft,
        width: link.offsetWidth,
        visible: true,
      });
    };

    updatePill();
    window.addEventListener("resize", updatePill, { passive: true });
    return () => window.removeEventListener("resize", updatePill);
  }, [activeId]);

  return (
    <>
      <nav
        className={`fixed top-0 z-50 w-full transition-[background-color,border-color] duration-300 ease-out ${
          isSolid
            ? "border-b border-[var(--line)] bg-[var(--background)]/90 backdrop-blur-md"
            : "border-b border-transparent bg-transparent"
        }`}
      >
        <div className="mx-auto flex h-[72px] max-w-6xl items-center justify-between px-6">
          {/* LEFT SIDE */}
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="lg:hidden"
              aria-label="Open navigation menu"
            >
              <Menu size={24} />
            </button>

            <a
              href="#"
              onClick={() => setActiveId("")}
              className="text-lg font-bold tracking-tight transition hover:text-[var(--accent)]"
            >
              Om<span className="text-[var(--highlight)]">.</span>
            </a>
          </div>

          {/* RIGHT SIDE */}
          <div className="flex items-center gap-5">
            {/* Desktop navigation with transform-immune sliding pill */}
            <div
              ref={desktopNavRef}
              className="relative hidden items-center gap-1 lg:flex"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-0 left-0 top-0 rounded-full border border-[var(--border)] bg-[var(--accent-soft)] transition-[transform,width,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
                style={{
                  transform: `translateX(${pill.left}px)`,
                  width: `${pill.width}px`,
                  opacity: pill.visible ? 1 : 0,
                }}
              />

              {navItems.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <a
                    key={item.id}
                    ref={(el) => {
                      linkRefs.current[item.id] = el;
                    }}
                    href={item.href}
                    onClick={() => setActiveId(item.id)}
                    className={`relative z-10 rounded-full px-3 py-1.5 text-sm transition-colors duration-200 ${
                      isActive
                        ? "text-[var(--foreground)]"
                        : "text-[var(--muted)] hover:text-[var(--foreground)]"
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
            </div>

            {/* Theme toggle + Resume */}
            <div className="flex items-center gap-3">
              <ThemeToggle />
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-[var(--highlight)] px-4 py-1.5 text-sm font-semibold text-[#17151a] transition hover:brightness-95"
              >
                Resume
              </a>
            </div>
          </div>
        </div>
      </nav>

      {/* OVERLAY */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={() => setOpen(false)}
            className="fixed inset-0 z-40 bg-black/55 backdrop-blur-sm"
          />
        )}
      </AnimatePresence>

      {/* MOBILE SIDEBAR */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="fixed left-0 top-0 z-50 flex h-screen w-[76%] max-w-xs flex-col border-r border-[var(--line)] bg-[var(--surface)] p-8"
          >
            <div className="flex items-center justify-between">
              <span className="text-lg font-bold tracking-tight">
                Om<span className="text-[var(--highlight)]">.</span>
              </span>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close navigation menu"
              >
                <X size={24} />
              </button>
            </div>

            <div className="mt-12 flex flex-col gap-6 text-lg text-[var(--muted)]">
              {navItems.map((item) => (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={() => {
                    setActiveId(item.id);
                    setOpen(false);
                  }}
                  className={`transition hover:text-[var(--accent)] ${
                    activeId === item.id ? "text-[var(--accent)]" : ""
                  }`}
                >
                  {item.label}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
