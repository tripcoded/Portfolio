export default function Footer() {
  return (
    <footer className="relative border-t border-[var(--line)] bg-[var(--surface)] px-6 py-12 text-[var(--muted)] md:px-20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[var(--accent)]/35 to-transparent"
      />
      <p className="mx-auto max-w-6xl text-center text-sm text-[var(--soft)]">
        © {new Date().getFullYear()} Om Abhishek Tripathi. All rights reserved.
      </p>
    </footer>
  );
}
