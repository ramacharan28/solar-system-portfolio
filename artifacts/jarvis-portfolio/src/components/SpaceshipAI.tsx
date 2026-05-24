import { useState, useEffect } from 'react';
import { ModuleType } from '../App';

export function SpaceshipAI({ activeModule }: { activeModule: ModuleType | null }) {
  const [text, setText] = useState("");
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    if (activeModule) {
      setText(`Navigating to ${activeModule}...`);
      return;
    }

    const messages = [
      "Hii there, explorer.",
      "",
      "What do you want to see?",
      "",
      "Select a planet to navigate."
    ];

    if (phase >= messages.length) {
      setText("Select a planet to navigate.");
      return;
    }

    const currentMsg = messages[phase];
    
    if (currentMsg === "") {
      const timer = setTimeout(() => setPhase(p => p + 1), 800);
      return () => clearTimeout(timer);
    }

    let charIndex = 0;
    setText("");
    const typeInterval = setInterval(() => {
      if (charIndex <= currentMsg.length) {
        setText(currentMsg.slice(0, charIndex));
        charIndex++;
      } else {
        clearInterval(typeInterval);
        setTimeout(() => setPhase(p => p + 1), 1000);
      }
    }, 40);

    return () => clearInterval(typeInterval);
  }, [phase, activeModule]);

  return (
    <div className="fixed bottom-20 left-1/2 -translate-x-1/2 z-30 pointer-events-none">
      <div className="bg-[rgba(0,10,30,0.85)] border border-cyan-400/50 shadow-[0_0_15px_rgba(0,212,255,0.3)] px-6 py-3 rounded text-cyan-400 font-display tracking-widest text-center min-w-[300px]">
        {activeModule ? (
          <div className="flex flex-col items-center gap-2">
            <span className="animate-pulse glow-text">{activeModule} — ONLINE</span>
            <div className="w-full h-1 bg-cyan-900 rounded overflow-hidden">
              <div className="h-full bg-cyan-400 animate-[scan-sweep_2s_ease-in-out_infinite]" style={{ width: '100%' }} />
            </div>
          </div>
        ) : (
          <div className="glow-text">
            {text}<span className="animate-pulse">_</span>
          </div>
        )}
      </div>
    </div>
  );
}
