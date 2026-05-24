import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Stars } from '@react-three/drei';
import { EffectComposer, Bloom } from '@react-three/postprocessing';
import * as THREE from 'three';

import { CosmicStar } from './CosmicStar';
import { Planet } from './Planet';
import { ModuleType } from '../App';

function CameraRig({ mousePos }: { mousePos: { x: number, y: number } }) {
  useFrame((state) => {
    state.camera.position.x = THREE.MathUtils.lerp(state.camera.position.x, mousePos.x * 4, 0.05);
    state.camera.position.y = THREE.MathUtils.lerp(state.camera.position.y, 15 - mousePos.y * 2, 0.05);
    state.camera.lookAt(0, 0, 0);
  });
  return null;
}

export function SolarSystem({ 
  mousePos, 
  activeModule, 
  onModuleClick 
}: { 
  mousePos: { x: number, y: number },
  activeModule: ModuleType,
  onModuleClick: (mod: ModuleType) => void
}) {
  const planets = [
    { name: 'ABOUT', orbitRadius: 8, size: 1.2, color: "#4488ff", orbitSpeed: 0.4 },
    { name: 'SKILLS', orbitRadius: 11, size: 1.0, color: "#00ffcc", orbitSpeed: 0.3 },
    { name: 'PROJECTS', orbitRadius: 14, size: 1.4, color: "#ff6644", orbitSpeed: 0.22 },
    { name: 'EXPERIENCE', orbitRadius: 17, size: 1.1, color: "#cc44ff", orbitSpeed: 0.17 },
    { name: 'RESUME', orbitRadius: 20, size: 0.9, color: "#ffcc00", orbitSpeed: 0.13 },
    { name: 'CONTACT', orbitRadius: 23, size: 1.0, color: "#44ffaa", orbitSpeed: 0.1 },
  ];

  return (
    <div className="fixed inset-0 z-[1]">
      <Canvas camera={{ position: [0, 15, 40], fov: 60 }} gl={{ alpha: true }} scene={{ background: null }}>
        <fog attach="fog" args={['#000010', 60, 200]} />
        <ambientLight intensity={0.1} />
        <Stars radius={200} depth={80} count={5000} factor={6} saturation={0.5} fade />
        
        <CosmicStar />
        
        {planets.map((p) => (
          <Planet 
            key={p.name}
            name={p.name}
            orbitRadius={p.orbitRadius}
            size={p.size}
            color={p.color}
            orbitSpeed={p.orbitSpeed}
            isActive={activeModule === p.name}
            onClick={() => onModuleClick(p.name as ModuleType)}
          />
        ))}

        <CameraRig mousePos={mousePos} />

        <EffectComposer>
          <Bloom luminanceThreshold={0.1} luminanceSmoothing={0.9} intensity={1.2} levels={8} mipmapBlur />
        </EffectComposer>
      </Canvas>
    </div>
  );
}
