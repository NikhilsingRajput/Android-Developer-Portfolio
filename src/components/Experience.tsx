import { motion } from "motion/react";
import { Briefcase, Calendar, MapPin } from "lucide-react";

const EXPERIENCE_DATA = [
  {
    company: "Travelxp 4K | HD",
    role: "Android Developer",
    period: "08/2023 - Present",
    location: "Mumbai, Maharashtra, India",
    description: "Travelxp is an online travel planner providing an all-round approach to a traveler's needs, from flights, hotels and holiday tour packages.",
    achievements: [
      "Led end-to-end development of key booking modules for Flight, Hotel, and Holiday Packages using Jetpack Compose.",
      "Integrated complex REST APIs using Ktor and managed secure local storage using DataStore for enhanced app speed.",
      "Implemented Stripe and Juspay payment gateways with robust error handling and retry mechanisms.",
      "Added network connectivity checks and daily forced update logic to ensure 99.9% application reliability.",
      "Designed and optimized responsive interfaces for both Mobile and Android TV platforms."
    ]
  },
  {
    company: "The 10xAcademy",
    role: "Software Trainee",
    period: "05/2022 - 03/2023",
    location: "Remote",
    description: "Completed an industry-tested curriculum focusing on full-stack development and engineering fundamentals.",
    achievements: [
      "Developed front-end projects using ReactJS and react-router-dom.",
      "Utilized HTML, CSS, JavaScript, ExpressJS, and MongoDB to build interactive web applications.",
      "Focused on problem-solving and data structures to build a strong engineering foundation."
    ]
  }
];

export default function Experience() {
  return (
    <section id="experience" className="section-padding bg-black/50">
      <div className="max-w-6xl mx-auto">
        <div className="mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Professional Journey</h2>
          <p className="text-zinc-400 max-w-2xl">
            My career has been defined by building production-ready applications that solve real-world problems.
          </p>
        </div>

        <div className="space-y-12">
          {EXPERIENCE_DATA.map((exp, idx) => (
            <motion.div
              key={exp.company}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="relative pl-8 md:pl-12 border-l border-white/10"
            >
              {/* Timeline Dot */}
              <div className="absolute left-[-5px] top-0 w-[10px] h-[10px] rounded-full bg-brand-primary shadow-[0_0_10px_rgba(0,112,243,0.5)]" />
              
              <div className="glass p-8 rounded-3xl">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                  <div>
                    <h3 className="text-2xl font-bold text-white">{exp.role}</h3>
                    <div className="flex items-center gap-2 text-brand-primary font-medium mt-1">
                      <Briefcase size={16} /> {exp.company}
                    </div>
                  </div>
                  <div className="flex flex-col gap-2 text-sm text-zinc-400">
                    <div className="flex items-center gap-2">
                      <Calendar size={14} /> {exp.period}
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin size={14} /> {exp.location}
                    </div>
                  </div>
                </div>
                
                <p className="text-zinc-300 mb-6 leading-relaxed italic opacity-80">
                  {exp.description}
                </p>
                
                <ul className="space-y-4">
                  {exp.achievements.map((achievement, i) => (
                    <li key={i} className="flex gap-4 text-zinc-400 leading-relaxed">
                      <div className="mt-2 w-1.5 h-1.5 rounded-full bg-brand-primary shrink-0" />
                      {achievement}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
