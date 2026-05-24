import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

export function ResumeModule() {
  const [granted, setGranted] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setGranted(true), 1500);
    return () => clearTimeout(t);
  }, []);

  return (
    <motion.div 
      initial={{ scale: 0.8, opacity: 0, filter: 'blur(10px)' }}
      animate={{ scale: 1, opacity: 1, filter: 'blur(0px)' }}
      exit={{ scale: 0.8, opacity: 0, filter: 'blur(10px)' }}
      className="panel-bg p-8 rounded-xl border border-cyan-500/50 shadow-[0_0_30px_rgba(0,212,255,0.2)] w-full max-w-md relative overflow-hidden"
    >
      <div className="absolute inset-0 scanlines" />
      
      <div className="relative z-10 flex flex-col items-center justify-center min-h-[300px] text-center gap-6">
        
        {!granted ? (
          <div className="space-y-4">
            <div className="w-16 h-16 mx-auto border-4 border-cyan-900 border-t-cyan-400 rounded-full animate-spin" />
            <div className="font-mono text-sm tracking-widest animate-pulse text-[#0066ff]">
              VERIFYING CLEARANCE...
            </div>
          </div>
        ) : (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="space-y-6 w-full"
          >
            <div className="text-[#00ffcc] font-display text-xl tracking-widest glow-text">
              ACCESS GRANTED
            </div>
            
            <div className="p-6 border border-cyan-800 bg-black/40 text-left space-y-4">
              <div className="flex justify-between border-b border-cyan-900 pb-2">
                <span className="font-mono text-xs opacity-60">DOCUMENT ID</span>
                <span className="font-mono text-xs text-cyan-300">RC_RESUME_v1.0</span>
              </div>
              <div className="flex justify-between border-b border-cyan-900 pb-2">
                <span className="font-mono text-xs opacity-60">ENCRYPTION</span>
                <span className="font-mono text-xs text-green-400">DECRYPTED</span>
              </div>
              <div className="flex justify-between border-b border-cyan-900 pb-2">
                <span className="font-mono text-xs opacity-60">SIZE</span>
                <span className="font-mono text-xs text-cyan-300">45.2 KB</span>
              </div>
            </div>

            <button className="w-full py-3 bg-cyan-950 border border-cyan-500 text-cyan-300 font-mono tracking-widest hover:bg-cyan-900 hover:text-white transition-all group relative overflow-hidden">
              <div className="absolute inset-0 bg-cyan-400/20 translate-y-full group-hover:translate-y-0 transition-transform" />
              <span className="relative z-10">DOWNLOAD DOSSIER</span>
            </button>
          </motion.div>
        )}

      </div>
    </motion.div>
  );
}
