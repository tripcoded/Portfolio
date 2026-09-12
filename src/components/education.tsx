"use client";

import Reveal from "@/components/Reveal";

export default function Education() {
  const education = [
    {
      year: "2024 – 2028",
      title: "B.Tech in Information Technology",
      place: "IET Gorakhpur (DDU University)",
    },
    {
      year: "2022 – 2023",
      title: "Class 12 – Science",
      place: "Senior Secondary Education",
    },
    {
      year: "2020 – 2021",
      title: "Class 10",
      place: "Secondary Education",
    },
  ];

  return (
    <Reveal>
      <section
        id="education"
        className="py-24 px-6 md:px-20 bg-[var(--surface)] text-[var(--foreground)]"
      >
        <h2 className="text-3xl md:text-4xl font-bold mb-16 text-center">
          Education
        </h2>

        <div className="relative max-w-4xl mx-auto">

          {/* vertical line */}
          <div className="absolute left-4 top-0 h-full w-[2px] bg-[var(--border)] md:left-1/2 md:-translate-x-1/2"></div>

          {education.map((item, index) => (
            <div
              key={index}
              className={`relative mb-16 flex pl-12 md:pl-0 ${
                index % 2 === 0 ? "md:justify-start" : "md:justify-end"
              }`}
            >

              {/* card */}
              <div className="w-full md:w-[45%] border border-[var(--border)] rounded-xl p-6 hover:border-cyan-400 transition">

                <p className="text-sm text-cyan-400 mb-2">
                  {item.year}
                </p>

                <h3 className="text-xl font-semibold">
                  {item.title}
                </h3>

                <p className="text-[var(--muted)] mt-1">
                  {item.place}
                </p>

              </div>

              {/* timeline dot */}
              <span className="absolute left-4 top-7 h-4 w-4 -translate-x-1/2 rounded-full border-4 border-[var(--surface)] bg-cyan-400 md:left-1/2"></span>

            </div>
          ))}

        </div>
      </section>
    </Reveal>
  );
}
