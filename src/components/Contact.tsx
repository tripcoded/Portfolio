import Reveal from "@/components/Reveal";
export default function Contact() {
  return (
    <Reveal>
    <section id="contact" className="py-24 px-6 md:px-20 bg-[#0f172a] text-white">
      <h2 className="text-3xl md:text-4xl font-bold mb-8">Contact</h2>

      <p className="text-gray-400 max-w-xl mb-6">
        Feel free to reach out if you want to collaborate, discuss projects,
        or just say hello.
      </p>

      <a
        href="mailto:omabhishektripathi@gmail.com"
        className="inline-block px-6 py-3 bg-cyan-500 text-black font-semibold rounded-lg hover:bg-cyan-400 transition"
      >
        Email Me
      </a>
    </section>
    </Reveal>
  );
}