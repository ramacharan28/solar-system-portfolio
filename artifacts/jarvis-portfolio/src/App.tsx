import { useState, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';

import { StartupSequence } from './components/StartupSequence';
import { HudBar } from './components/HudBar';
import { DiagnosticsPanel } from './components/DiagnosticsPanel';
import { DataPanel } from './components/DataPanel';
import { SpaceBackground } from './components/SpaceBackground';
import { SolarSystem } from './components/SolarSystem';
import { SpaceshipAI } from './components/SpaceshipAI';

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
      <div className="fixed inset-0 z-0 bg-[#000510] overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,10,40,0.8)_0%,rgba(0,0,10,1)_100%)]" />
        <div className="absolute inset-0 hologram-grid opacity-30" />
      </div>
      <SolarSystem mousePos={mousePos} activeModule={activeModule} onModuleClick={handleModuleClick} />
      
      <div className="scanlines z-[50]" />
      
      <div className="z-[10] relative">
        <HudBar />
        <DiagnosticsPanel />
        <DataPanel />
      </div>

      <SpaceshipAI activeModule={activeModule} />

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

    </div>
  );
}
