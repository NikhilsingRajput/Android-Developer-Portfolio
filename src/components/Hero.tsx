import { motion } from "motion/react";
import { ArrowRight, Download } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center section-padding overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-brand-primary/10 rounded-full blur-[120px] -z-10" />
      
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center max-w-4xl"
      >
        <motion.span
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="inline-block px-4 py-1.5 mb-6 text-xs font-mono font-medium tracking-widest uppercase border border-white/10 rounded-full bg-white/5 text-zinc-400"
        >
          Android Engineer (Mobile & TV)
        </motion.span>
        
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-8 tracking-tight leading-[0.9]">
          <span className="text-gradient">Crafting Seamless</span>
          <br />
          Android Experiences
        </h1>
        
        <p className="text-lg md:text-xl text-zinc-400 mb-10 max-w-2xl mx-auto leading-relaxed">
          I build high-performance, scalable Android applications for millions of users. 
          Specializing in <span className="text-zinc-200">Jetpack Compose</span>, <span className="text-zinc-200">Clean Architecture</span>, and <span className="text-zinc-200">Android TV</span> optimization.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <motion.a
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            href="#projects"
            className="px-8 py-4 bg-white text-black font-semibold rounded-full flex items-center gap-2 hover:bg-zinc-200 transition-colors w-full sm:w-auto justify-center"
          >
            View Projects <ArrowRight size={18} />
          </motion.a>
          
          <motion.a
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            href="#contact"
            className="px-8 py-4 glass text-white font-semibold rounded-full flex items-center gap-2 hover:bg-white/10 transition-colors w-full sm:w-auto justify-center"
          >
            Contact Me
          </motion.a>
          
          <motion.a
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            href="#"
            className="px-8 py-4 text-zinc-400 font-medium flex items-center gap-2 hover:text-white transition-colors w-full sm:w-auto justify-center"
          >
            <Download size={18} /> Resume
          </motion.a>
        </div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <div className="w-px h-12 bg-gradient-to-b from-white/20 to-transparent" />
        <span className="text-[10px] font-mono uppercase tracking-widest opacity-50">Scroll</span>
      </motion.div>
    </section>
  );
}
