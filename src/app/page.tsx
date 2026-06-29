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

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <About />
      <Education />
      <TechStack />
      <Projects />
      <Contributions />
      <Certificates />
      <Contact />
      <Footer />
    </main>
  );
}