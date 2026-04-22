import { motion } from 'motion/react';
import { 
  Code2, 
  Globe2, 
  Smartphone, 
  BrainCircuit, 
  Zap, 
  Cloud,
  Layout,
  Cpu,
  Globe
} from 'lucide-react';

const services = [
  {
    icon: Code2,
    title: 'Custom Software',
    description: 'Tailored software solutions designed to solve your unique business challenges and optimize workflows.',
    color: 'bg-brand-red/10',
    iconColor: 'text-brand-red'
  },
  {
    icon: Layout,
    title: 'Web development',
    description: 'High-performance, scalable web applications built with modern frameworks and best practices.',
    color: 'bg-gray-100',
    iconColor: 'text-brand-dark'
  },
  {
    icon: Smartphone,
    title: 'Mobile Apps',
    description: 'Native and cross-platform mobile experiences that engage users and deliver value on the go.',
    color: 'bg-brand-red/10',
    iconColor: 'text-brand-red'
  },
  {
    icon: BrainCircuit,
    title: 'AI Solutions',
    description: 'Leveraging artificial intelligence and machine learning to automate complex tasks and gain insights.',
    color: 'bg-gray-100',
    iconColor: 'text-brand-dark'
  },
  {
    icon: Zap,
    title: 'Automation Tools',
    description: 'Speed up your operations with custom automation scripts and production-ready tools.',
    color: 'bg-brand-red/10',
    iconColor: 'text-brand-red'
  },
  {
    icon: Cloud,
    title: 'Cloud Solutions',
    description: 'Secure and scalable cloud architecture to ensure your business remains agile and always online.',
    color: 'bg-gray-100',
    iconColor: 'text-brand-dark'
  }
];

const Services = () => {
  return (
    <section id="services" className="py-24 relative overflow-hidden bg-gray-50/50">
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-brand-red/5 blur-[120px] rounded-full pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="text-center mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm font-bold text-brand-red uppercase tracking-[0.2em] mb-4"
          >
            What We Do
          </motion.h2>
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-6xl font-display font-bold text-brand-dark"
          >
            Services Engineered <br /> 
            <span className="text-gray-400">For Your Success</span>
          </motion.h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group bg-white p-10 rounded-[2.5rem] shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 border border-gray-100"
            >
              <div className={`w-16 h-16 rounded-2xl ${service.color} flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-500`}>
                <service.icon className={service.iconColor} size={28} />
              </div>
              <h4 className="text-2xl font-bold mb-4 text-brand-dark group-hover:text-brand-red transition-colors">{service.title}</h4>
              <p className="text-gray-500 leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
