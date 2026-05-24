import { useState, useEffect } from 'react';
import { useFluctuatingValue } from '../hooks/useFluctuatingValue';

export function HudBar() {
  const [time, setTime] = useState(new Date().toLocaleTimeString());
  const starCoreStability = useFluctuatingValue(98.7, 1.2, 3000);
  const orbitalSync = useFluctuatingValue(94.2, 2.5, 2500);
  const ping = useFluctuatingValue(12, 3, 1500);
  const sync = useFluctuatingValue(97.3, 1.5, 4000);

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date().toLocaleTimeString());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <>
      {/* Top HUD */}
      <div className="fixed top-0 left-0 right-0 h-12 flex items-center justify-between px-6 font-mono text-[10px] sm:text-xs text-cyan-400 border-b border-cyan-900/50 bg-black/40 backdrop-blur-md z-40">
        <div className="flex gap-6 items-center">
          <span className="font-bold tracking-widest text-cyan-300">ASTRO-AI v3.1.0</span>
          <span className="hidden sm:inline opacity-70">{time}</span>
          <span className="hidden md:inline opacity-70 text-[#00ffcc]">LOC: 17.3850° N, 78.4867° E</span>
        </div>
        
        <div className="flex gap-4 sm:gap-8 items-center">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse shadow-[0_0_8px_#00d4ff]" />
            <span>ONLINE / SECURE</span>
          </div>
          <span className="hidden sm:inline">STAR CORE STABILITY: {starCoreStability.toFixed(1)}%</span>
          <span className="hidden sm:inline">ORBITAL SYNC: {orbitalSync.toFixed(1)}%</span>
        </div>
      </div>

      {/* Bottom HUD */}
      <div className="fixed bottom-0 left-0 right-0 h-10 flex items-center justify-between px-6 font-mono text-[10px] text-cyan-500 border-t border-cyan-900/50 bg-black/40 backdrop-blur-md z-40">
        <div className="flex gap-6 items-center">
          <span className="flex items-center gap-2">
            POWER: 100% 
            <div className="w-8 h-3 border border-cyan-500 p-[1px] rounded-sm">
              <div className="w-full h-full bg-cyan-400" />
            </div>
          </span>
          <span className="hidden md:inline">SYSTEMS: ACTIVE</span>
        </div>
        
        <div className="flex gap-6 items-center">
          <span>PING: {Math.round(ping)}ms</span>
          <span>NET SYNC: {sync.toFixed(1)}%</span>
          <div className="flex gap-1 items-end h-4 w-12">
            {/* Animated simple waveform */}
            {[...Array(5)].map((_, i) => (
              <div 
                key={i} 
                className="w-1.5 bg-cyan-500" 
                style={{ 
                  height: `${Math.random() * 100}%`,
                  animation: `scan-sweep ${0.5 + Math.random()}s infinite alternate`
                }} 
              />
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
