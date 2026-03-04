export default function Footer() {
  return (
    <footer className="py-10 px-6 md:px-20 bg-[#0f172a] border-t border-gray-800 text-gray-400">
      <p className="text-center">
        © {new Date().getFullYear()} Om Abhishek Tripathi. All rights reserved.
      </p>
    </footer>
  );
}