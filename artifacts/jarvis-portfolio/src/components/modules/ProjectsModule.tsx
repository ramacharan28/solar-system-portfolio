import React from 'react';
import { motion } from 'framer-motion';

const projects = [
  {
    title: "LIFESTYLE ANALYSIS APP",
    desc: "AI-powered lifestyle pattern analysis platform generating intelligent personal insights",
    status: "ACTIVE",
    access: "AUTHORIZATION REQUIRED"
  },
  {
    title: "AI INTERVIEW PREPARATION ASSISTANT",
    desc: "Intelligent interview coaching system with adaptive AI questioning and real-time feedback",
    status: "ACTIVE",
    access: "AUTHORIZED"
  },
  {
    title: "COLLEGE EVENT MANAGEMENT SYSTEM",
    desc: "Full-stack event platform with event registration, QR attendance, admin dashboard, live updates, real-time management",
    status: "ARCHIVED",
    access: "AUTHORIZED"
  },
  {
    title: "OCR / COMPUTER VISION SYSTEMS",
    desc: "Intelligent optical character recognition and computer vision pipeline with anomaly detection",
    status: "ACTIVE",
    access: "AUTHORIZED"
  },
  {
    title: "SIGN LANGUAGE RECOGNITION",
    desc: "Computer vision gesture recognition platform using AI tracking for real-time sign language translation",
    status: "STANDBY",
    access: "AUTHORIZED"
  }
];

export function ProjectsModule() {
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
          <h2 className="text-2xl font-display font-bold glow-text tracking-widest">PROJECT ARCHIVES</h2>
          <div className="text-xs font-mono text-[#00ffcc]">
            FILES :: 5 ENCRYPTED
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-h-[60vh] overflow-y-auto pr-2 custom-scrollbar">
          {projects.map((p, i) => (
            <motion.div 
              key={p.title}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-black/50 border border-cyan-900 p-4 relative group overflow-hidden"
            >
              <div className="absolute inset-0 bg-cyan-400/5 translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
              
              <div className="relative z-10 flex flex-col h-full">
                <div className="flex justify-between items-start mb-2 border-b border-cyan-900 pb-2">
                  <h3 className="font-display text-sm text-white group-hover:text-cyan-300 transition-colors">{p.title}</h3>
                  <span className="text-[10px] font-mono px-1 border border-cyan-800 text-cyan-500">{p.status}</span>
                </div>
                <p className="text-xs opacity-70 mb-4 flex-grow">{p.desc}</p>
                <div className="flex justify-between items-center mt-auto">
                  <span className="text-[9px] font-mono text-[#0066ff]">{p.access}</span>
                  <button className="text-[10px] font-mono px-3 py-1 bg-cyan-950 border border-cyan-800 hover:bg-cyan-900 hover:border-cyan-500 transition-colors">
                    ACCESS
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
