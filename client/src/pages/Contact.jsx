import { useState } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('Sending...');
    try {
      await axios.post('http://localhost:5000/api/contact', formData);
      setStatus('Message Sent! 🚀');
      setFormData({ name: '', email: '', message: '' }); // Clear form
    } catch (error) {
      console.error(error);
      setStatus('Failed to send message.');
    }
  };

  return (
    <div className="min-h-screen bg-darkBg text-white flex items-center justify-center p-6 pt-24 relative overflow-hidden">
      
      {/* Background Decor */}
      <div className="absolute top-10 left-10 w-72 h-72 bg-neonBlue/20 rounded-full blur-[100px]"></div>
      <div className="absolute bottom-10 right-10 w-72 h-72 bg-neonPurple/20 rounded-full blur-[100px]"></div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="bg-glass backdrop-blur-xl border border-white/10 p-8 rounded-2xl shadow-neon w-full max-w-lg z-10"
      >
        <h2 className="text-3xl font-bold text-center mb-6 text-transparent bg-clip-text bg-gradient-to-r from-neonBlue to-neonPurple">
          Let's Connect
        </h2>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-gray-400 mb-2 font-mono text-sm">Your Name</label>
            <input 
              type="text" 
              name="name" 
              value={formData.name} 
              onChange={handleChange} 
              required
              className="w-full bg-black/40 border border-white/10 rounded-lg p-3 text-white focus:outline-none focus:border-neonBlue transition"
              placeholder="John Doe"
            />
          </div>

          <div>
            <label className="block text-gray-400 mb-2 font-mono text-sm">Your Email</label>
            <input 
              type="email" 
              name="email" 
              value={formData.email} 
              onChange={handleChange} 
              required
              className="w-full bg-black/40 border border-white/10 rounded-lg p-3 text-white focus:outline-none focus:border-neonBlue transition"
              placeholder="john@example.com"
            />
          </div>

          <div>
            <label className="block text-gray-400 mb-2 font-mono text-sm">Message</label>
            <textarea 
              name="message" 
              rows="4"
              value={formData.message} 
              onChange={handleChange} 
              required
              className="w-full bg-black/40 border border-white/10 rounded-lg p-3 text-white focus:outline-none focus:border-neonBlue transition"
              placeholder="I have a job opportunity for you..."
            />
          </div>

          <button 
            type="submit" 
            className="w-full bg-neonBlue text-black font-bold py-3 rounded-lg hover:shadow-[0_0_20px_#00f3ff] transition transform hover:-translate-y-1"
          >
            Send Message
          </button>

          {status && <p className="text-center mt-4 text-neonPurple font-mono animate-pulse">{status}</p>}
        </form>
      </motion.div>
    </div>
  );
};

export default Contact;