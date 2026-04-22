import { motion } from 'motion/react';
import { ArrowRight, Play, Cpu, Code, Globe } from 'lucide-react';

const Hero = () => {
  return (
    <section id="hero" className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden bg-white">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-full -z-10 pointer-events-none">
        <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-brand-red/5 blur-[120px] rounded-full"></div>
        <div className="absolute bottom-[-10%] left-[-10%] w-[400px] h-[400px] bg-gray-100/50 blur-[100px] rounded-full"></div>
        <div className="absolute inset-0 opacity-[0.015] bg-[linear-gradient(to_right,#000_1px,transparent_1px),linear-gradient(to_bottom,#000_1px,transparent_1px)] bg-[size:40px_40px]"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="flex flex-col items-center text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass mb-6 text-xs font-bold tracking-wider uppercase text-brand-red border-brand-red/10"
          >
            <Cpu size={14} />
            <span>Innovating the Digital Future</span>
          </motion.div>

          <motion.h1
            id="hero-title"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-5xl md:text-7xl lg:text-8xl font-display font-bold leading-tight mb-6 text-brand-dark"
          >
            Welcome to <br />
            <span className="text-gradient">Bug Busterz</span>
          </motion.h1>

          <motion.p
            id="hero-subtitle"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="max-w-2xl text-lg md:text-xl text-gray-500 mb-10 leading-relaxed font-medium"
          >
            We engineer innovative IT solutions for real-world problems. Solving challenges and building smart digital solutions that create impact.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <a
              href="#contact"
              className="bg-brand-red hover:bg-brand-red/90 text-white px-8 py-4 rounded-xl font-bold flex items-center justify-center gap-2 group transition-all shadow-[0_0_20px_rgba(239,68,68,0.2)]"
            >
              Hire Us
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="#projects"
              className="glass hover:bg-gray-50 text-brand-dark px-8 py-4 rounded-xl font-bold flex items-center justify-center gap-2 transition-all border-gray-100"
            >
              Our Projects
              <Play size={18} fill="currentColor" />
            </a>
          </motion.div>
        </div>

        {/* Hero Visual */}
        <motion.div
          id="hero-image-wrapper"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="mt-20 relative rounded-3xl overflow-hidden glass p-2 max-w-5xl mx-auto shadow-2xl border-white bg-white/50"
        >
          <img
            id="hero-image"
            src="https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=2070"
            alt="Futuristic Technology"
            className="w-full rounded-2xl object-cover aspect-[21/9]"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-white/10 via-transparent to-transparent"></div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
