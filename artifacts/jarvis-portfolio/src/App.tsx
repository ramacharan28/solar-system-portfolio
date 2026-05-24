import { useState, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';

import { StartupSequence } from './components/StartupSequence';
import { HudBar } from './components/HudBar';
import { SolarSystem } from './components/SolarSystem';
import { SpaceshipAI } from './components/SpaceshipAI';
import { WebGLErrorBoundary } from './components/WebGLErrorBoundary';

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
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({
        x: (e.clientX / window.innerWidth) * 2 - 1,
        y: -(e.clientY / window.innerHeight) * 2 + 1,
      });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  if (isBooting) {
    return <StartupSequence onComplete={() => setIsBooting(false)} />;
  }

  const handleModuleClick = (mod: ModuleType) => {
    setActiveModule(prev => (prev === mod ? null : mod));
  };

  return (
    <div className="relative w-full h-screen overflow-hidden bg-black text-cyan-400">
      {/* Deep space background */}
      <div className="fixed inset-0 z-0" style={{
        background: `
          radial-gradient(ellipse 60% 50% at 15% 20%, rgba(20,40,120,0.55) 0%, transparent 70%),
          radial-gradient(ellipse 40% 60% at 85% 15%, rgba(60,20,100,0.45) 0%, transparent 65%),
          radial-gradient(ellipse 50% 40% at 90% 50%, rgba(120,50,10,0.35) 0%, transparent 60%),
          radial-gradient(ellipse 30% 40% at 10% 80%, rgba(10,30,80,0.4) 0%, transparent 60%),
          radial-gradient(ellipse 100% 100% at 50% 50%, rgba(0,5,25,1) 0%, rgba(0,0,8,1) 100%)
        `,
      }} />

      {/* Spiral galaxy (top-right) */}
      <div className="fixed z-0 pointer-events-none" style={{
        top: '-5%', right: '-5%',
        width: '28%',
        height: '28%',
        background: 'radial-gradient(ellipse at 50% 50%, rgba(100,60,180,0.35) 0%, rgba(60,30,120,0.2) 30%, transparent 70%)',
        borderRadius: '50%',
        transform: 'rotate(-20deg)',
        filter: 'blur(2px)',
      }} />
      <div className="fixed z-0 pointer-events-none" style={{
        top: '1%', right: '1%',
        width: '18%',
        height: '18%',
        background: 'radial-gradient(ellipse at 45% 45%, rgba(140,80,220,0.25) 0%, rgba(80,40,160,0.15) 40%, transparent 70%)',
        borderRadius: '50%',
        transform: 'rotate(15deg)',
        filter: 'blur(1px)',
      }} />

      {/* Blue nebula (top-left) */}
      <div className="fixed z-0 pointer-events-none" style={{
        top: '-8%', left: '-8%',
        width: '35%',
        height: '40%',
        background: 'radial-gradient(ellipse at 60% 40%, rgba(20,80,200,0.4) 0%, rgba(10,40,140,0.25) 40%, transparent 70%)',
        filter: 'blur(3px)',
        transform: 'rotate(10deg)',
      }} />

      {/* Orange fire nebula (right side) */}
      <div className="fixed z-0 pointer-events-none" style={{
        top: '15%', right: '-5%',
        width: '25%',
        height: '50%',
        background: 'radial-gradient(ellipse at 40% 50%, rgba(180,80,10,0.3) 0%, rgba(120,50,5,0.18) 50%, transparent 75%)',
        filter: 'blur(4px)',
      }} />

      {/* Subtle scanlines */}
      <div className="scanlines z-[5]" />

      {/* 3D Solar system canvas */}
      <WebGLErrorBoundary>
        <SolarSystem mousePos={mousePos} activeModule={activeModule} onModuleClick={handleModuleClick} />
      </WebGLErrorBoundary>

      {/* HUD overlay */}
      <HudBar />

      {/* AI panel (top-center) */}
      <SpaceshipAI activeModule={activeModule} />

      {/* Module content panel (center screen) */}
      <div className="fixed inset-0 flex items-center justify-center z-[50] pointer-events-none">
        <div className="pointer-events-auto w-full max-w-2xl px-4" style={{ marginTop: '80px' }}>
          <AnimatePresence mode="wait">
            {activeModule === 'ABOUT'      && <AboutModule      key="ABOUT" />}
            {activeModule === 'SKILLS'     && <SkillsModule     key="SKILLS" />}
            {activeModule === 'PROJECTS'   && <ProjectsModule   key="PROJECTS" />}
            {activeModule === 'EXPERIENCE' && <ExperienceModule key="EXPERIENCE" />}
            {activeModule === 'RESUME'     && <ResumeModule     key="RESUME" />}
            {activeModule === 'CONTACT'    && <ContactModule    key="CONTACT" />}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
