import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';

// --- TYPEWRITER COMPONENT ---
const Typewriter = ({ words }) => {
  const [index, setIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(0);
  const [reverse, setReverse] = useState(false);
  const [blink, setBlink] = useState(true);

  useEffect(() => {
    const timeout = setTimeout(() => setBlink(!blink), 500);
    return () => clearTimeout(timeout);
  }, [blink]);

  useEffect(() => {
    if (subIndex === words[index].length + 1 && !reverse) {
      setTimeout(() => setReverse(true), 1000);
      return;
    }
    if (subIndex === 0 && reverse) {
      setReverse(false);
      setIndex((prev) => (prev + 1) % words.length);
      return;
    }
    const timeout = setTimeout(() => {
      setSubIndex((prev) => prev + (reverse ? -1 : 1));
    }, Math.max(reverse ? 75 : subIndex === words[index].length ? 1000 : 150, parseInt(Math.random() * 350)));
    return () => clearTimeout(timeout);
  }, [subIndex, index, reverse, words]);

  return (
    <span className="text-neonBlue drop-shadow-[0_0_5px_rgba(0,243,255,0.8)]">
      {words[index].substring(0, subIndex)}
      <span className={`${blink ? 'opacity-100' : 'opacity-0'}`}>|</span>
    </span>
  );
};

// --- TECH STACK DATA ---
const techStack = [
  { name: "React", level: "Advanced", color: "hover:border-blue-400 hover:text-blue-400 hover:shadow-[0_0_20px_rgba(59,130,246,0.5)]" },
  { name: "Node.js", level: "Advanced", color: "hover:border-green-500 hover:text-green-500 hover:shadow-[0_0_20px_rgba(34,197,94,0.5)]" },
  { name: "MongoDB", level: "Intermediate", color: "hover:border-green-600 hover:text-green-600 hover:shadow-[0_0_20px_rgba(22,163,74,0.5)]" },
  { name: "Express", level: "Advanced", color: "hover:border-gray-400 hover:text-gray-400 hover:shadow-[0_0_20px_rgba(156,163,175,0.5)]" },
  { name: "Python", level: "Expert", color: "hover:border-yellow-400 hover:text-yellow-400 hover:shadow-[0_0_20px_rgba(250,204,21,0.5)]" },
  { name: "Selenium", level: "Expert", color: "hover:border-green-300 hover:text-green-300 hover:shadow-[0_0_20px_rgba(134,239,172,0.5)]" },
  { name: "Redux", level: "Intermediate", color: "hover:border-purple-500 hover:text-purple-500 hover:shadow-[0_0_20px_rgba(168,85,247,0.5)]" },
  { name: "Tailwind", level: "Expert", color: "hover:border-cyan-400 hover:text-cyan-400 hover:shadow-[0_0_20px_rgba(34,211,238,0.5)]" },
  { name: "C++", level: "Intermediate", color: "hover:border-blue-600 hover:text-blue-600 hover:shadow-[0_0_20px_rgba(37,99,235,0.5)]" },
  { name: "Git / GitHub", level: "Advanced", color: "hover:border-orange-500 hover:text-orange-500 hover:shadow-[0_0_20px_rgba(249,115,22,0.5)]" },
];

const Home = () => {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <div className="min-h-screen bg-darkBg text-white relative overflow-hidden font-sans selection:bg-neonBlue selection:text-black">
      
      {/* --- BACKGROUND GLOW --- */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none">
        <div className="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] bg-neonBlue/10 rounded-full blur-[150px] animate-pulse"></div>
        <div className="absolute bottom-[-20%] right-[-10%] w-[600px] h-[600px] bg-neonPurple/10 rounded-full blur-[150px] animate-pulse"></div>
        {/* Subtle Grid Pattern Overlay */}
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10 pt-32 pb-20">
        
        {/* --- HERO SECTION --- */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-16 mb-32">
          
          {/* Left Text */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="md:w-1/2 z-20"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 mb-6 border border-neonBlue/30 rounded-full bg-black/40 backdrop-blur-md">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
              <span className="text-neonBlue font-mono text-xs tracking-widest">AVAILABLE FOR HIRE</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-extrabold leading-tight mb-4">
              I am <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-200 to-gray-500 drop-shadow-lg">
                Tapabrata.
              </span>
            </h1>
            
            <h2 className="text-2xl md:text-3xl font-bold text-gray-400 mb-6 h-10 flex items-center">
              I build &nbsp;<Typewriter words={["Scalable ERPs", "AI Agents", "React Apps", "Automation Tools"]} />
            </h2>
            
            <p className="text-gray-400 text-lg leading-relaxed mb-8 max-w-lg border-l-4 border-neonPurple pl-4 bg-gradient-to-r from-neonPurple/5 to-transparent py-2">
              Transforming complex problems into elegant code. 
              Founder of <span className="text-white font-bold">JobShikhar.in</span> & Creator of <span className="text-white font-bold">AgentiveTech</span>.
              Specialized in MERN Stack & Python Automation.
            </p>

            <div className="flex flex-wrap gap-4">
              <Link to="/projects" className="relative overflow-hidden bg-white text-black px-8 py-3 rounded-lg font-bold group shadow-[0_0_20px_rgba(255,255,255,0.3)] hover:shadow-[0_0_30px_rgba(0,243,255,0.6)] transition-all duration-300">
                <span className="relative z-10 group-hover:text-neonBlue transition-colors">Explore My Work</span>
                <div className="absolute top-0 left-0 w-full h-full bg-black transform -translate-x-full group-hover:translate-x-0 transition duration-300 ease-out"></div>
              </Link>
              
              <Link to="/contact" className="px-8 py-3 rounded-lg font-bold border border-white/20 hover:bg-white/10 transition flex items-center gap-2 backdrop-blur-sm">
                <span>Let's Talk</span>
                <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
              </Link>
            </div>
          </motion.div>

        {/* Right Profile Card (THE ULTRA FLIP CARD) */}
          <div className="md:w-1/2 flex justify-center perspective-1000">
            <motion.div 
              className="relative w-80 h-[500px] cursor-pointer preserve-3d group" 
              onClick={() => setIsFlipped(!isFlipped)}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1, rotateY: isFlipped ? 180 : 0 }}
              transition={{ duration: 0.8, type: "spring", bounce: 0.15 }}
              style={{ transformStyle: 'preserve-3d' }}
            >
              
              {/* --- FRONT SIDE (Profile & HUD Stats) --- */}
              <div 
                className="absolute inset-0 w-full h-full bg-black/80 backdrop-blur-xl border border-white/10 rounded-2xl flex flex-col items-center justify-center p-6 shadow-2xl backface-hidden overflow-hidden"
                style={{ backfaceVisibility: 'hidden' }}
              >
                {/* ... (Keep the Front Side code exactly the same as before) ... */}
                {/* (If you need the full front code again, let me know, but you likely only need to change the height above) */}
                <div className="absolute inset-0 bg-gradient-to-tr from-neonBlue/20 via-transparent to-neonPurple/20 animate-pulse z-0"></div>
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-neonBlue to-transparent opacity-50"></div>
                
                <div className="relative z-10 mb-8 group-hover:scale-105 transition-transform duration-500">
                   <div className="absolute -inset-4 bg-gradient-to-r from-neonBlue to-neonPurple rounded-full blur opacity-40 group-hover:opacity-75 animate-spin-slow"></div>
                   <div className="w-32 h-32 rounded-full border-2 border-white/20 p-1 relative bg-black">
                      <div className="w-full h-full rounded-full overflow-hidden">
                        <img src="pimg.png" alt="Tapabrata" className="w-full h-full object-cover" />
                      </div>
                      <div className="absolute bottom-1 right-1 w-6 h-6 bg-black rounded-full flex items-center justify-center">
                        <div className="w-4 h-4 bg-green-500 rounded-full border-2 border-black animate-pulse"></div>
                      </div>
                   </div>
                </div>

                <h3 className="text-2xl font-bold text-white z-10 tracking-wide mb-1">Tapabrata Chatterjee</h3>
                <p className="text-neonBlue text-sm font-mono z-10 mb-6 flex items-center gap-2">
                  <span className="w-2 h-2 bg-neonBlue rounded-full"></span> @tapabrata-dev
                </p>

                <p className="text-gray-500 text-[10px] uppercase tracking-[0.2em] mb-4 animate-pulse">
                  System Online • Click to Access
                </p>

                <div className="grid grid-cols-3 w-full border-t border-white/10 pt-6 z-10 gap-2">
                   <div className="text-center p-2 bg-white/5 rounded-lg border border-white/5 hover:border-neonBlue/30 transition">
                     <span className="block text-xl font-bold text-white">5+</span>
                     <span className="text-[9px] text-gray-400 uppercase tracking-widest">Projects</span>
                   </div>
                   <div className="text-center p-2 bg-white/5 rounded-lg border border-white/5 hover:border-neonPurple/30 transition">
                     <span className="block text-xl font-bold text-white">2+</span>
                     <span className="text-[9px] text-gray-400 uppercase tracking-widest">Years</span>
                   </div>
                   <div className="text-center p-2 bg-white/5 rounded-lg border border-white/5 hover:border-white/30 transition">
                     <span className="block text-xl font-bold text-white">3</span>
                     <span className="text-[9px] text-gray-400 uppercase tracking-widest">Interns</span>
                   </div>
                </div>
              </div>

              {/* --- BACK SIDE (FIXED LAYOUT) --- */}
              <div 
                className="absolute inset-0 w-full h-full bg-[#0a0a0a] border border-neonBlue/50 rounded-2xl flex flex-col p-6 shadow-[0_0_30px_rgba(0,243,255,0.15)] backface-hidden"
                style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
              >
                <div className="absolute inset-0 opacity-10 bg-[linear-gradient(rgba(0,243,255,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(0,243,255,0.1)_1px,transparent_1px)] bg-[size:20px_20px]"></div>

                {/* Header */}
                <div className="relative z-10 flex justify-between items-end mb-8 border-b border-neonBlue/30 pb-2">
                  <div>
                    <h3 className="text-xl font-bold text-white tracking-wider">QUICK_CV</h3>
                    <span className="text-[10px] text-neonBlue font-mono uppercase"></span>
                  </div>
                  <span className="text-4xl opacity-20">📂</span>
                </div>

                {/* Content - Added flex-grow so it pushes the button down properly */}
                <div className="relative z-10 space-y-5 flex-grow font-mono text-sm">
                  <div className="bg-white/5 p-3 rounded border-l-2 border-neonBlue">
                    <span className="text-gray-500 text-[10px] uppercase block mb-1">Current Focus</span>
                    <p className="text-gray-200">Building Automated AI Agents & Enterprise ERPs.</p>
                  </div>
                  
                  <div className="bg-white/5 p-3 rounded border-l-2 border-neonPurple">
                    <span className="text-gray-500 text-[10px] uppercase block mb-1">Education</span>
                    <div className="flex justify-between">
                      <p className="text-gray-200">B.Tech (ECE)</p>
                      <span className="text-neonPurple">JIIT</span>
                    </div>
                    <p className="text-gray-500 text-[10px] mt-1">2022 - 2026</p>
                  </div>

                  <div>
                    <span className="text-gray-500 text-[10px] uppercase block mb-2">Core Protocols</span>
                    <div className="flex flex-wrap gap-2">
                      <span className="bg-neonBlue/10 border border-neonBlue/30 text-neonBlue px-3 py-1 rounded text-[10px]">REACT.JS</span>
                      <span className="bg-green-500/10 border border-green-500/30 text-green-400 px-3 py-1 rounded text-[10px]">NODE.JS</span>
                      <span className="bg-yellow-500/10 border border-yellow-500/30 text-yellow-400 px-3 py-1 rounded text-[10px]">PYTHON</span>
                    </div>
                  </div>
                </div>

                {/* Footer Button - Now has space */}
                <Link to="/experience" className="relative z-10 mt-4 bg-neonBlue/10 hover:bg-neonBlue/20 border border-neonBlue/50 text-neonBlue text-center py-3 rounded text-xs font-bold transition flex justify-center items-center gap-2 group">
                  <span>ACCESS FULL DATABASE</span>
                  <span className="group-hover:translate-x-1 transition-transform">➜</span>
                </Link>
              </div>

            </motion.div>
          </div>
        </div>

        {/* --- TECH ARSENAL (Bottom Section) --- */}
        <div className="mt-20">
          <div className="flex items-center gap-4 mb-10">
            <div className="h-px bg-gradient-to-r from-transparent via-gray-700 to-transparent flex-grow"></div>
            <span className="text-gray-500 font-mono text-sm uppercase tracking-widest px-4 border border-gray-800 rounded-full py-1">Tech Arsenal</span>
            <div className="h-px bg-gradient-to-r from-transparent via-gray-700 to-transparent flex-grow"></div>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
            {techStack.map((tech, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={`bg-black/40 border border-white/5 p-4 rounded-xl text-center backdrop-blur-sm 
                  hover:-translate-y-2 transition-all duration-300 cursor-default group ${tech.color}`}
              >
                <h3 className="font-bold text-lg text-gray-300 group-hover:text-current transition-colors">
                  {tech.name}
                </h3>
                <div className="w-full h-1 bg-gray-800 mx-auto mt-3 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    whileInView={{ width: tech.level === 'Expert' ? '90%' : tech.level === 'Advanced' ? '75%' : '50%' }}
                    transition={{ duration: 1, delay: 0.5 + (index * 0.1) }}
                    className="h-full bg-current opacity-80"
                  ></motion.div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};

export default Home;