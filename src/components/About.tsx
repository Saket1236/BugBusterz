import { motion } from 'motion/react';
import { Target, Lightbulb, Users } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="py-24 bg-white border-y border-gray-100">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="order-2 lg:order-1"
          >
            <div className="relative">
              <div className="absolute -top-10 -left-10 w-40 h-40 bg-brand-red/10 blur-3xl -z-10"></div>
              <img
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=2070"
                alt="Our Team"
                className="rounded-3xl shadow-2xl skew-y-2 hover:skew-y-0 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute -bottom-6 -right-6 bg-white p-6 rounded-2xl w-48 shadow-xl hidden sm:block border-l-4 border-brand-red">
                <p className="text-3xl font-bold text-brand-red mb-1">100%</p>
                <p className="text-xs text-gray-500 font-bold uppercase tracking-widest">Commitment</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="order-1 lg:order-2"
          >
            <h2 className="text-sm font-bold text-brand-red uppercase tracking-[0.2em] mb-4">About Bug Busterz</h2>
            <h3 className="text-4xl md:text-5xl font-display font-bold mb-8 leading-tight text-brand-dark">
              Forward-Thinking IT <br />
              <span className="text-gray-400 font-medium">Driven by Solutions</span>
            </h3>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed font-medium">
              Bug Busterz is a forward-thinking IT company focused on solving practical real-world problems through technology. We specialize in software development, AI-powered systems, web solutions, mobile apps, automation, and digital transformation services.
            </p>
            <p className="text-lg text-gray-500 mb-10 leading-relaxed italic">
              Our team believes in innovation, reliability, and delivering impactful products that don't just look good, but function perfectly.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex items-start gap-4 p-5 bg-gray-50 rounded-2xl border border-gray-100">
                <Target className="text-brand-red flex-shrink-0" />
                <div>
                  <h4 className="font-bold mb-1 text-brand-dark">Our Mission</h4>
                  <p className="text-sm text-gray-500">Identify real-world challenges and build smart digital solutions that create impact.</p>
                </div>
              </div>
              <div className="flex items-start gap-4 p-5 bg-black rounded-2xl shadow-xl">
                <Lightbulb className="text-brand-red flex-shrink-0" />
                <div>
                  <h4 className="font-bold mb-1 text-white">Our Vision</h4>
                  <p className="text-sm text-white/60">Transforming businesses and lives through innovative technology and smart systems.</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
