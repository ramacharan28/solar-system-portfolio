import { useState, useEffect } from 'react';
import { useFluctuatingValue } from '../hooks/useFluctuatingValue';

export function HudBar() {
  const [time, setTime] = useState(new Date().toLocaleTimeString());
  const starCoreStability = useFluctuatingValue(97.5, 0.8, 3000);
  const orbitalSync = useFluctuatingValue(96.7, 1.2, 2500);
  const neuralSync = useFluctuatingValue(98.6, 0.6, 4000);
  const power = useFluctuatingValue(100, 0, 5000);

  const [waveHeights, setWaveHeights] = useState([40, 70, 55, 85, 50, 65, 45, 75]);

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date().toLocaleTimeString()), 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const wave = setInterval(() => {
      setWaveHeights(prev => prev.map(() => 20 + Math.random() * 70));
    }, 180);
    return () => clearInterval(wave);
  }, []);

  return (
    <>
      {/* ── TOP BAR ── */}
      <div className="fixed top-0 left-0 right-0 z-40 flex items-start justify-between px-5 pt-3 pointer-events-none">

        {/* Top-left: branding */}
        <div className="flex flex-col">
          <span style={{
            fontFamily: 'Orbitron, sans-serif',
            fontSize: '22px',
            fontWeight: 700,
            color: '#ffffff',
            letterSpacing: '0.15em',
            textShadow: '0 0 12px rgba(0,212,255,0.6), 0 0 24px rgba(0,212,255,0.3)',
            lineHeight: 1.1,
          }}>
            RAMA CHARAN
          </span>
          <span style={{
            fontFamily: 'Orbitron, sans-serif',
            fontSize: '10px',
            color: '#00d4ff',
            letterSpacing: '0.3em',
            textShadow: '0 0 8px #00d4ff',
            marginTop: '2px',
          }}>
            — SOLAR NAVIGATION —
          </span>
        </div>

        {/* Top-right: status */}
        <div style={{
          fontFamily: 'Orbitron, sans-serif',
          fontSize: '10px',
          color: '#00d4ff',
          textAlign: 'right',
          lineHeight: 1.8,
          textShadow: '0 0 6px rgba(0,212,255,0.5)',
        }}>
          <div className="flex items-center justify-end gap-2">
            <span style={{ color: '#88ff88', textShadow: '0 0 8px #00ff44' }}>ONLINE</span>
            <div style={{
              width: 8, height: 8, borderRadius: '50%',
              background: '#00ff44',
              boxShadow: '0 0 8px #00ff44',
              animation: 'pulse 2s infinite',
            }} />
          </div>
          <div>STAR CORE STABILITY : {starCoreStability.toFixed(1)}%</div>
          <div>ORBITAL SYNC : {orbitalSync.toFixed(1)}%</div>
        </div>
      </div>

      {/* ── BOTTOM BAR ── */}
      <div
        className="fixed bottom-0 left-0 right-0 z-40 flex items-center justify-between px-5 py-2"
        style={{
          background: 'linear-gradient(to top, rgba(0,5,20,0.95), rgba(0,5,20,0.6))',
          borderTop: '1px solid rgba(0,212,255,0.2)',
          backdropFilter: 'blur(4px)',
        }}
      >
        {/* Left: systems */}
        <div style={{ fontFamily: 'Orbitron, sans-serif', fontSize: '10px', color: '#00d4ff' }}>
          <div className="flex items-center gap-3 mb-1">
            {/* Mini waveform */}
            <div className="flex items-end gap-[2px]" style={{ height: 16 }}>
              {waveHeights.map((h, i) => (
                <div
                  key={i}
                  style={{
                    width: 2,
                    height: `${h}%`,
                    background: '#00d4ff',
                    boxShadow: '0 0 4px #00d4ff',
                    transition: 'height 0.18s ease',
                  }}
                />
              ))}
            </div>
            <div className="flex items-center gap-1">
              <div style={{
                width: 6, height: 6, borderRadius: '50%',
                background: '#00ff44',
                boxShadow: '0 0 6px #00ff44',
              }} />
              <span style={{ color: '#aaffaa' }}>SYSTEMS: ACTIVE</span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span>POWER: {Math.round(power)}%</span>
            <div style={{
              width: 48, height: 8,
              border: '1px solid #00d4ff',
              borderRadius: 2,
              overflow: 'hidden',
              boxShadow: '0 0 4px rgba(0,212,255,0.3)',
            }}>
              <div style={{
                width: `${power}%`,
                height: '100%',
                background: 'linear-gradient(to right, #0044ff, #00d4ff)',
              }} />
            </div>
          </div>
        </div>

        {/* Center: warp button */}
        <div style={{
          fontFamily: 'Orbitron, sans-serif',
          fontSize: '12px',
          color: '#00d4ff',
          textShadow: '0 0 8px #00d4ff, 0 0 16px rgba(0,212,255,0.5)',
          letterSpacing: '0.2em',
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
        }}>
          <span style={{ color: 'rgba(0,212,255,0.6)', fontSize: '16px' }}>◀◀</span>
          SELECT A PLANET TO ENGAGE WARP
          <span style={{ color: 'rgba(0,212,255,0.6)', fontSize: '16px' }}>▶▶</span>
        </div>

        {/* Right: neural sync */}
        <div style={{
          fontFamily: 'Orbitron, sans-serif',
          fontSize: '10px',
          color: '#00d4ff',
          textAlign: 'right',
          textShadow: '0 0 6px rgba(0,212,255,0.5)',
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
        }}>
          <span>NEURAL SYNC : {neuralSync.toFixed(1)}%</span>
          <span style={{ fontSize: '16px' }}>🌐</span>
        </div>
      </div>
    </>
  );
}
