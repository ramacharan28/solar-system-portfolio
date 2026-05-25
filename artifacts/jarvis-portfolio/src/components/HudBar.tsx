import { useState, useEffect } from 'react';
import type { ModuleType } from '../App';
import { PLANETS, SECTION_LABELS } from '../config/planets';
import { useFluctuatingValue } from '../hooks/useFluctuatingValue';

const NAV_SECTIONS: { mod: NonNullable<ModuleType>; label: string }[] = [
  { mod: 'ABOUT', label: 'MERCURY · ABOUT' },
  { mod: 'SKILLS', label: 'VENUS · SKILLS' },
  { mod: 'PROJECTS', label: 'EARTH · PROJECTS' },
  { mod: 'EXPERIENCE', label: 'MARS · EXPERIENCE' },
  { mod: 'RESUME', label: 'JUPITER · RESUME' },
  { mod: 'CONTACT', label: 'NEPTUNE · CONTACT' },
];

interface HudBarProps {
  activeModule: ModuleType;
  onNavigate: (mod: ModuleType) => void;
}

export function HudBar({ activeModule, onNavigate }: HudBarProps) {
  // Fluctuating values for real-time telemetry diagnostics
  const stability = useFluctuatingValue(98.4, 0.4, 3000);
  const orbitalSync = useFluctuatingValue(99.1, 0.3, 2000);
  const neuralSync = useFluctuatingValue(98.8, 0.6, 4000);
  const power = useFluctuatingValue(100.0, 0.0, 5000);

  const [telemetryWaves, setTelemetryWaves] = useState([30, 60, 45, 80, 55, 70, 40, 65]);

  useEffect(() => {
    const interval = setInterval(() => {
      setTelemetryWaves((prev) => prev.map(() => 15 + Math.random() * 75));
    }, 180);
    return () => clearInterval(interval);
  }, []);

  const activePlanet = PLANETS.find((p) => p.section === activeModule);

  return (
    <>
      {/* 1. TOP HUD HEADER BAR */}
      <div className="fixed top-0 left-0 right-0 z-40 flex items-start justify-between px-6 pt-5 pointer-events-none select-none font-mono">
        {/* Top Left: Title & Logo */}
        <div className="flex flex-col border-l-2 border-cyan-500/50 pl-3">
          <span className="text-xl font-display font-black tracking-widest text-white glow-text leading-none">
            RAMA CHARAN
          </span>
          <span className="text-[8px] font-mono text-cyan-400/80 tracking-[0.42em] mt-1.5 uppercase">
            SOLAR NAVIGATION SYSTEM
          </span>
        </div>

        {/* Top Right: System Status Diagnostics */}
        <div className="glass-hud px-4 py-2.5 rounded border border-cyan-500/10 text-[9px] text-cyan-400 tracking-wider space-y-1">
          <div className="flex items-center justify-end gap-2 mb-1 border-b border-cyan-500/10 pb-1">
            <span className="text-emerald-400 font-bold">ONLINE</span>
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 shadow-[0_0_6px_#34d399] animate-pulse" />
          </div>
          <div>CORE_STB : {stability.toFixed(1)}%</div>
          <div>ORB_SYNC : {orbitalSync.toFixed(1)}%</div>
        </div>
      </div>

      {/* 2. BOTTOM FLIGHT COMMAND HUB */}
      <div
        className="fixed bottom-0 left-0 right-0 z-40 px-6 py-4 font-mono select-none"
        style={{
          background: 'linear-gradient(to top, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.7) 100%)',
          borderTop: '1px solid rgba(0, 212, 255, 0.15)',
          backdropFilter: 'blur(12px)',
        }}
      >
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 max-w-[100vw]">
          
          {/* Bottom Left: Power & Diagnostics waves */}
          <div className="flex items-center gap-4 text-[9px] text-cyan-400 min-w-[180px]">
            {/* Visualizer telemetry bars */}
            <div className="flex items-end gap-[1.5px]" style={{ height: '14px' }}>
              {telemetryWaves.map((h, i) => (
                <div
                  key={i}
                  style={{
                    width: '2px',
                    height: `${h}%`,
                    backgroundColor: '#00d4ff',
                    boxShadow: '0 0 3px rgba(0,212,255,0.4)',
                    transition: 'height 0.18s ease',
                  }}
                />
              ))}
            </div>
            {/* Power diagnostics */}
            <div className="space-y-0.5">
              <div className="flex items-center gap-1.5">
                <span>WARP_PWR</span>
                <span className="font-bold text-white">{Math.round(power)}%</span>
              </div>
              <div className="w-24 h-1 border border-cyan-500/20 rounded-sm overflow-hidden bg-black/50">
                <div
                  className="h-full bg-gradient-to-r from-blue-600 to-cyan-400"
                  style={{ width: `${power}%` }}
                />
              </div>
            </div>
          </div>

          {/* Bottom Center: Interactive Flight Deck (Warp Selectors) */}
          <div className="flex flex-col items-center gap-1.5 flex-1 max-w-2xl">
            {/* Telemetry Status Line */}
            <div className="flex items-center gap-2 text-[9px] tracking-[0.2em] font-display">
              {activeModule ? (
                <>
                  <span className="text-[#00ffcc] glow-text animate-pulse">WARP LOCKED</span>
                  <span className="text-cyan-400/40">·</span>
                  <span className="text-white font-bold">{activePlanet?.displayName}</span>
                  <span className="text-cyan-400/40">·</span>
                  <span className="text-cyan-400">{SECTION_LABELS[activeModule].toUpperCase()}</span>
                </>
              ) : (
                <span className="text-cyan-400/60 uppercase">WARP DRIVE DISENGAGED · SELECT PLANETARY DESTINATION</span>
              )}
            </div>

            {/* Quick warp flight buttons */}
            <div className="flex flex-wrap justify-center gap-1.5">
              {NAV_SECTIONS.map(({ mod, label }) => (
                <button
                  key={mod}
                  type="button"
                  onClick={() => onNavigate(mod)}
                  className="hud-nav-btn text-[8px] py-1 px-2.5 tracking-widest font-display font-medium rounded border border-cyan-500/20 bg-black/40 hover:bg-cyan-500/10 hover:border-cyan-500/60 transition-all cursor-pointer"
                  data-active={activeModule === mod}
                  aria-pressed={activeModule === mod}
                >
                  {label}
                </button>
              ))}

              {/* De-select target button to return ship to solar overview */}
              {activeModule && (
                <button
                  type="button"
                  onClick={() => onNavigate(null)}
                  className="text-[8px] py-1 px-3 tracking-widest font-display font-bold border border-rose-500/30 bg-rose-950/20 text-rose-400 hover:bg-rose-500/20 hover:text-white transition-all rounded cursor-pointer"
                  aria-label="Disengage Warp"
                >
                  DISENGAGE WARP
                </button>
              )}
            </div>
          </div>

          {/* Bottom Right: Neural Telemetry */}
          <div className="text-right text-[9px] text-cyan-400 tracking-wider min-w-[150px] space-y-0.5">
            <div>NEURAL_SYNC : {neuralSync.toFixed(1)}%</div>
            <div className="text-[7px] text-cyan-500/50 uppercase">AUTO_CALIBRATION :: STANDBY</div>
          </div>
        </div>
      </div>
    </>
  );
}
