import { motion } from 'motion/react';
import { Bug, Instagram, Linkedin, Github, Mail, ArrowRight } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="pt-24 pb-12 relative overflow-hidden bg-white border-t border-gray-100">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[1px] bg-gradient-to-r from-transparent via-gray-100 to-transparent"></div>
      
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20 text-brand-dark">
          <div className="lg:col-span-1">
            <a href="#" className="flex items-center gap-2 text-2xl font-bold font-display mb-6">
              <div className="bg-brand-red p-1.5 rounded-full shadow-[0_0_10px_rgba(239,68,68,0.3)]">
                <Bug className="text-black" size={24} />
              </div>
              <span className="tracking-tight text-brand-dark">
                Bug <span className="text-brand-red">Busterz</span>
              </span>
            </a>
            <p className="text-gray-500 leading-relaxed mb-8">
              Solving real-world problems through innovative technology. We turn your vision into a digital reality.
            </p>
            <div className="flex gap-4">
              <a 
                href="https://www.instagram.com/sak_575?igsh=MXJnODJueXR2YmkwYw==" 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-2.5 bg-gray-50 rounded-xl hover:bg-brand-red hover:text-white transition-all group border border-gray-100 shadow-sm"
              >
                <Instagram size={20} className="group-hover:scale-110 transition-transform" />
              </a>
              <a 
                href="https://www.linkedin.com/in/saket-ashok-kulthe-224853287/?lipi=urn%3Ali%3Apage%3Ad_flagship3_profile_view_base%3BdsMjg5tTQaGF%2FimAZ2IFoQ%3D%3D" 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-2.5 bg-gray-50 rounded-xl hover:bg-brand-red hover:text-white transition-all group border border-gray-100 shadow-sm"
              >
                <Linkedin size={20} className="group-hover:scale-110 transition-transform" />
              </a>
              <a href="mailto:bugbusterz05@gmail.com" className="p-2.5 bg-gray-50 rounded-xl hover:bg-brand-red hover:text-white transition-all group border border-gray-100 shadow-sm">
                <Mail size={20} className="group-hover:scale-110 transition-transform" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-xl font-bold mb-8">Quick Links</h4>
            <ul className="flex flex-col gap-4 text-gray-500 font-semibold">
              <li><a href="#about" className="hover:text-brand-red transition-colors">About Us</a></li>
              <li><a href="#services" className="hover:text-brand-red transition-colors">Our Services</a></li>
              <li><a href="#projects" className="hover:text-brand-red transition-colors">Portfolio</a></li>
              <li><a href="#admin" className="hover:text-brand-red transition-colors">Admin Dashboard</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xl font-bold mb-8">Services</h4>
            <ul className="flex flex-col gap-4 text-gray-500 font-semibold">
              <li><a href="#" className="hover:text-brand-red transition-colors uppercase text-xs tracking-widest">Web Development</a></li>
              <li><a href="#" className="hover:text-brand-red transition-colors uppercase text-xs tracking-widest">App Development</a></li>
              <li><a href="#" className="hover:text-brand-red transition-colors uppercase text-xs tracking-widest">AI & Automation</a></li>
              <li><a href="#" className="hover:text-brand-red transition-colors uppercase text-xs tracking-widest">Digital Strategy</a></li>
              <li><a href="#" className="hover:text-brand-red transition-colors uppercase text-xs tracking-widest">IT Consulting</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xl font-bold mb-8">Newsletter</h4>
            <p className="text-gray-500 text-sm mb-6 leading-relaxed font-medium">
              Stay updated with the latest in tech and innovation. Subscribe to our digital insights.
            </p>
            <form className="relative" id="newsletter-form">
              <input 
                type="email" 
                placeholder="Your email"
                className="w-full bg-gray-50 border border-gray-100 rounded-xl py-3.5 pl-5 pr-14 focus:outline-none focus:ring-1 focus:ring-brand-red text-sm font-medium"
              />
              <button 
                type="submit"
                className="absolute right-2 top-1/2 -translate-y-1/2 bg-brand-red p-2 rounded-lg text-white hover:bg-brand-red/80 transition-all shadow-lg"
              >
                <ArrowRight size={18} />
              </button>
            </form>
          </div>
        </div>

        <div className="pt-8 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-gray-400 text-sm font-bold tracking-tight">
            Bug Busterz © {currentYear}. Solving real-world problems.
          </p>
          <div className="flex gap-8 text-gray-400 text-sm font-bold">
            <a href="#" className="hover:text-brand-red transition-colors">Privacy</a>
            <a href="#" className="hover:text-brand-red transition-colors">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
