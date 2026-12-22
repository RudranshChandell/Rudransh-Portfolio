import AmbientCanvas from "../components/AmbientCanvas";
import Education from "../components/Education";
import Experience from "../components/Experience";
import Footer from "../components/Footer";
import Hero from "../components/Hero";
import Navbar from "../components/Navbar";
import Projects from "../components/Projects";
import Skills from "../components/Skills";

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-x-clip">
      <AmbientCanvas />
      <Navbar />
      <div className="relative z-10">
        <Hero />
        <Skills />
        <Projects />
        <Experience />
        <Education />
        <Footer />
      </div>
    </main>
  );
}
