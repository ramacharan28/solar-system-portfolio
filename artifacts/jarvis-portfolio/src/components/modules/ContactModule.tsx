import React, { useState } from 'react';
import { motion } from 'framer-motion';

export function ContactModule() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('sending');
    setTimeout(() => setStatus('sent'), 2000);
  };

  return (
    <motion.div 
      initial={{ scale: 0.8, opacity: 0, filter: 'blur(10px)' }}
      animate={{ scale: 1, opacity: 1, filter: 'blur(0px)' }}
      exit={{ scale: 0.8, opacity: 0, filter: 'blur(10px)' }}
      className="panel-bg p-8 rounded-xl border border-cyan-500/50 shadow-[0_0_30px_rgba(0,212,255,0.2)] w-full max-w-md relative overflow-hidden"
    >
      <div className="absolute inset-0 scanlines" />
      
      <div className="relative z-10 flex flex-col gap-6">
        <div className="flex justify-between items-end border-b border-cyan-500/30 pb-4">
          <h2 className="text-2xl font-display font-bold glow-text tracking-widest">COMMUNICATION</h2>
          <div className="text-xs font-mono text-[#00ffcc]">
            CHANNEL :: SECURE
          </div>
        </div>

        {status === 'sent' ? (
          <div className="py-12 text-center space-y-4">
            <div className="text-4xl text-[#00ffcc] mb-4">✓</div>
            <div className="font-mono text-cyan-300 tracking-widest">TRANSMISSION SUCCESSFUL</div>
            <div className="text-xs opacity-60">OPERATOR WILL BE NOTIFIED</div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4 font-mono text-sm">
            <div className="space-y-1">
              <label className="text-xs opacity-60">IDENTIFICATION</label>
              <input 
                type="text" 
                required
                className="w-full bg-black/50 border border-cyan-900 rounded p-2 text-cyan-300 focus:outline-none focus:border-cyan-400 focus:shadow-[0_0_10px_rgba(0,212,255,0.2)] transition-all"
                placeholder="Enter Name..."
              />
            </div>
            
            <div className="space-y-1">
              <label className="text-xs opacity-60">RETURN FREQUENCY (EMAIL)</label>
              <input 
                type="email" 
                required
                className="w-full bg-black/50 border border-cyan-900 rounded p-2 text-cyan-300 focus:outline-none focus:border-cyan-400 focus:shadow-[0_0_10px_rgba(0,212,255,0.2)] transition-all"
                placeholder="Enter Email..."
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs opacity-60">MESSAGE PAYLOAD</label>
              <textarea 
                required
                rows={4}
                className="w-full bg-black/50 border border-cyan-900 rounded p-2 text-cyan-300 focus:outline-none focus:border-cyan-400 focus:shadow-[0_0_10px_rgba(0,212,255,0.2)] transition-all resize-none"
                placeholder="Enter Message..."
              />
            </div>

            <button 
              type="submit"
              disabled={status === 'sending'}
              className="w-full py-3 mt-4 bg-cyan-950 border border-cyan-500 text-cyan-300 font-mono tracking-widest hover:bg-cyan-900 hover:text-white transition-all disabled:opacity-50"
            >
              {status === 'sending' ? 'TRANSMITTING...' : 'INITIATE TRANSMISSION'}
            </button>
          </form>
        )}
      </div>
    </motion.div>
  );
}
