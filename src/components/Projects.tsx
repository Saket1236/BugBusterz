import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { ExternalLink, ArrowUpRight } from 'lucide-react';
import { collection, query, orderBy, getDocs } from 'firebase/firestore';
import { db } from '../lib/firebase';

const Projects = () => {
  const [projectsList, setProjectsList] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const q = query(collection(db, 'projects'), orderBy('createdAt', 'desc'));
        const snapshot = await getDocs(q);
        setProjectsList(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
      } catch (error) {
        console.error('Error fetching projects:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchProjects();
  }, []);

  return (
    <section id="projects" className="py-24 relative overflow-hidden bg-white">
      <div className="absolute top-1/2 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-gray-100 to-transparent"></div>
      
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="max-w-xl">
            <h2 className="text-sm font-bold text-brand-red uppercase tracking-[0.2em] mb-4">Our Portfolio</h2>
            <h3 className="text-4xl md:text-5xl font-display font-bold leading-tight text-brand-dark">
              Featured <span className="text-gray-400">Digital Products</span>
            </h3>
          </div>
          <motion.a
            href="#"
            whileHover={{ x: 5 }}
            className="flex items-center gap-2 text-brand-red font-bold group"
          >
            Explore All
            <ExternalLink size={20} className="group-hover:rotate-12 transition-transform" />
          </motion.a>
        </div>

        {loading ? (
          <div className="flex justify-center py-20">
            <div className="w-12 h-12 border-4 border-brand-red/20 border-t-brand-red rounded-full animate-spin"></div>
          </div>
        ) : projectsList.length === 0 ? (
          <div className="text-center py-20 border-2 border-dashed border-gray-100 rounded-3xl">
            <p className="text-gray-400 text-lg font-medium italic">New case studies coming soon...</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {projectsList.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group cursor-pointer"
              >
                <div className="relative rounded-3xl overflow-hidden glass p-3 mb-6 transition-all duration-500 group-hover:bg-gray-50 group-hover:shadow-xl border-gray-100">
                  <div className="relative aspect-video rounded-2xl overflow-hidden">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-brand-dark/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <div className="bg-brand-red p-4 rounded-full text-white transform translate-y-10 group-hover:translate-y-0 transition-transform duration-500 shadow-xl">
                        <ArrowUpRight size={32} />
                      </div>
                    </div>
                    {project.logo && (
                      <div className="absolute top-4 left-4 w-12 h-12 bg-white rounded-xl shadow-lg flex items-center justify-center p-2">
                        <img src={project.logo} alt="Logo" className="w-full h-full object-contain" />
                      </div>
                    )}
                  </div>
                </div>
                <div className="px-2 text-center lg:text-left">
                  <p className="text-xs font-bold text-brand-red uppercase tracking-widest mb-2">{project.category}</p>
                  <h4 className="text-2xl font-bold mb-3 text-brand-dark group-hover:text-brand-red transition-colors">{project.title}</h4>
                  <p className="text-sm text-gray-400 leading-relaxed line-clamp-2">
                    {project.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default Projects;
