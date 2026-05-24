import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Stars } from '@react-three/drei';
import { EffectComposer, Bloom } from '@react-three/postprocessing';
import * as THREE from 'three';

import { CosmicStar } from './CosmicStar';
import { Planet } from './Planet';
import { ModuleType } from '../App';
import { Nebula } from './Nebula';
import { Spaceship } from './Spaceship';
import { PlanetType } from './PlanetTextures';

interface PlanetConfig {
  name: string;
  orbitRadius: number;
  size: number;
  color: string;
  orbitColor: string;
  planetType: PlanetType;
  orbitSpeed: number;
}

function CameraRig({ mousePos, activeModule, planetPositionsRef }: { mousePos: { x: number, y: number }, activeModule: ModuleType, planetPositionsRef: React.MutableRefObject<Record<string, THREE.Vector3>> }) {
  useFrame((state) => {
    if (activeModule && planetPositionsRef.current[activeModule]) {
      const target = planetPositionsRef.current[activeModule];
      state.camera.position.x = THREE.MathUtils.lerp(state.camera.position.x, target.x * 0.7, 0.05);
      state.camera.position.y = THREE.MathUtils.lerp(state.camera.position.y, target.y + 8, 0.05);
      state.camera.position.z = THREE.MathUtils.lerp(state.camera.position.z, target.z + 12, 0.05);
      
      // Look slightly below the planet to keep it centered while camera is above
      const lookTarget = new THREE.Vector3(target.x, target.y - 2, target.z);
      const currentLookAt = new THREE.Vector3(0, 0, -1).applyQuaternion(state.camera.quaternion);
      currentLookAt.lerp(lookTarget.clone().sub(state.camera.position).normalize(), 0.05);
      state.camera.lookAt(state.camera.position.clone().add(currentLookAt));
    } else {
      state.camera.position.x = THREE.MathUtils.lerp(state.camera.position.x, mousePos.x * 4, 0.05);
      state.camera.position.y = THREE.MathUtils.lerp(state.camera.position.y, 15 - mousePos.y * 2, 0.05);
      state.camera.position.z = THREE.MathUtils.lerp(state.camera.position.z, 40, 0.05);
      
      const currentLookAt = new THREE.Vector3(0, 0, -1).applyQuaternion(state.camera.quaternion);
      currentLookAt.lerp(new THREE.Vector3(0, 0, 0).sub(state.camera.position).normalize(), 0.05);
      state.camera.lookAt(state.camera.position.clone().add(currentLookAt));
    }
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
  const planets: PlanetConfig[] = [
    { name: 'ABOUT',      orbitRadius: 8,  size: 1.2, color: "#4488ff", orbitColor: "#4488ff", planetType: 'earth',    orbitSpeed: 0.4  },
    { name: 'SKILLS',     orbitRadius: 11, size: 1.1, color: "#cc9944", orbitColor: "#cc9944", planetType: 'gas',      orbitSpeed: 0.3  },
    { name: 'PROJECTS',   orbitRadius: 14, size: 1.4, color: "#ff4400", orbitColor: "#ff4400", planetType: 'volcanic', orbitSpeed: 0.22 },
    { name: 'EXPERIENCE', orbitRadius: 17, size: 1.1, color: "#aaddff", orbitColor: "#aaddff", planetType: 'ice',      orbitSpeed: 0.17 },
    { name: 'RESUME',     orbitRadius: 20, size: 1.3, color: "#ddbb66", orbitColor: "#ddbb66", planetType: 'ringed',   orbitSpeed: 0.13 },
    { name: 'CONTACT',    orbitRadius: 23, size: 1.0, color: "#9922ff", orbitColor: "#9922ff", planetType: 'dark',     orbitSpeed: 0.1  },
  ];

  const planetPositionsRef = useRef<Record<string, THREE.Vector3>>({});

  return (
    <div className="fixed inset-0 z-[1]">
      <Canvas camera={{ position: [0, 15, 40], fov: 60 }} gl={{ alpha: true }} scene={{ background: null }}>
        <fog attach="fog" args={['#000010', 60, 200]} />
        <ambientLight intensity={0.1} />
        <Stars radius={200} depth={80} count={8000} factor={8} saturation={0.5} fade />
        
        <Nebula />
        <Spaceship />
        <CosmicStar />
        
        {planets.map((p) => (
          <Planet 
            key={p.name}
            name={p.name}
            orbitRadius={p.orbitRadius}
            size={p.size}
            color={p.color}
            orbitColor={p.orbitColor}
            planetType={p.planetType}
            orbitSpeed={p.orbitSpeed}
            isActive={activeModule === p.name}
            isTarget={activeModule === p.name}
            onClick={() => onModuleClick(p.name as ModuleType)}
            reportPosition={(pos: THREE.Vector3) => {
              planetPositionsRef.current[p.name] = pos;
            }}
          />
        ))}

        <CameraRig mousePos={mousePos} activeModule={activeModule} planetPositionsRef={planetPositionsRef} />

        <EffectComposer>
          <Bloom luminanceThreshold={0.05} luminanceSmoothing={0.9} intensity={2.0} levels={8} mipmapBlur />
        </EffectComposer>
      </Canvas>
    </div>
  );
}
