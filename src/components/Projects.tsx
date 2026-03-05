import { motion } from "motion/react";
import { ExternalLink, Github, Smartphone, Tv, Utensils, Sparkles } from "lucide-react";

const PROJECTS_DATA = [
  {
    title: "Travelxp Android Mobile App",
    icon: <Smartphone className="text-brand-primary" />,
    description: "Architected and developed a comprehensive booking engine for flights and hotels, handling millions of real-time data points with high reliability.",
    tech: ["Kotlin", "Jetpack Compose", "Ktor", "DataStore", "Stripe", "Juspay"],
    challenges: "Orchestrating complex state transitions across multi-step booking flows while integrating diverse third-party payment gateways.",
    solutions: "Implemented a robust, reactive state management system and a unified payment abstraction layer to ensure consistent gateway behavior."
  },
  {
    title: "FoodXP Application",
    icon: <Utensils className="text-emerald-500" />,
    description: "A production-grade food delivery platform built with a focus on extreme UI performance and a scalable, clean architecture.",
    tech: ["Jetpack Compose", "MVVM", "Clean Architecture", "Material 3", "Coroutines"],
    challenges: "Maintaining 60fps UI performance during complex list animations and real-time order tracking on diverse hardware.",
    solutions: "Optimized Jetpack Compose recompositions and implemented a sophisticated caching strategy for seamless offline-to-online transitions."
  },
  {
    title: "Quest App (AI Powered)",
    icon: <Sparkles className="text-brand-secondary" />,
    description: "An intelligent task assistant built using AI agents (Gemini & OpenAI) to demonstrate the future of AI-driven developer productivity.",
    tech: ["Kotlin", "Gemini API", "OpenAI SDK", "AI-Assisted Dev", "Rapid Prototyping"],
    challenges: "Integrating multiple LLM endpoints into a mobile-first workflow without compromising on latency or user privacy.",
    solutions: "Leveraged AI agents as productivity multipliers during development to rapidly iterate on features and build context-aware intelligent assistants."
  },
  {
    title: "Travelxp Android TV App",
    icon: <Tv className="text-brand-accent" />,
    description: "Engineered a cinematic TV experience with optimized large-screen layouts and specialized remote-control navigation logic.",
    tech: ["Kotlin", "Android TV SDK", "ExoPlayer", "DPAD Navigation", "Adaptive UI"],
    challenges: "Ensuring intuitive navigation using standard TV remotes and optimizing high-bitrate video playback for large displays.",
    solutions: "Developed custom DPAD focus handling and integrated ExoPlayer with autoplay previews for an immersive, lean-back experience."
  }
];

export default function Projects() {
  return (
    <section id="projects" className="section-padding">
      <div className="max-w-6xl mx-auto">
        <div className="mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Featured Projects</h2>
          <p className="text-zinc-400 max-w-2xl">
            A selection of production-level projects that demonstrate my ability to build complex, high-performance Android applications.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {PROJECTS_DATA.map((project, idx) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="glass rounded-3xl overflow-hidden group"
            >
              <div className="p-8">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center shrink-0">
                    {project.icon}
                  </div>
                  <h3 className="text-2xl font-bold text-white">{project.title}</h3>
                </div>
                
                <p className="text-zinc-400 mb-6 leading-relaxed">
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-2 mb-8">
                  {project.tech.map((t) => (
                    <span key={t} className="px-3 py-1 text-xs font-mono bg-white/5 text-zinc-300 rounded-full border border-white/5">
                      {t}
                    </span>
                  ))}
                </div>
                
                <div className="space-y-4 mb-8">
                  <div>
                    <h4 className="text-xs font-mono uppercase tracking-widest text-brand-primary mb-1">Technical Challenge</h4>
                    <p className="text-sm text-zinc-500 leading-relaxed">{project.challenges}</p>
                  </div>
                  <div>
                    <h4 className="text-xs font-mono uppercase tracking-widest text-emerald-500 mb-1">Solution</h4>
                    <p className="text-sm text-zinc-500 leading-relaxed">{project.solutions}</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-4">
                  <a href="#" className="flex items-center gap-2 text-sm font-medium hover:text-white transition-colors">
                    <Github size={16} /> GitHub
                  </a>
                  <a href="#" className="flex items-center gap-2 text-sm font-medium hover:text-white transition-colors">
                    <ExternalLink size={16} /> Demo
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
