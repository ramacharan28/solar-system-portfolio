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
  initialAngle: number;
}

function CameraRig({
  mousePos,
  activeModule,
  planetPositionsRef,
}: {
  mousePos: { x: number; y: number };
  activeModule: ModuleType;
  planetPositionsRef: React.MutableRefObject<Record<string, THREE.Vector3>>;
}) {
  useFrame((state) => {
    if (activeModule && planetPositionsRef.current[activeModule]) {
      const target = planetPositionsRef.current[activeModule];
      state.camera.position.x = THREE.MathUtils.lerp(state.camera.position.x, target.x * 0.6, 0.04);
      state.camera.position.y = THREE.MathUtils.lerp(state.camera.position.y, 30, 0.04);
      state.camera.position.z = THREE.MathUtils.lerp(state.camera.position.z, target.z + 18, 0.04);
      state.camera.lookAt(target.x * 0.4, 0, target.z * 0.3);
    } else {
      state.camera.position.x = THREE.MathUtils.lerp(state.camera.position.x, mousePos.x * 3, 0.04);
      state.camera.position.y = THREE.MathUtils.lerp(state.camera.position.y, 50, 0.03);
      state.camera.position.z = THREE.MathUtils.lerp(state.camera.position.z, 28, 0.04);
      state.camera.lookAt(mousePos.x * 1.5, 0, 0);
    }
  });
  return null;
}

export function SolarSystem({
  mousePos,
  activeModule,
  onModuleClick,
}: {
  mousePos: { x: number; y: number };
  activeModule: ModuleType;
  onModuleClick: (mod: ModuleType) => void;
}) {
  // Planets positioned to match the reference image
  // angle=0 → right, angle=π → left, angle=π/2 → bottom, angle=3π/2 → top
  // (from camera perspective above)
  const planets: PlanetConfig[] = [
    {
      name: 'ABOUT',
      orbitRadius: 9,
      size: 1.35,
      color: '#4477ff',
      orbitColor: '#88aaff',
      planetType: 'earth',
      orbitSpeed: 0.08,
      initialAngle: 3.84, // upper-left (220°)
    },
    {
      name: 'SKILLS',
      orbitRadius: 12,
      size: 1.15,
      color: '#aabbdd',
      orbitColor: '#aabbdd',
      planetType: 'ice',
      orbitSpeed: 0.065,
      initialAngle: 3.14, // left (180°)
    },
    {
      name: 'PROJECTS',
      orbitRadius: 10,
      size: 1.25,
      color: '#ff5533',
      orbitColor: '#ff7755',
      planetType: 'volcanic',
      orbitSpeed: 0.072,
      initialAngle: 5.59, // upper-right (320°)
    },
    {
      name: 'EXPERIENCE',
      orbitRadius: 14,
      size: 1.45,
      color: '#cc8833',
      orbitColor: '#ddaa55',
      planetType: 'gas',
      orbitSpeed: 0.055,
      initialAngle: 0.0, // right (0°)
    },
    {
      name: 'RESUME',
      orbitRadius: 16,
      size: 1.2,
      color: '#889999',
      orbitColor: '#aabbcc',
      planetType: 'dark',
      orbitSpeed: 0.045,
      initialAngle: 2.27, // lower-left (130°)
    },
    {
      name: 'CONTACT',
      orbitRadius: 18,
      size: 1.4,
      color: '#ddbb66',
      orbitColor: '#eedd88',
      planetType: 'ringed',
      orbitSpeed: 0.038,
      initialAngle: 0.87, // lower-right (50°)
    },
  ];

  const planetPositionsRef = useRef<Record<string, THREE.Vector3>>({});

  return (
    <div className="fixed inset-0 z-[1]">
      <Canvas
        camera={{ position: [0, 50, 28], fov: 55 }}
        gl={{ alpha: true, antialias: true }}
        scene={{ background: null }}
      >
        <fog attach="fog" args={['#000008', 80, 260]} />
        <ambientLight intensity={0.08} />

        {/* Dense starfield */}
        <Stars radius={200} depth={100} count={10000} factor={7} saturation={0.4} fade speed={0.5} />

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
            initialAngle={p.initialAngle}
            isActive={activeModule === p.name}
            isTarget={activeModule === p.name}
            onClick={() => onModuleClick(p.name as ModuleType)}
            reportPosition={(pos: THREE.Vector3) => {
              planetPositionsRef.current[p.name] = pos;
            }}
          />
        ))}

        <CameraRig
          mousePos={mousePos}
          activeModule={activeModule}
          planetPositionsRef={planetPositionsRef}
        />

        <EffectComposer>
          <Bloom
            luminanceThreshold={0.08}
            luminanceSmoothing={0.85}
            intensity={1.8}
            levels={7}
            mipmapBlur
          />
        </EffectComposer>
      </Canvas>
    </div>
  );
}
