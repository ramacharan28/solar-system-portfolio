import React from 'react';
import { motion } from 'framer-motion';

interface ModuleNodeProps {
  label: string;
  angle: number;
  radius: number;
  onClick: () => void;
  isActive: boolean;
}

export function ModuleNode({ label, angle, radius, onClick, isActive }: ModuleNodeProps) {
  // Convert polar coordinates to Cartesian
  const x = Math.cos((angle * Math.PI) / 180) * radius;
  const y = Math.sin((angle * Math.PI) / 180) * radius;

  return (
    <motion.div
      className="absolute"
      style={{ left: `calc(50% + ${x}px)`, top: `calc(50% + ${y}px)` }}
      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 1, duration: 0.5 }}
    >
      <div className="relative group -translate-x-1/2 -translate-y-1/2 cursor-pointer" onClick={onClick}>
        
        {/* Orbital Ring Hover Effect */}
        <div className="absolute inset-[-15px] rounded-full border border-cyan-500/0 group-hover:border-cyan-400/50 transition-all duration-300 group-hover:animate-spin-slow" />
        
        {/* Connecting Line (SVG line back to center could be drawn in a parent, but we do a simple glow here) */}
        
        {/* Node Button */}
        <div className={`w-12 h-12 rounded-full flex items-center justify-center panel-bg border-2 transition-all duration-300
          ${isActive ? 'border-[#00ffcc] shadow-[0_0_20px_#00ffcc] scale-110' : 'border-cyan-500/50 shadow-[0_0_10px_#00d4ff] group-hover:border-cyan-400'}
        `}>
          <div className={`w-3 h-3 rounded-full ${isActive ? 'bg-[#00ffcc]' : 'bg-cyan-400 animate-pulse-glow'} shadow-[0_0_10px_currentColor]`} />
        </div>

        {/* Label */}
        <div className="absolute left-1/2 -translate-x-1/2 -bottom-8 font-display text-xs font-bold tracking-widest text-cyan-300 whitespace-nowrap opacity-70 group-hover:opacity-100 transition-opacity glow-text">
          {label}
        </div>
      </div>
    </motion.div>
  );
}
