import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { auth, db } from '../lib/firebase';
import { onAuthStateChanged, signOut, GoogleAuthProvider, signInWithPopup } from 'firebase/auth';
import { collection, addDoc, getDocs, deleteDoc, doc, serverTimestamp, query, orderBy } from 'firebase/firestore';
import { LogOut, Plus, Trash2, Folder, Image as ImageIcon, Type, AlignLeft, ShieldCheck } from 'lucide-react';

const googleProvider = new GoogleAuthProvider();
const ADMIN_EMAIL = 'saketkulthe3@gmail.com';

const AdminPortal = () => {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [projects, setProjects] = useState<any[]>([]);
  const [isAdding, setIsAdding] = useState(false);
  
  const [newProject, setNewProject] = useState({
    title: '',
    description: '',
    category: '',
    image: '',
    logo: '',
    screenshots: '' // will be split by comma
  });

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (u) => {
      if (u && u.email !== ADMIN_EMAIL) {
        signOut(auth);
        alert('Unauthorized access. Only the admin account can access this dashboard.');
        setUser(null);
      } else {
        setUser(u);
        if (u) fetchProjects();
      }
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const fetchProjects = async () => {
    const q = query(collection(db, 'projects'), orderBy('createdAt', 'desc'));
    const snapshot = await getDocs(q);
    setProjects(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
  };

  const handleGoogleLogin = async () => {
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (error: any) {
      console.error('Google login error:', error.code, error.message);
      alert(`Google Login failed: ${error.message}`);
    }
  };

  const handleLogout = () => signOut(auth);

  const handleAddProject = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await addDoc(collection(db, 'projects'), {
        ...newProject,
        screenshots: newProject.screenshots.split(',').map(s => s.trim()).filter(s => s !== ''),
        createdAt: serverTimestamp()
      });
      setIsAdding(false);
      setNewProject({ title: '', description: '', category: '', image: '', logo: '', screenshots: '' });
      fetchProjects();
    } catch (error) {
      alert('Failed to add project.');
    }
  };

  const handleDeleteProject = async (id: string) => {
    if (window.confirm('Delete this project?')) {
      await deleteDoc(doc(db, 'projects', id));
      fetchProjects();
    }
  };

  if (loading) return <div className="min-h-screen flex items-center justify-center">Loading...</div>;

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white p-10 rounded-[2rem] shadow-2xl w-full max-w-md border border-gray-100"
        >
          <div className="text-center mb-8">
            <div className="bg-brand-red w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 text-white shadow-lg">
              <ShieldCheck size={32} />
            </div>
            <h2 className="text-3xl font-display font-bold text-brand-dark">Admin Access</h2>
            <p className="text-gray-500 mt-2">Sign in to manage Bug Busterz</p>
          </div>

          <button 
            onClick={handleGoogleLogin}
            className="w-full flex items-center justify-center gap-3 bg-brand-red text-white font-bold py-5 rounded-2xl hover:bg-brand-red/90 transition-all shadow-xl shadow-brand-red/20 font-display group"
          >
            <div className="bg-white p-1 rounded-lg">
              <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" alt="Google" className="w-5 h-5" />
            </div>
            Sign in with Google
          </button>
          
          <div className="mt-8 pt-8 border-t border-gray-50 text-center">
            <a href="#" className="text-sm font-bold text-gray-400 hover:text-brand-red transition-all">
              ← Return to Website
            </a>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="flex justify-between items-center mb-12">
          <div>
            <h2 className="text-4xl font-display font-bold text-brand-dark">Portfolio Manager</h2>
            <p className="text-gray-500">Manage your digital projects and portfolio</p>
          </div>
          <button 
            onClick={handleLogout}
            className="flex items-center gap-2 bg-white text-gray-600 px-6 py-3 rounded-xl font-bold shadow-sm hover:text-brand-red transition-all border border-gray-100"
          >
            <LogOut size={20} />
            Logout
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Add Form */}
          <div className="lg:col-span-1">
            <div className="bg-white p-8 rounded-[2rem] shadow-xl border border-gray-100 sticky top-32">
              <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                <Plus size={20} className="text-brand-red" />
                Add New Project
              </h3>
              <form onSubmit={handleAddProject} className="flex flex-col gap-4">
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-bold text-gray-400 uppercase">Title</label>
                  <input 
                    required
                    className="bg-gray-50 border border-gray-100 rounded-lg px-3 py-2"
                    value={newProject.title}
                    onChange={(e) => setNewProject({...newProject, title: e.target.value})}
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-bold text-gray-400 uppercase">Category</label>
                  <input 
                    required
                    placeholder="Web App, Mobile, AI"
                    className="bg-gray-50 border border-gray-100 rounded-lg px-3 py-2"
                    value={newProject.category}
                    onChange={(e) => setNewProject({...newProject, category: e.target.value})}
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-bold text-gray-400 uppercase">Description</label>
                  <textarea 
                    required
                    rows={3}
                    className="bg-gray-50 border border-gray-100 rounded-lg px-3 py-2"
                    value={newProject.description}
                    onChange={(e) => setNewProject({...newProject, description: e.target.value})}
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-bold text-gray-400 uppercase">Main Image URL</label>
                  <input 
                    required
                    placeholder="https://..."
                    className="bg-gray-50 border border-gray-100 rounded-lg px-3 py-2"
                    value={newProject.image}
                    onChange={(e) => setNewProject({...newProject, image: e.target.value})}
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-bold text-gray-400 uppercase">Logo URL (Optional)</label>
                  <input 
                    placeholder="https://..."
                    className="bg-gray-50 border border-gray-100 rounded-lg px-3 py-2"
                    value={newProject.logo}
                    onChange={(e) => setNewProject({...newProject, logo: e.target.value})}
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-bold text-gray-400 uppercase">Screenshots (Comma Separated)</label>
                  <textarea 
                    placeholder="URL1, URL2, URL3"
                    className="bg-gray-50 border border-gray-100 rounded-lg px-3 py-2"
                    value={newProject.screenshots}
                    onChange={(e) => setNewProject({...newProject, screenshots: e.target.value})}
                  />
                </div>
                <button type="submit" className="bg-brand-red text-white font-bold py-3 rounded-xl mt-4">
                  Add Project
                </button>
              </form>
            </div>
          </div>

          {/* List Area */}
          <div className="lg:col-span-2">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {projects.length === 0 && (
                <div className="col-span-full py-20 text-center border-2 border-dashed border-gray-200 rounded-[2rem]">
                  <p className="text-gray-400 font-medium">No projects added yet.</p>
                </div>
              )}
              {projects.map((project) => (
                <div key={project.id} className="bg-white p-6 rounded-[2rem] shadow-lg border border-gray-100 flex flex-col group">
                  <div className="aspect-video rounded-xl overflow-hidden mb-4 relative">
                    <img src={project.image} alt={project.title} className="w-full h-full object-cover" />
                    <div className="absolute top-2 right-2 flex gap-2">
                      <button 
                        onClick={() => handleDeleteProject(project.id)}
                        className="bg-white/90 text-red-500 p-2 rounded-lg shadow-sm hover:bg-brand-red hover:text-white transition-all"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </div>
                  <h4 className="text-lg font-bold text-brand-dark mb-1">{project.title}</h4>
                  <p className="text-sm text-brand-red font-bold uppercase tracking-wider mb-2">{project.category}</p>
                  <p className="text-sm text-gray-500 line-clamp-2">{project.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminPortal;
