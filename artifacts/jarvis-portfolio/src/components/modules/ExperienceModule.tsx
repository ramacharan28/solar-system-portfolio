import React from 'react';
import { motion } from 'framer-motion';

const timeline = [
  { year: "2024", title: "AI Project Development", detail: "Built Sign Language Recognition & OCR platforms" },
  { year: "2023", title: "Hackathon Triumphs", detail: "3rd Place Adarita, 2nd Place SIH Internal" },
  { year: "2022", title: "Full-Stack Mastery", detail: "Developed College Event Management System" },
  { year: "2021", title: "Core Initialization", detail: "Began journey in programming and logic" }
];

export function ExperienceModule() {
  return (
    <motion.div 
      initial={{ scale: 0.8, opacity: 0, filter: 'blur(10px)' }}
      animate={{ scale: 1, opacity: 1, filter: 'blur(0px)' }}
      exit={{ scale: 0.8, opacity: 0, filter: 'blur(10px)' }}
      className="panel-bg p-8 rounded-xl border border-cyan-500/50 shadow-[0_0_30px_rgba(0,212,255,0.2)] w-full relative overflow-hidden"
    >
      <div className="absolute inset-0 scanlines" />
      
      <div className="relative z-10 flex flex-col gap-6">
        <div className="flex justify-between items-end border-b border-cyan-500/30 pb-4">
          <h2 className="text-2xl font-display font-bold glow-text tracking-widest">MISSION TIMELINE</h2>
        </div>

        <div className="relative pl-6 border-l border-cyan-800 space-y-8">
          {timeline.map((item, i) => (
            <motion.div 
              key={item.year}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.2 }}
              className="relative"
            >
              <div className="absolute -left-[31px] top-1 w-3 h-3 rounded-full bg-black border-2 border-cyan-400 shadow-[0_0_10px_#00d4ff]" />
              <div className="font-mono text-xs text-[#00ffcc] mb-1">{item.year}</div>
              <h3 className="font-display text-lg text-white mb-1">{item.title}</h3>
              <p className="text-sm opacity-70">{item.detail}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
