import { useState, useEffect, useCallback } from 'react';
import { AnimatePresence } from 'framer-motion';

import { HudBar } from './components/HudBar';
import { SolarSystem } from './components/SolarSystem';
import { SpaceBackdrop } from './components/SpaceBackdrop';
import { WebGLErrorBoundary } from './components/WebGLErrorBoundary';

import { AboutModule } from './components/modules/AboutModule';
import { SkillsModule } from './components/modules/SkillsModule';
import { ProjectsModule } from './components/modules/ProjectsModule';
import { ExperienceModule } from './components/modules/ExperienceModule';
import { ResumeModule } from './components/modules/ResumeModule';
import { ContactModule } from './components/modules/ContactModule';

export type ModuleType =
  | 'ABOUT'
  | 'SKILLS'
  | 'PROJECTS'
  | 'EXPERIENCE'
  | 'RESUME'
  | 'CONTACT'
  | null;

export default function App() {
  const [activeModule, setActiveModule] = useState<ModuleType>(null);
  const [visibleModule, setVisibleModule] = useState<ModuleType>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({
        x: (e.clientX / window.innerWidth) * 2 - 1,
        y: -(e.clientY / window.innerHeight) * 2 + 1,
      });
    };
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Delay panel visibility until spaceship warp arrives at the target planet
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | null = null;
    if (activeModule) {
      timer = setTimeout(() => {
        setVisibleModule(activeModule);
      }, 750); // Matches the warp time in CameraAndShipRig
    } else {
      setVisibleModule(null);
    }
    return () => {
      if (timer) clearTimeout(timer);
    };
  }, [activeModule]);

  const handleModuleClick = useCallback((mod: ModuleType) => {
    setActiveModule((prev) => (prev === mod ? null : mod));
  }, []);

  return (
    <div className="relative w-full h-screen overflow-hidden bg-black text-cyan-400">
      <SpaceBackdrop mouseX={mousePos.x} mouseY={mousePos.y} />

      <div className="scanlines z-[6]" />

      <WebGLErrorBoundary>
        <SolarSystem
          mousePos={mousePos}
          activeModule={activeModule}
          onModuleClick={handleModuleClick}
        />
      </WebGLErrorBoundary>

      <HudBar activeModule={activeModule} onNavigate={handleModuleClick} />

      <div className="fixed inset-0 flex items-center justify-center z-[50] pointer-events-none">
        <div className="pointer-events-auto w-full max-w-2xl px-4" style={{ marginTop: '72px' }}>
          <AnimatePresence mode="wait">
            {visibleModule === 'ABOUT' && <AboutModule key="ABOUT" />}
            {visibleModule === 'SKILLS' && <SkillsModule key="SKILLS" />}
            {visibleModule === 'PROJECTS' && <ProjectsModule key="PROJECTS" />}
            {visibleModule === 'EXPERIENCE' && <ExperienceModule key="EXPERIENCE" />}
            {visibleModule === 'RESUME' && <ResumeModule key="RESUME" />}
            {visibleModule === 'CONTACT' && <ContactModule key="CONTACT" />}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
