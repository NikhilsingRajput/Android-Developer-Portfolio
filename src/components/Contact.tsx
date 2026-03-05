import { motion } from "motion/react";
import { Mail, Linkedin, Github, MessageSquare } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="section-padding">
      <div className="max-w-6xl mx-auto">
        <div className="glass p-12 md:p-20 rounded-[48px] relative overflow-hidden">
          {/* Decorative Background */}
          <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-brand-primary/10 rounded-full blur-[100px] -z-10 translate-x-1/2 -translate-y-1/2" />
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-8 tracking-tight">
                Let's Build <br />
                <span className="text-gradient">Something Great</span>
              </h2>
              <p className="text-xl text-zinc-400 mb-12 leading-relaxed">
                I'm always open to discussing new opportunities, technical challenges, or the future of Android development.
              </p>
              
              <div className="space-y-6">
                <a 
                  href="mailto:nikhilsingrajput2016@gmail.com"
                  className="flex items-center gap-4 text-lg font-medium hover:text-white transition-colors group"
                >
                  <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center group-hover:bg-brand-primary/20 transition-colors">
                    <Mail size={20} className="text-brand-primary" />
                  </div>
                  nikhilsingrajput2016@gmail.com
                </a>
                <a 
                  href="https://linkedin.com/in/nikhilsingrajput"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 text-lg font-medium hover:text-white transition-colors group"
                >
                  <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center group-hover:bg-brand-secondary/20 transition-colors">
                    <Linkedin size={20} className="text-brand-secondary" />
                  </div>
                  linkedin.com/in/nikhilsingrajput
                </a>
                <a 
                  href="https://github.com/NikhilsingRajput"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 text-lg font-medium hover:text-white transition-colors group"
                >
                  <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center group-hover:bg-zinc-700 transition-colors">
                    <Github size={20} />
                  </div>
                  github.com/NikhilsingRajput
                </a>
              </div>
            </div>
            
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="glass p-8 rounded-3xl"
            >
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-mono uppercase tracking-widest text-zinc-500">Name</label>
                    <input 
                      type="text" 
                      className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-brand-primary transition-colors"
                      placeholder="John Doe"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-mono uppercase tracking-widest text-zinc-500">Email</label>
                    <input 
                      type="email" 
                      className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-brand-primary transition-colors"
                      placeholder="john@example.com"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-mono uppercase tracking-widest text-zinc-500">Message</label>
                  <textarea 
                    rows={4}
                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-brand-primary transition-colors resize-none"
                    placeholder="Tell me about your project..."
                  />
                </div>
                <button 
                  type="submit"
                  className="w-full py-5 bg-brand-primary text-white font-bold rounded-2xl flex items-center justify-center gap-2 hover:bg-brand-primary/90 transition-colors"
                >
                  Send Message <MessageSquare size={20} />
                </button>
              </form>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
