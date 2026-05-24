import React, { useState, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';

import { StartupSequence } from './components/StartupSequence';
import { HudBar } from './components/HudBar';
import { DiagnosticsPanel } from './components/DiagnosticsPanel';
import { DataPanel } from './components/DataPanel';
import { ModuleNode } from './components/ModuleNode';
import { ReactorCore } from './components/ReactorCore';
import { BackgroundLayers } from './components/BackgroundLayers';

import { AboutModule } from './components/modules/AboutModule';
import { SkillsModule } from './components/modules/SkillsModule';
import { ProjectsModule } from './components/modules/ProjectsModule';
import { ExperienceModule } from './components/modules/ExperienceModule';
import { ResumeModule } from './components/modules/ResumeModule';
import { ContactModule } from './components/modules/ContactModule';

type ModuleType = 'ABOUT' | 'SKILLS' | 'PROJECTS' | 'EXPERIENCE' | 'RESUME' | 'CONTACT' | null;

export default function App() {
  const [isBooting, setIsBooting] = useState(true);
  const [activeModule, setActiveModule] = useState<ModuleType>(null);
  const [jarvisMsg, setJarvisMsg] = useState("AWAITING OPERATOR INPUT...");
  const [mousePos, setMousePos] = useState({ x: window.innerWidth / 2, y: window.innerHeight / 2 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  if (isBooting) {
    return <StartupSequence onComplete={() => setIsBooting(false)} />;
  }

  const handleModuleClick = (mod: ModuleType) => {
    if (activeModule === mod) {
      setActiveModule(null);
      setJarvisMsg("MODULE CLOSED. AWAITING INPUT...");
      return;
    }
    setActiveModule(mod);
    
    switch (mod) {
      case 'ABOUT': setJarvisMsg("ACCESSING OPERATOR PROFILE..."); break;
      case 'SKILLS': setJarvisMsg("DISPLAYING TECHNICAL CAPABILITIES..."); break;
      case 'PROJECTS': setJarvisMsg("ACCESSING MISSION FILES..."); break;
      case 'EXPERIENCE': setJarvisMsg("LOADING MISSION TIMELINE..."); break;
      case 'RESUME': setJarvisMsg("SECURE DOCUMENT ACCESS GRANTED."); break;
      case 'CONTACT': setJarvisMsg("COMMUNICATION SYSTEMS ONLINE."); break;
    }
  };

  const nodes = [
    { label: 'ABOUT', angle: -90 },
    { label: 'SKILLS', angle: -30 },
    { label: 'PROJECTS', angle: 30 },
    { label: 'EXPERIENCE', angle: 90 },
    { label: 'RESUME', angle: 150 },
    { label: 'CONTACT', angle: 210 },
  ];

  return (
    <div className="relative w-full h-screen overflow-hidden bg-black text-cyan-400 crt-flicker">
      <BackgroundLayers mouseX={mousePos.x} mouseY={mousePos.y} />
      
      <div className="scanlines z-10" />
      
      <div 
        className="pointer-events-none fixed inset-0 z-50 transition-opacity duration-300 mix-blend-screen"
        style={{
          background: `radial-gradient(800px circle at ${mousePos.x}px ${mousePos.y}px, rgba(0, 212, 255, 0.12), transparent 40%)`
        }}
      />

      <HudBar />
      <DiagnosticsPanel />
      <DataPanel />

      <div className="absolute inset-0 flex items-center justify-center z-20">
        
        {/* Central Reactor Core */}
        <div className={`transition-opacity duration-500 ${activeModule ? 'opacity-30' : 'opacity-100'}`}>
          <ReactorCore />
        </div>

        {/* Nodes */}
        {nodes.map(n => (
          <ModuleNode 
            key={n.label}
            label={n.label}
            angle={n.label === 'ABOUT' ? -90 : n.label === 'SKILLS' ? -30 : n.label === 'PROJECTS' ? 30 : n.label === 'EXPERIENCE' ? 90 : n.label === 'RESUME' ? 150 : 210}
            radius={window.innerWidth < 768 ? 160 : 320}
            isActive={activeModule === n.label}
            onClick={() => handleModuleClick(n.label as ModuleType)}
          />
        ))}

        {/* Active Module Panel */}
        <div className="absolute z-40 pointer-events-auto flex items-center justify-center w-full max-w-2xl px-4">
          <AnimatePresence mode="wait">
            {activeModule === 'ABOUT' && <AboutModule key="ABOUT" />}
            {activeModule === 'SKILLS' && <SkillsModule key="SKILLS" />}
            {activeModule === 'PROJECTS' && <ProjectsModule key="PROJECTS" />}
            {activeModule === 'EXPERIENCE' && <ExperienceModule key="EXPERIENCE" />}
            {activeModule === 'RESUME' && <ResumeModule key="RESUME" />}
            {activeModule === 'CONTACT' && <ContactModule key="CONTACT" />}
          </AnimatePresence>
        </div>
        
      </div>

      <div className="absolute bottom-16 left-1/2 -translate-x-1/2 font-mono text-xs text-[#00ffcc] tracking-[0.2em] animate-pulse glow-text text-center w-full z-40 pointer-events-none">
        {jarvisMsg}
      </div>

    </div>
  );
}
