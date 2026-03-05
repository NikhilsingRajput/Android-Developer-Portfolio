import Navbar from "@/src/components/Navbar";
import Hero from "@/src/components/Hero";
import About from "@/src/components/About";
import Skills from "@/src/components/Skills";
import Experience from "@/src/components/Experience";
import Projects from "@/src/components/Projects";
import TechnicalHighlights from "@/src/components/TechnicalHighlights";
import Contact from "@/src/components/Contact";
import { motion, useScroll, useSpring } from "motion/react";

export default function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div className="relative min-h-screen bg-[#0a0a0a] selection:bg-brand-primary/30 selection:text-white overflow-x-hidden">
      {/* Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-brand-primary z-[100] origin-left"
        style={{ scaleX }}
      />

      <Navbar />
      
      <main>
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <TechnicalHighlights />
        <Contact />
      </main>

      <footer className="py-12 px-6 border-t border-white/5 bg-black/50">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex flex-col items-center md:items-start gap-2">
            <div className="text-xl font-bold text-white tracking-tighter">
              NIKHIL<span className="text-brand-primary">RAJPUT</span>
            </div>
            <p className="text-sm text-zinc-500 font-mono uppercase tracking-widest">
              Android Engineer & Architect
            </p>
          </div>
          
          <div className="flex items-center gap-8 text-sm font-medium text-zinc-400">
            <a href="#about" className="hover:text-white transition-colors">About</a>
            <a href="#experience" className="hover:text-white transition-colors">Experience</a>
            <a href="#projects" className="hover:text-white transition-colors">Projects</a>
            <a href="#contact" className="hover:text-white transition-colors">Contact</a>
          </div>
          
          <div className="text-xs text-zinc-600 font-mono">
            © {new Date().getFullYear()} Nikhil Rajput. Built with React & Framer Motion.
          </div>
        </div>
      </footer>
    </div>
  );
}

