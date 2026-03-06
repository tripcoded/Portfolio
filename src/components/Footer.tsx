export default function Footer() {
  return (
    <footer className="py-10 px-6 md:px-20 bg-[var(--surface)] border-t border-[var(--border)] text-[var(--muted)]">
      <p className="text-center">
        © {new Date().getFullYear()} Om Abhishek Tripathi. All rights reserved.
      </p>
    </footer>
  );
}
