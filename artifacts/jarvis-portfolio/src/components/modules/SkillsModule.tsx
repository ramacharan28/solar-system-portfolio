import React from 'react';
import { motion } from 'framer-motion';

const skills = [
  { name: 'Python', level: 90 },
  { name: 'React', level: 85 },
  { name: 'Node.js', level: 80 },
  { name: 'Tailwind', level: 95 },
  { name: 'MongoDB', level: 75 },
  { name: 'Java', level: 70 },
  { name: 'Prompt Eng.', level: 88 },
  { name: 'HTML/CSS', level: 90 }
];

export function SkillsModule() {
  return (
    <motion.div 
      initial={{ scale: 0.8, opacity: 0, filter: 'blur(10px)' }}
      animate={{ scale: 1, opacity: 1, filter: 'blur(0px)' }}
      exit={{ scale: 0.8, opacity: 0, filter: 'blur(10px)' }}
      className="panel-bg p-8 rounded-xl border border-cyan-500/50 shadow-[0_0_30px_rgba(0,212,255,0.2)] w-full relative overflow-hidden"
    >
      <div className="absolute inset-0 scanlines" />
      
      <div className="relative z-10 flex flex-col gap-6">
        <div className="flex justify-between items-end border-b border-cyan-500/30 pb-4 mb-4">
          <h2 className="text-2xl font-display font-bold glow-text tracking-widest">SKILL MODULES</h2>
          <div className="text-xs font-mono text-[#00ffcc]">
            DATABASE :: OPTIMIZED
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {skills.map((skill, i) => (
            <motion.div 
              key={skill.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="flex flex-col items-center gap-3 p-4 bg-black/40 border border-cyan-800 rounded-lg hover:border-cyan-400 hover:shadow-[0_0_15px_rgba(0,212,255,0.3)] transition-all group"
            >
              <div className="relative w-16 h-16 flex items-center justify-center">
                <svg className="absolute inset-0 w-full h-full transform -rotate-90" viewBox="0 0 64 64">
                  <circle cx="32" cy="32" r="28" fill="none" stroke="rgba(0, 212, 255, 0.2)" strokeWidth="4" />
                  <motion.circle 
                    cx="32" cy="32" r="28" fill="none" stroke="rgba(0, 255, 204, 0.8)" strokeWidth="4"
                    strokeDasharray="175"
                    initial={{ strokeDashoffset: 175 }}
                    animate={{ strokeDashoffset: 175 - (175 * skill.level) / 100 }}
                    transition={{ duration: 1.5, delay: 0.5 + i * 0.1 }}
                  />
                </svg>
                <span className="font-mono text-xs font-bold text-white group-hover:glow-text">
                  {skill.level}%
                </span>
              </div>
              <span className="font-mono text-xs tracking-wider opacity-80">{skill.name}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
