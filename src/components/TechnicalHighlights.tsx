import { motion } from "motion/react";
import { Zap, Shield, Maximize, Layers } from "lucide-react";

const HIGHLIGHTS = [
  {
    title: "API Optimization",
    icon: <Zap className="text-yellow-500" />,
    description: "Implemented Ktor with custom interceptors for logging, authentication, and error handling, reducing network overhead by 20%."
  },
  {
    title: "Architecture Decisions",
    icon: <Layers className="text-brand-primary" />,
    description: "Adopted Clean Architecture with MVI/MVVM patterns to ensure a unidirectional data flow and high testability of business logic."
  },
  {
    title: "Performance Tuning",
    icon: <Maximize className="text-brand-secondary" />,
    description: "Optimized Jetpack Compose recompositions and utilized Baseline Profiles to improve app startup time and UI smoothness."
  },
  {
    title: "Scalable Practices",
    icon: <Shield className="text-brand-accent" />,
    description: "Leveraged Hilt for Dependency Injection and DataStore for secure, reactive local storage, ensuring the app scales with complexity."
  }
];

export default function TechnicalHighlights() {
  return (
    <section className="section-padding bg-black/50">
      <div className="max-w-6xl mx-auto">
        <div className="mb-16 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Engineering Excellence</h2>
          <p className="text-zinc-400 max-w-2xl mx-auto">
            Beyond building features, I focus on the underlying architecture and performance that makes apps truly world-class.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {HIGHLIGHTS.map((h, idx) => (
            <motion.div
              key={h.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="glass p-8 rounded-3xl flex gap-6 items-start"
            >
              <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center shrink-0">
                {h.icon}
              </div>
              <div>
                <h3 className="text-xl font-bold mb-2">{h.title}</h3>
                <p className="text-zinc-400 leading-relaxed">{h.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
