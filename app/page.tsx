import Navbar      from "@/components/Navbar";
import Hero        from "@/components/Hero";
import About       from "@/components/About";
import Skills      from "@/components/Skills";
import Experience  from "@/components/Experience";
import Projects    from "@/components/Projects";
import Achievements from "@/components/Achievements";
import Education   from "@/components/Education";
import Contact     from "@/components/Contact";
import Footer      from "@/components/Footer";
import SceneBackdrop from "@/components/SceneBackdrop";
import ParticleCanvas from "@/components/ParticleCanvas";
import ScrollProgressBar from "@/components/ScrollProgressBar";
import TechMarquee from "@/components/TechMarquee";

export default function HomePage() {
  return (
    <>
      {/* Scroll progress line at very top */}
      <ScrollProgressBar />
      {/* Ambient scene blobs */}
      <SceneBackdrop />
      {/* Floating code-symbol particles */}
      <ParticleCanvas />
      <Navbar />
      <main className="relative z-10 overflow-hidden">
        <Hero />
        {/* Tech marquee divider after hero */}
        <TechMarquee />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Achievements />
        <Education />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
