import { motion } from "motion/react";
import { Code2, Layout, Database, Terminal, Cpu, Globe } from "lucide-react";

const SKILL_CATEGORIES = [
  {
    title: "Languages",
    icon: <Code2 className="text-brand-primary" />,
    skills: ["Kotlin", "Java", "JavaScript", "TypeScript"],
  },
  {
    title: "Android Core",
    icon: <Layout className="text-brand-secondary" />,
    skills: ["Jetpack Compose", "Material 3", "Android SDK", "Android Lifecycle", "View System"],
  },
  {
    title: "Architecture",
    icon: <Cpu className="text-brand-accent" />,
    skills: ["MVVM", "Clean Architecture", "Repository Pattern", "Single Activity Architecture"],
  },
  {
    title: "Networking & Data",
    icon: <Database className="text-emerald-500" />,
    skills: ["Ktor Client", "REST APIs", "DataStore", "Room DB", "Firebase"],
  },
  {
    title: "Tools & DevOps",
    icon: <Terminal className="text-orange-500" />,
    skills: ["Android Studio", "Git & GitHub", "PlayStore Deployment", "CI/CD", "Debugging"],
  },
  {
    title: "Specialized SDKs",
    icon: <Globe className="text-sky-500" />,
    skills: ["ExoPlayer", "Stripe", "Juspay", "Google Analytics", "Android TV SDK"],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="section-padding">
      <div className="max-w-6xl mx-auto">
        <div className="mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Technical Arsenal</h2>
          <p className="text-zinc-400 max-w-2xl">
            A comprehensive stack focused on building modern, performant, and maintainable Android applications.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SKILL_CATEGORIES.map((category, idx) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="glass p-8 rounded-3xl hover:bg-white/10 transition-colors group"
            >
              <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                {category.icon}
              </div>
              <h3 className="text-xl font-bold mb-4">{category.title}</h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1 text-xs font-medium bg-white/5 text-zinc-300 rounded-full border border-white/5"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
