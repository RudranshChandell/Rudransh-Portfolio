import ParallaxBackground from "../components/ParallaxBackground";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Skills from "../components/Skills";
import Experience from "../components/Experience";
import Projects from "../components/Projects";
import Education from "../components/Education";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen relative overflow-hidden bg-slate-50">
      <ParallaxBackground />
      <Navbar />
      <div className="relative z-10">
        <Hero />
        <Skills />
        <Experience />
        <Projects />
        <Education />
        <Footer />
      </div>
    </main>
  );
}
