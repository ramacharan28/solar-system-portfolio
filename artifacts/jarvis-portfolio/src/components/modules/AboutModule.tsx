import React from 'react';
import { motion } from 'framer-motion';

export function AboutModule() {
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
          <h2 className="text-2xl font-display font-bold glow-text tracking-widest">OPERATOR PROFILE</h2>
          <div className="text-xs font-mono text-[#00ffcc] space-y-1 text-right">
            <div>STATUS :: ACTIVE</div>
            <div>OPERATOR :: ONLINE</div>
            <div>SYSTEMS :: READY</div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row gap-8">
          <div className="w-32 h-32 rounded-lg border-2 border-cyan-400/50 overflow-hidden flex-shrink-0 relative group">
            <div className="absolute inset-0 bg-cyan-900/40 mix-blend-overlay z-10" />
            <div className="absolute inset-0 flex items-center justify-center font-mono text-[10px] text-cyan-400">
               [IMG_UNAVAILABLE]
            </div>
            <div className="absolute bottom-0 left-0 right-0 h-1 bg-cyan-400 animate-[scan-sweep_2s_linear_infinite]" />
          </div>

          <div className="space-y-4 flex-1">
            <h3 className="text-xl font-display text-white">RAMA CHARAN</h3>
            <div className="text-sm font-mono text-cyan-300">
              Aspiring Software Developer | AI Enthusiast | Full Stack Developer
            </div>
            <p className="text-sm leading-relaxed opacity-80">
              Passionate about AI systems, immersive interfaces, intelligent applications, full-stack engineering, and futuristic UX.
            </p>
            
            <div className="pt-4 border-t border-cyan-900">
              <div className="text-xs font-mono opacity-60 mb-2">TRAITS</div>
              <div className="flex flex-wrap gap-2 text-xs font-mono">
                {['Problem-solving', 'AI enthusiasm', 'Fast learning', 'Leadership', 'Immersive UI'].map(trait => (
                  <span key={trait} className="px-2 py-1 bg-cyan-950 border border-cyan-800 rounded">
                    {trait}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-cyan-900">
              <div className="text-xs font-mono opacity-60 mb-2">ACHIEVEMENTS</div>
              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2">
                  <span className="text-[#00ffcc]">🏆</span> 3rd Place — Adarita Hackathon
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-white">🥈</span> 2nd Place — SIH Internal Round
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
