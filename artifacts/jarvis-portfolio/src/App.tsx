import { useState, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';

import { StartupSequence } from './components/StartupSequence';
import { HudBar } from './components/HudBar';
import { DiagnosticsPanel } from './components/DiagnosticsPanel';
import { DataPanel } from './components/DataPanel';
import { SpaceBackground } from './components/SpaceBackground';
import { SolarSystem } from './components/SolarSystem';

import { AboutModule } from './components/modules/AboutModule';
import { SkillsModule } from './components/modules/SkillsModule';
import { ProjectsModule } from './components/modules/ProjectsModule';
import { ExperienceModule } from './components/modules/ExperienceModule';
import { ResumeModule } from './components/modules/ResumeModule';
import { ContactModule } from './components/modules/ContactModule';

export type ModuleType = 'ABOUT' | 'SKILLS' | 'PROJECTS' | 'EXPERIENCE' | 'RESUME' | 'CONTACT' | null;

export default function App() {
  const [isBooting, setIsBooting] = useState(true);
  const [activeModule, setActiveModule] = useState<ModuleType>(null);
  const [jarvisMsg, setJarvisMsg] = useState("AWAITING OPERATOR INPUT...");
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ 
        x: (e.clientX / window.innerWidth) * 2 - 1, 
        y: -(e.clientY / window.innerHeight) * 2 + 1 
      });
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
      case 'ABOUT': setJarvisMsg("ACCESSING COSMIC PROFILE..."); break;
      case 'SKILLS': setJarvisMsg("DISPLAYING TECHNICAL CAPABILITIES..."); break;
      case 'PROJECTS': setJarvisMsg("ACCESSING PROJECT ARCHIVES..."); break;
      case 'EXPERIENCE': setJarvisMsg("LOADING MISSION TIMELINE..."); break;
      case 'RESUME': setJarvisMsg("SECURE DOCUMENT ACCESS GRANTED."); break;
      case 'CONTACT': setJarvisMsg("COMMUNICATION SYSTEMS ONLINE."); break;
    }
  };

  return (
    <div className="relative w-full h-screen overflow-hidden bg-black text-cyan-400 crt-flicker">
      <SpaceBackground />
      <SolarSystem mousePos={mousePos} activeModule={activeModule} onModuleClick={handleModuleClick} />
      
      <div className="scanlines z-[50]" />
      
      <div className="z-[10] relative">
        <HudBar />
        <DiagnosticsPanel />
        <DataPanel />
      </div>

      <div className="absolute inset-0 flex items-center justify-center z-[50] pointer-events-none">
        {/* Active Module Panel */}
        <div className="pointer-events-auto flex items-center justify-center w-full max-w-2xl px-4 mt-20">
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

      <div className="absolute bottom-16 left-1/2 -translate-x-1/2 font-mono text-xs text-[#00ffcc] tracking-[0.2em] animate-pulse glow-text text-center w-full z-[40] pointer-events-none">
        {jarvisMsg}
      </div>
    </div>
  );
}
