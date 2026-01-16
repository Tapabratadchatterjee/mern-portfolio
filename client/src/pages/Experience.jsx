import { useState, useEffect } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';

const Experience = () => {
  const [experiences, setExperiences] = useState([]);
  const [education, setEducation] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const expRes = await axios.get('http://localhost:5000/api/experience');
        const eduRes = await axios.get('http://localhost:5000/api/education');
        setExperiences(expRes.data);
        setEducation(eduRes.data);
      } catch (error) {
        console.error(error);
      }
    };
    fetchData();
  }, []);

  return (
    <div className="min-h-screen bg-darkBg text-white pt-32 pb-20 relative overflow-hidden">
      
      {/* Background Decor */}
      <div className="absolute top-1/3 left-0 w-96 h-96 bg-neonBlue/10 rounded-full blur-[100px]"></div>
      <div className="absolute bottom-1/3 right-0 w-96 h-96 bg-neonPurple/10 rounded-full blur-[100px]"></div>

      <div className="container mx-auto px-6 relative z-10">
        
        <motion.h1 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-5xl font-bold text-center mb-16"
        >
          My <span className="text-transparent bg-clip-text bg-gradient-to-r from-neonBlue to-neonPurple">Journey</span>
        </motion.h1>

        <div className="grid md:grid-cols-2 gap-12">
          
          {/* --- WORK EXPERIENCE COLUMN --- */}
          <div>
            <h2 className="text-2xl font-bold mb-8 flex items-center gap-3">
              <span className="text-neonBlue text-3xl">💼</span> Work Experience
            </h2>
            <div className="space-y-12 border-l-2 border-white/10 pl-8 relative">
              {experiences.map((exp, index) => (
                <motion.div 
                  key={exp._id}
                  initial={{ opacity: 0, x: -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.2 }}
                  className="relative"
                >
                  <div className="absolute -left-[41px] top-0 w-5 h-5 bg-neonBlue rounded-full border-4 border-black shadow-[0_0_10px_#00f3ff]"></div>
                  
                  <div className="bg-glass border border-white/10 p-6 rounded-xl hover:border-neonBlue/50 transition duration-300 group">
                    <span className="text-neonBlue font-mono text-sm mb-2 block">{exp.date}</span>
                    <h3 className="text-xl font-bold text-white group-hover:text-neonBlue transition">{exp.role}</h3>
                    <h4 className="text-gray-400 text-sm mb-4">{exp.company}</h4>
                    <p className="text-gray-400 text-sm leading-relaxed mb-4">{exp.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {exp.tech.map(t => (
                        <span key={t} className="text-xs bg-white/5 px-2 py-1 rounded text-gray-300">{t}</span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* --- EDUCATION COLUMN --- */}
          <div>
            <h2 className="text-2xl font-bold mb-8 flex items-center gap-3">
              <span className="text-neonPurple text-3xl">🎓</span> Education
            </h2>
            <div className="space-y-12 border-l-2 border-white/10 pl-8 relative">
              {education.map((edu, index) => (
                <motion.div 
                  key={edu._id}
                  initial={{ opacity: 0, x: 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.2 }}
                  className="relative"
                >
                  <div className="absolute -left-[41px] top-0 w-5 h-5 bg-neonPurple rounded-full border-4 border-black shadow-[0_0_10px_#bc13fe]"></div>
                  
                  <div className="bg-glass border border-white/10 p-6 rounded-xl hover:border-neonPurple/50 transition duration-300">
                    <span className="text-neonPurple font-mono text-sm mb-2 block">{edu.date}</span>
                    <h3 className="text-xl font-bold text-white">{edu.degree}</h3>
                    <h4 className="text-gray-400 text-sm mb-2">{edu.school}</h4>
                    <span className="text-xs bg-neonPurple/10 text-neonPurple px-3 py-1 rounded-full border border-neonPurple/20">
                      {edu.grade}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};

export default Experience;