export default function Footer() {
  return (
    <footer className="border-t border-[var(--border)] bg-[var(--surface)] px-6 py-10 text-[var(--muted)] md:px-20">
      <p className="mx-auto max-w-6xl text-center text-sm text-[var(--soft)]">
        © {new Date().getFullYear()} Om Abhishek Tripathi. All rights reserved.
      </p>
    </footer>
  );
}
