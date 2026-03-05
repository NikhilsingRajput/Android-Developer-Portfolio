import { motion } from "motion/react";
import { Smartphone, Tv, Tablet } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="section-padding bg-black/50">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-8">
            Engineering for <span className="text-brand-primary">Scale</span> and <span className="text-brand-primary">Reliability</span>
          </h2>
          <div className="space-y-6 text-lg text-zinc-400 leading-relaxed">
            <p>
              With over 2 years of experience in product-focused environments, I specialize in building robust Android applications that prioritize performance and user experience.
            </p>
            <p>
              My journey at <span className="text-zinc-200">Travelxp</span> has been about solving complex engineering problems—from implementing multi-gateway payment systems to optimizing video playback for Android TV. I believe in the power of <span className="text-zinc-200">Clean Architecture</span> and <span className="text-zinc-200">Single-Activity</span> patterns to create maintainable codebases.
            </p>
            <p>
              I'm passionate about the Android ecosystem, constantly exploring the latest in <span className="text-zinc-200">Jetpack Compose</span>, <span className="text-zinc-200">Kotlin Coroutines</span>, and <span className="text-zinc-200">Ktor</span> to deliver cutting-edge mobile solutions.
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative"
        >
          <div className="aspect-square rounded-3xl overflow-hidden glass p-2">
            <div className="w-full h-full rounded-2xl bg-gradient-to-br from-zinc-900 to-black p-6 flex flex-col justify-between relative overflow-hidden">
              <div className="grid grid-cols-2 gap-4 h-full">
                <div className="glass rounded-2xl p-4 flex flex-col items-center justify-center gap-2 group hover:bg-white/10 transition-colors">
                  <img 
                    src="https://picsum.photos/seed/mobile-app/400/400" 
                    alt="Mobile" 
                    className="absolute inset-0 w-full h-full object-cover opacity-20 group-hover:opacity-40 transition-opacity"
                    referrerPolicy="no-referrer"
                  />
                  <Smartphone className="text-brand-primary relative z-10" size={32} />
                  <span className="text-[10px] font-mono uppercase tracking-widest text-zinc-400 relative z-10">Mobile</span>
                </div>
                <div className="glass rounded-2xl p-4 flex flex-col items-center justify-center gap-2 group hover:bg-white/10 transition-colors">
                  <img 
                    src="https://picsum.photos/seed/tv-app/400/400" 
                    alt="TV" 
                    className="absolute inset-0 w-full h-full object-cover opacity-20 group-hover:opacity-40 transition-opacity"
                    referrerPolicy="no-referrer"
                  />
                  <Tv className="text-brand-secondary relative z-10" size={32} />
                  <span className="text-[10px] font-mono uppercase tracking-widest text-zinc-400 relative z-10">TV</span>
                </div>
                <div className="glass rounded-2xl p-4 col-span-2 flex flex-col items-center justify-center gap-2 group hover:bg-white/10 transition-colors relative overflow-hidden">
                  <img 
                    src="https://picsum.photos/seed/tablet-app/800/400" 
                    alt="Tablet" 
                    className="absolute inset-0 w-full h-full object-cover opacity-20 group-hover:opacity-40 transition-opacity"
                    referrerPolicy="no-referrer"
                  />
                  <Tablet className="text-brand-accent relative z-10" size={32} />
                  <span className="text-[10px] font-mono uppercase tracking-widest text-zinc-400 relative z-10">Tablet / Foldable</span>
                </div>
              </div>
              
              <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-black/60 via-transparent to-transparent" />
            </div>
          </div>
          {/* Decorative elements */}
          <div className="absolute -top-4 -right-4 w-24 h-24 bg-brand-primary/20 rounded-full blur-2xl" />
          <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-brand-secondary/20 rounded-full blur-3xl" />
        </motion.div>
      </div>
    </section>
  );
}
