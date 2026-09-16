import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import TechStack from "@/components/TechStack";
import Projects from "@/components/Projects";
import Contributions from "@/components/Contributions";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Education from "@/components/education";
import Certificates from "@/components/Certificates";
import Experience from "@/components/Experience";
import AriaBot from "@/components/AriaBot";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <About />
      <TechStack />
      <Experience />
      <Projects />
      <Contributions />
      <Education />
      <Certificates />
      <Contact />
      <Footer />
      <AriaBot />
    </main>
  );
}
