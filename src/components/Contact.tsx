import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, Send, CheckCircle2 } from 'lucide-react';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../lib/firebase';

const Contact = () => {
  const [formState, setFormState] = useState<'idle' | 'submitting' | 'success'>('idle');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormState('submitting');
    
    try {
      await addDoc(collection(db, 'messages'), {
        ...formData,
        createdAt: serverTimestamp()
      });
      setFormState('success');
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch (error) {
      console.error('Error sending message:', error);
      setFormState('idle');
      alert('Failed to send message. Please try again.');
    }
  };

  return (
    <section id="contact" className="py-24 relative bg-gray-50">
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-brand-red/5 blur-[120px] rounded-full pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div className="flex flex-col justify-center">
            <h2 className="text-sm font-bold text-brand-red uppercase tracking-[0.2em] mb-4 text-center lg:text-left">Get In Touch</h2>
            <h3 className="text-4xl md:text-6xl font-display font-bold mb-8 text-center lg:text-left leading-tight text-brand-dark">
              Let's Build Something <br /> 
              <span className="text-gray-400">Amazing Together</span>
            </h3>
            <p className="text-xl text-gray-500 mb-10 text-center lg:text-left leading-relaxed">
              Have a problem that needs a smart technical solution? Reach out to us and let's discuss how we can help you innovate.
            </p>

            <div className="flex flex-col gap-6 items-center lg:items-start">
              <a 
                href="mailto:bugbusterz05@gmail.com" 
                className="flex items-center gap-4 glass p-6 rounded-2xl w-full max-w-md group hover:bg-white transition-all shadow-sm"
                id="contact-email-primary"
              >
                <div className="bg-brand-red/10 p-3 rounded-xl group-hover:bg-brand-red group-hover:text-white transition-all">
                  <Mail className="text-brand-red group-hover:text-white" />
                </div>
                <div>
                  <p className="text-xs text-gray-400 uppercase tracking-widest font-bold">Company Email</p>
                  <p className="text-lg font-bold text-brand-dark">bugbusterz05@gmail.com</p>
                </div>
              </a>
              <a 
                href="mailto:saketkulthe3@gmail.com" 
                className="flex items-center gap-4 glass p-6 rounded-2xl w-full max-w-md group hover:bg-white transition-all shadow-sm"
                id="contact-email-founder"
              >
                <div className="bg-gray-100 p-3 rounded-xl group-hover:bg-brand-red group-hover:text-white transition-all">
                  <Mail className="text-gray-600 group-hover:text-white" />
                </div>
                <div>
                  <p className="text-xs text-gray-400 uppercase tracking-widest font-bold">Founder Email</p>
                  <p className="text-lg font-bold text-brand-dark">saketkulthe3@gmail.com</p>
                </div>
              </a>
            </div>
          </div>

          <div className="relative">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white p-8 md:p-12 rounded-[2.5rem] shadow-2xl relative z-10 border border-gray-100"
              id="contact-form-card"
            >
              {formState === 'success' ? (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="bg-brand-red p-6 rounded-full mb-6"
                  >
                    <CheckCircle2 size={48} className="text-white" />
                  </motion.div>
                  <h4 className="text-3xl font-bold mb-4 text-brand-dark">Message Sent!</h4>
                  <p className="text-gray-500 mb-8">Thank you for reaching out. We will get back to you soon.</p>
                  <button 
                    onClick={() => setFormState('idle')}
                    className="text-brand-red font-bold hover:underline"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="flex flex-col gap-2">
                      <label className="text-xs font-bold uppercase tracking-widest text-gray-400 px-2">Your Name</label>
                      <input 
                        required
                        type="text" 
                        placeholder="John Doe"
                        value={formData.name}
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                        className="bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 text-brand-dark focus:outline-none focus:border-brand-red transition-colors"
                      />
                    </div>
                    <div className="flex flex-col gap-2">
                      <label className="text-xs font-bold uppercase tracking-widest text-gray-400 px-2">Your Email</label>
                      <input 
                        required
                        type="email" 
                        placeholder="john@example.com"
                        value={formData.email}
                        onChange={(e) => setFormData({...formData, email: e.target.value})}
                        className="bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 text-brand-dark focus:outline-none focus:border-brand-red transition-colors"
                      />
                    </div>
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-gray-400 px-2">Subject</label>
                    <input 
                      required
                      type="text" 
                      placeholder="Project Inquiry"
                      value={formData.subject}
                      onChange={(e) => setFormData({...formData, subject: e.target.value})}
                      className="bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 text-brand-dark focus:outline-none focus:border-brand-red transition-colors"
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-gray-400 px-2">Message</label>
                    <textarea 
                      required
                      placeholder="Tell us about your project..."
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({...formData, message: e.target.value})}
                      className="bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 text-brand-dark focus:outline-none focus:border-brand-red transition-colors resize-none"
                    ></textarea>
                  </div>
                  <button 
                    type="submit" 
                    disabled={formState === 'submitting'}
                    className="mt-4 bg-brand-red hover:bg-brand-red/90 text-white font-bold py-4 rounded-xl flex items-center justify-center gap-3 transition-all disabled:opacity-50"
                  >
                    {formState === 'submitting' ? (
                      <span className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                    ) : (
                      <>
                        Send Message
                        <Send size={18} />
                      </>
                    )}
                  </button>
                </form>
              )}
            </motion.div>
            
            {/* Design accents */}
            <div className="absolute -top-10 -right-10 w-32 h-32 bg-brand-red/10 blur-3xl -z-10"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
