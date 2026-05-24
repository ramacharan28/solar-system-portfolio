import React from 'react';
import { useFluctuatingValue } from '../hooks/useFluctuatingValue';

export function DataPanel() {
  const latency = useFluctuatingValue(24, 8, 1000);
  const packets = useFluctuatingValue(14500, 500, 2000);
  
  const eventLogs = [
    "[SYS] Neural net recalibrated",
    "[SEC] Firewall AES-256 active",
    "[SYS] Operator biometric matched",
    "[NET] Quantum link established",
    "[UI] Holographic arrays stabilized"
  ];

  return (
    <div className="absolute right-6 top-1/2 -translate-y-1/2 w-64 panel-bg p-4 rounded-lg z-30 font-mono text-cyan-400 hidden lg:block">
      <h3 className="text-sm font-bold tracking-widest border-b border-cyan-500/30 pb-2 mb-4 glow-text">DATA SYSTEMS</h3>
      
      {/* Weather Module */}
      <div className="mb-6 bg-black/30 p-2 border border-cyan-800/50 rounded">
        <div className="text-[10px] opacity-60 mb-1">ATMOSPHERIC SENSORS</div>
        <div className="flex justify-between items-end">
          <div className="text-xl font-display">HYDERABAD</div>
          <div className="text-2xl glow-text text-white">32°C</div>
        </div>
        <div className="flex justify-between text-xs mt-1 opacity-80 text-[#00ffcc]">
          <span>HUMIDITY: 65%</span>
          <span>CLEAR</span>
        </div>
      </div>

      {/* Network */}
      <div className="mb-6 space-y-2 text-xs">
        <div className="text-[10px] opacity-60">NETWORK DIAGNOSTICS</div>
        <div className="flex justify-between">
          <span>LATENCY</span>
          <span>{latency.toFixed(1)} ms</span>
        </div>
        <div className="flex justify-between">
          <span>PACKETS</span>
          <span>{Math.round(packets)}/s</span>
        </div>
        <div className="text-[#00ffcc] mt-2 animate-pulse">TRANSMISSION READY</div>
      </div>

      {/* Event Logs */}
      <div>
        <div className="text-[10px] opacity-60 mb-2">RECENT ACTIVITY</div>
        <div className="space-y-1 text-[10px] opacity-80 h-24 overflow-hidden relative">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-panel-bg pointer-events-none z-10" />
          {eventLogs.map((log, i) => (
            <div key={i} className="flex gap-2">
              <span className="text-[#0066ff]">{new Date().getSeconds() - (i * 2)}s</span>
              <span className="truncate">{log}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
