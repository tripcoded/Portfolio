export default function Hero() {
  return (
    <section className="min-h-screen flex flex-col justify-center px-6 md:px-20 bg-[#0f172a] text-white">
      
      <h1 className="text-4xl md:text-6xl font-bold leading-tight max-w-3xl">
        Hi, I'm <span className="text-cyan-400">Om Abhishek Tripathi</span>
      </h1>

      <p className="mt-6 text-lg md:text-xl text-gray-400 max-w-2xl">
        Web Developer building modern applications and currently exploring
        Machine Learning to create intelligent systems.
      </p>

      <div className="mt-8 flex gap-4">
        <a
          href="#projects"
          className="px-6 py-3 bg-cyan-500 text-black rounded-lg font-semibold hover:bg-cyan-400 transition"
        >
          View Projects
        </a>

        <a
          href="https://github.com/tripcoded"
          target="_blank"
          className="px-6 py-3 border border-cyan-400 rounded-lg hover:bg-cyan-400 hover:text-black transition"
        >
          GitHub
        </a>
      </div>

    </section>
  );
}