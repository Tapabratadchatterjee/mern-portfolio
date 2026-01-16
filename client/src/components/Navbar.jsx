import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation(); 

  const isActive = (path) => location.pathname === path;

  const navLinks = [
    { name: 'HOME', path: '/' },
    { name: 'PROJECTS', path: '/projects' },
    { name: 'EXPERIENCE', path: '/experience' },
  ];

  return (
    <nav className="fixed top-0 w-full z-50 bg-black/90 backdrop-blur-md border-b border-white/10">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        
        {/* Logo: Added 'text-white' so it stands out */}
        <Link to="/" className="text-2xl font-bold font-mono tracking-tighter text-white hover:scale-105 transition transform">
          TAPABRATA<span className="text-neonBlue drop-shadow-[0_0_5px_#00f3ff]">.DEV</span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <Link 
              key={link.name} 
              to={link.path} 
              className={`text-sm font-bold tracking-widest hover:text-neonBlue transition duration-300 relative group 
                ${isActive(link.path) ? 'text-neonBlue' : 'text-gray-300'}`}
            >
              {link.name}
              {isActive(link.path) && (
                <motion.div 
                  layoutId="underline" 
                  className="absolute -bottom-2 left-0 right-0 h-0.5 bg-neonBlue shadow-[0_0_10px_#00f3ff]" 
                />
              )}
            </Link>
          ))}

          <Link to="/login" className="text-xs font-mono text-red-500 hover:text-red-400 border border-red-900/30 px-3 py-1 rounded bg-red-900/10 hover:bg-red-900/20 transition">
            ADMIN
          </Link>

          <Link 
            to="/contact" 
            className="bg-neonBlue text-black px-6 py-2 rounded font-bold hover:shadow-[0_0_20px_#00f3ff] transition transform hover:-translate-y-0.5"
          >
            HIRE ME
          </Link>
        </div>

        {/* Mobile Hamburger Button */}
        <div className="md:hidden">
          <button onClick={() => setIsOpen(!isOpen)} className="text-white focus:outline-none">
            {isOpen ? (
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
            ) : (
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7" /></svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-black/95 border-b border-white/10 overflow-hidden"
          >
            <div className="flex flex-col p-6 space-y-4 text-center">
              {navLinks.map((link) => (
                <Link 
                  key={link.name} 
                  to={link.path} 
                  onClick={() => setIsOpen(false)}
                  className={`text-lg font-bold ${isActive(link.path) ? 'text-neonBlue' : 'text-white'}`}
                >
                  {link.name}
                </Link>
              ))}
              <Link to="/contact" onClick={() => setIsOpen(false)} className="text-neonBlue font-bold pt-4">HIRE ME</Link>
              <Link to="/login" onClick={() => setIsOpen(false)} className="text-red-500 text-sm">Admin Access</Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;