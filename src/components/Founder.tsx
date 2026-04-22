import { motion } from 'motion/react';
import { Instagram, Linkedin, Github, Mail } from 'lucide-react';

const Founder = () => {
  return (
    <section id="founder" className="py-24 bg-brand-light">
      <div className="max-w-4xl mx-auto px-4 md:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative glass p-12 md:p-20 rounded-[3rem] overflow-hidden"
        >
          {/* Decorative bits */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-brand-red/5 blur-[100px] -z-10 animate-pulse"></div>
          
          <div className="flex flex-col md:flex-row items-center gap-12 text-left md:text-left">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative w-64 h-64 md:w-80 md:h-80 shrink-0"
            >
              <div className="absolute inset-0 bg-brand-red rounded-[2rem] rotate-6 -z-10 opacity-20 group-hover:rotate-12 transition-transform duration-500"></div>
              <div className="absolute inset-0 bg-brand-dark rounded-[2rem] rotate-3 -z-10 opacity-10 group-hover:rotate-6 transition-transform duration-500"></div>
              <img 
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1974&auto=format&fit=crop" 
                alt="Saket Kulthe" 
                className="w-full h-full object-cover rounded-[2rem] shadow-2xl grayscale hover:grayscale-0 transition-all duration-700"
                referrerPolicy="no-referrer"
              />
            </motion.div>

            <div className="flex-1">
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-sm font-bold text-brand-red uppercase tracking-[0.2em] mb-4"
              >
                The Visionary
              </motion.h2>
              <motion.h3
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="text-4xl md:text-5xl font-display font-bold mb-8 leading-tight text-brand-dark"
              >
                Passionate About <br />
                <span className="text-gradient font-bold underline decoration-brand-red/30 underline-offset-8">Problem Solving</span>
              </motion.h3>
              <p className="text-xl text-gray-600 mb-10 leading-relaxed">
                Saket Kulthe is an innovative entrepreneur committed to creating smart digital solutions for the real world. Under his leadership, Bug Busterz bridges the gap between vision and execution.
              </p>

              <div className="flex gap-6">
                <a 
                  href="https://www.instagram.com/sak_575?igsh=MXJnODJueXR2YmkwYw==" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-14 h-14 flex items-center justify-center rounded-2xl bg-gray-50 border border-gray-100 hover:bg-brand-red hover:text-white transition-all group shadow-sm"
                >
                  <Instagram size={24} className="group-hover:scale-110 transition-transform" />
                </a>
                <a 
                  href="https://www.linkedin.com/in/saket-ashok-kulthe-224853287/?lipi=urn%3Ali%3Apage%3Ad_flagship3_profile_view_base%3BdsMjg5tTQaGF%2FimAZ2IFoQ%3D%3D" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-14 h-14 flex items-center justify-center rounded-2xl bg-gray-50 border border-gray-100 hover:bg-brand-red hover:text-white transition-all group shadow-sm"
                >
                  <Linkedin size={24} className="group-hover:scale-110 transition-transform" />
                </a>
                <a href="mailto:saketkulthe3@gmail.com" className="w-14 h-14 flex items-center justify-center rounded-2xl bg-gray-50 border border-gray-100 hover:bg-brand-red hover:text-white transition-all group shadow-sm">
                  <Mail size={24} className="group-hover:scale-110 transition-transform" />
                </a>
              </div>

              <div className="mt-12 flex items-center gap-4">
                <div className="w-12 h-1 bg-brand-red rounded-full"></div>
                <div>
                  <p className="text-2xl font-display font-bold text-brand-dark leading-none">Saket Kulthe</p>
                  <p className="text-sm text-brand-red tracking-widest font-bold uppercase mt-1">Founder & CEO</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Founder;
