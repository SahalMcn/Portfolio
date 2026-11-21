import Hero from "@/components/Hero";
import About from "@/components/About";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Education from "@/components/Education";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import RecruiterBar from "@/components/RecruiterBar";

export default function Home() {
  return (
    <main className="pb-0">
      <Hero />

      <About />

      <Experience />

      <Projects />

      <Skills />

      <Education />

      <Contact />

      <Footer />

      <RecruiterBar />
    </main>
  );
}
