import { useState, useEffect } from 'react';
import { ModuleType } from '../App';

export function SpaceshipAI({ activeModule }: { activeModule: ModuleType | null }) {
  const [lines, setLines] = useState<string[]>([]);
  const [currentLine, setCurrentLine] = useState('');
  const [phase, setPhase] = useState(0);
  const [done, setDone] = useState(false);

  const messages = [
    "Hii there, explorer.",
    "What do you want to see?",
    "Select a planet to navigate.",
  ];

  useEffect(() => {
    if (activeModule) return;
    if (done) return;
    if (phase >= messages.length) {
      setDone(true);
      return;
    }

    const msg = messages[phase];
    let i = 0;
    setCurrentLine('');

    const interval = setInterval(() => {
      if (i <= msg.length) {
        setCurrentLine(msg.slice(0, i));
        i++;
      } else {
        clearInterval(interval);
        setTimeout(() => {
          setLines(prev => [...prev, msg]);
          setCurrentLine('');
          setPhase(p => p + 1);
        }, 900);
      }
    }, 38);

    return () => clearInterval(interval);
  }, [phase, activeModule, done]);

  const cornerStyle: React.CSSProperties = {
    position: 'absolute',
    width: 12,
    height: 12,
    borderColor: '#00d4ff',
    borderStyle: 'solid',
    boxShadow: '0 0 6px #00d4ff',
  };

  return (
    <div
      style={{
        position: 'fixed',
        top: 56,
        left: '50%',
        transform: 'translateX(-50%)',
        zIndex: 35,
        pointerEvents: 'none',
        minWidth: 320,
        maxWidth: 480,
      }}
    >
      <div style={{ position: 'relative', padding: '16px 28px' }}>
        {/* Corner brackets */}
        <div style={{ ...cornerStyle, top: 0, left: 0, borderWidth: '2px 0 0 2px' }} />
        <div style={{ ...cornerStyle, top: 0, right: 0, borderWidth: '2px 2px 0 0' }} />
        <div style={{ ...cornerStyle, bottom: 0, left: 0, borderWidth: '0 0 2px 2px' }} />
        <div style={{ ...cornerStyle, bottom: 0, right: 0, borderWidth: '0 2px 2px 0' }} />

        {/* Panel background */}
        <div style={{
          position: 'absolute', inset: 0,
          background: 'rgba(0, 8, 30, 0.7)',
          backdropFilter: 'blur(8px)',
        }} />

        {/* Content */}
        <div style={{
          position: 'relative',
          fontFamily: 'Orbitron, sans-serif',
          textAlign: 'center',
          lineHeight: 1.8,
        }}>
          {activeModule ? (
            <div>
              <div style={{ color: '#00ffcc', fontSize: '11px', letterSpacing: '0.2em', textShadow: '0 0 8px #00ffcc' }}>
                NAVIGATING TO
              </div>
              <div style={{ color: '#ffffff', fontSize: '14px', fontWeight: 700, letterSpacing: '0.3em', textShadow: '0 0 12px #00d4ff' }}>
                {activeModule}
              </div>
              <div style={{
                marginTop: 8,
                height: 2,
                background: 'linear-gradient(to right, transparent, #00d4ff, transparent)',
                animation: 'warp-scan 1.5s ease-in-out infinite',
              }} />
            </div>
          ) : (
            <div>
              {lines.map((line, i) => (
                <div
                  key={i}
                  style={{
                    color: i === 1 ? '#ffffff' : '#00d4ff',
                    fontSize: i === 1 ? '15px' : '11px',
                    fontWeight: i === 1 ? 700 : 400,
                    letterSpacing: '0.15em',
                    textShadow: i === 1
                      ? '0 0 12px rgba(255,255,255,0.8)'
                      : '0 0 8px rgba(0,212,255,0.8)',
                  }}
                >
                  {line}
                </div>
              ))}
              {currentLine !== '' && (
                <div style={{
                  color: phase === 1 ? '#ffffff' : '#00d4ff',
                  fontSize: phase === 1 ? '15px' : '11px',
                  fontWeight: phase === 1 ? 700 : 400,
                  letterSpacing: '0.15em',
                  textShadow: phase === 1
                    ? '0 0 12px rgba(255,255,255,0.8)'
                    : '0 0 8px rgba(0,212,255,0.8)',
                }}>
                  {currentLine}<span style={{ opacity: 0.7 }}>|</span>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
