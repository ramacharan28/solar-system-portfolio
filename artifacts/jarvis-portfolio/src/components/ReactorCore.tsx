import React from 'react';
import { motion } from 'framer-motion';

export function ReactorCore() {
  return (
    <div className="relative w-[400px] h-[400px] flex items-center justify-center">
      
      {/* Outer Ring 1 (Slow clockwise) */}
      <svg className="absolute inset-0 w-full h-full animate-[spin_30s_linear_infinite]" viewBox="0 0 400 400">
        <circle cx="200" cy="200" r="180" fill="none" stroke="rgba(0, 212, 255, 0.2)" strokeWidth="2" strokeDasharray="4 8" />
        <circle cx="200" cy="200" r="180" fill="none" stroke="rgba(0, 212, 255, 0.5)" strokeWidth="4" strokeDasharray="100 50" />
      </svg>

      {/* Outer Ring 2 (Fast counter-clockwise) */}
      <svg className="absolute inset-4 w-[calc(100%-32px)] h-[calc(100%-32px)] animate-[spin-reverse_15s_linear_infinite]" viewBox="0 0 368 368">
        <circle cx="184" cy="184" r="160" fill="none" stroke="rgba(0, 255, 204, 0.3)" strokeWidth="1" strokeDasharray="10 20" />
        <path d="M 24 184 A 160 160 0 0 1 184 24" fill="none" stroke="rgba(0, 212, 255, 0.8)" strokeWidth="6" />
        <path d="M 344 184 A 160 160 0 0 1 184 344" fill="none" stroke="rgba(0, 212, 255, 0.8)" strokeWidth="6" />
      </svg>

      {/* Inner Ring (Medium clockwise) */}
      <svg className="absolute inset-12 w-[calc(100%-96px)] h-[calc(100%-96px)] animate-[spin_20s_linear_infinite]" viewBox="0 0 304 304">
        <circle cx="152" cy="152" r="130" fill="none" stroke="rgba(0, 102, 255, 0.4)" strokeWidth="8" strokeDasharray="20 10" />
      </svg>

      {/* Radar Sweep */}
      <div className="absolute inset-16 rounded-full overflow-hidden border border-cyan-500/30">
        <div 
          className="absolute inset-0 bg-gradient-to-tr from-cyan-500/40 via-transparent to-transparent animate-[spin_4s_linear_infinite]"
          style={{ transformOrigin: 'center center' }}
        />
        <div className="absolute inset-0 shadow-[inset_0_0_50px_rgba(0,212,255,0.2)]" />
      </div>

      {/* Central Core */}
      <div className="relative w-32 h-32 rounded-full flex items-center justify-center">
        <div className="absolute inset-0 rounded-full border border-cyan-400/50 shadow-[0_0_30px_#00d4ff] animate-ping" />
        <div className="absolute w-20 h-20 rounded-full bg-cyan-400 shadow-[0_0_40px_#ffffff] animate-pulse" />
        <div className="absolute w-12 h-12 rounded-full bg-white shadow-[0_0_20px_#ffffff]" />
      </div>

    </div>
  );
}
