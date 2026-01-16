import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-black/90 pt-16 pb-8 border-t border-white/10 relative overflow-hidden">
      
      {/* Background Glow */}
      <div className="absolute top-0 left-1/4 w-96 h-1 bg-neonBlue/50 blur-[10px]"></div>
      <div className="absolute top-0 right-1/4 w-96 h-1 bg-neonPurple/50 blur-[10px]"></div>

      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          
          {/* Column 1: Brand */}
          <div className="space-y-4">
            <h3 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-neonBlue to-neonPurple">
              TAPABRATA.DEV
            </h3>
            <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
              Building futuristic web experiences with the MERN stack. 
              Turning complex problems into elegant, automated solutions.
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="text-white font-bold mb-6 border-b border-neonBlue/30 inline-block pb-1">Quick Links</h4>
            <ul className="space-y-3 text-sm text-gray-400">
              <li><Link to="/" className="hover:text-neonBlue transition-colors duration-300">Home</Link></li>
              <li><Link to="/projects" className="hover:text-neonBlue transition-colors duration-300">Projects</Link></li>
              <li><Link to="/experience" className="hover:text-neonBlue transition-colors duration-300">Experience</Link></li>
              <li><Link to="/contact" className="hover:text-neonBlue transition-colors duration-300">Hire Me</Link></li>
              <li><Link to="/login" className="hover:text-red-400 transition-colors duration-300">Admin Login</Link></li>
            </ul>
          </div>

          {/* Column 3: Connect */}
          <div>
            <h4 className="text-white font-bold mb-6 border-b border-neonPurple/30 inline-block pb-1">Connect</h4>
            <div className="space-y-3 text-sm text-gray-400">
              <a href="https://github.com/Tapabratadchatterjee" target="_blank" rel="noreferrer" className="block hover:text-white transition group">
                <span className="text-neonBlue group-hover:shadow-neon mr-2">➜</span> GitHub
              </a>
              <a href="https://www.linkedin.com/in/tapabrata-chatterjee-26627727b/?originalSubdomain=in" target="_blank" rel="noreferrer" className="block hover:text-white transition group">
                <span className="text-neonBlue group-hover:shadow-neon mr-2">➜</span> LinkedIn
              </a>
              <a href="mailto:tapabratachatterjee.mymail@gmail.com" className="block hover:text-white transition group">
                <span className="text-neonBlue group-hover:shadow-neon mr-2">➜</span> Email Me
              </a>
            </div>
          </div>
        </div>

        {/* Copyright Bar */}
        <div className="border-t border-white/5 pt-8 text-center">
          <p className="text-xs text-gray-600 font-mono">
            © {new Date().getFullYear()} Tapabrata Chatterjee. Built with React & Tailwind.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
