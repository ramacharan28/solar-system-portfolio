import { useRef, useState, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Stars } from '@react-three/drei';
import { EffectComposer, Bloom } from '@react-three/postprocessing';
import * as THREE from 'three';

import { CosmicStar } from './CosmicStar';
import { Planet } from './Planet';
import { Spaceship } from './Spaceship';
import type { ModuleType } from '../App';
import { Nebula } from './Nebula';
import { PLANETS } from '../config/planets';
import { useReducedMotion3D } from '../hooks/useReducedMotion3D';

function CameraAndShipRig({
  mousePos,
  activeModule,
  planetPositionsRef,
  isWarping,
  setIsWarping,
}: {
  mousePos: { x: number; y: number };
  activeModule: ModuleType;
  planetPositionsRef: React.MutableRefObject<Record<string, THREE.Vector3>>;
  isWarping: boolean;
  setIsWarping: (w: boolean) => void;
}) {
  const shipRef = useRef<THREE.Group>(null);
  
  const shipPos = useRef(new THREE.Vector3(0, -1.5, 16));
  const prevShipPos = useRef(new THREE.Vector3(0, -1.5, 16));
  const warpProgress = useRef(1.0);
  const activeModulePrev = useRef<ModuleType>(null);

  // Trigger warp when module target changes
  useEffect(() => {
    if (activeModule !== activeModulePrev.current) {
      prevShipPos.current.copy(shipPos.current);
      warpProgress.current = 0.0;
      setIsWarping(true);
      activeModulePrev.current = activeModule;
    }
  }, [activeModule, setIsWarping]);

  useFrame((state, delta) => {
    const time = state.clock.elapsedTime;
    const key = activeModule ?? '';
    
    // Determine ship target position
    const targetPos = new THREE.Vector3(0, -1.5, 16); // Default spaceship home position
    if (activeModule && planetPositionsRef.current[key]) {
      const planetPos = planetPositionsRef.current[key];
      const planetConfig = PLANETS.find((p) => p.section === activeModule);
      const size = planetConfig ? planetConfig.size : 1.0;
      
      // Position spaceship slightly in front of and below the planet, looking at it
      const offsetDir = new THREE.Vector3(0, -0.5, size + 2.5);
      targetPos.copy(planetPos).add(offsetDir);
    }

    // Warp progress interpolation
    if (warpProgress.current < 1.0) {
      // Warp flight speed: completes in about 0.8 seconds
      warpProgress.current += delta * 1.35;
      if (warpProgress.current >= 1.0) {
        warpProgress.current = 1.0;
        setIsWarping(false); // Arrived!
      }
    }

    // Interpolate spaceship position
    shipPos.current.lerpVectors(prevShipPos.current, targetPos, warpProgress.current);
    if (shipRef.current) {
      shipRef.current.position.copy(shipPos.current);
    }

    // Camera Rig Positioning
    const cameraTarget = new THREE.Vector3();
    const cameraLook = new THREE.Vector3();

    if (isWarping) {
      // 1. WARP CAM: Camera chases spaceship from behind, looking at the target destination
      const direction = new THREE.Vector3().copy(targetPos).sub(prevShipPos.current).normalize();
      if (direction.lengthSq() === 0) direction.set(0, 0, -1);
      
      // Position camera behind ship
      const behindOffset = new THREE.Vector3().copy(direction).multiplyScalar(-10.0);
      behindOffset.y += 4.5; // elevate camera
      
      cameraTarget.copy(shipPos.current).add(behindOffset);
      cameraLook.copy(targetPos);
      
      // Dynamic camera shake during warp speed
      const shakeIntensity = 0.08 * (1.0 - warpProgress.current) * warpProgress.current;
      cameraTarget.x += (Math.random() - 0.5) * shakeIntensity;
      cameraTarget.y += (Math.random() - 0.5) * shakeIntensity;
      
      state.camera.position.lerp(cameraTarget, 0.08); // responsive chase tracking
    } 
    else if (activeModule && planetPositionsRef.current[key]) {
      // 2. ORBIT CAM: Arrived at planet close-up view
      const planetPos = planetPositionsRef.current[key];
      const planetConfig = PLANETS.find((p) => p.section === activeModule);
      const size = planetConfig ? planetConfig.size : 1.0;

      // Position camera for detailed analysis: slightly elevated, close up
      cameraTarget.set(
        planetPos.x + Math.sin(time * 0.08) * (size + 4.5),
        planetPos.y + size + 2.0,
        planetPos.z + Math.cos(time * 0.08) * (size + 5.5)
      );
      cameraLook.copy(planetPos);
      
      state.camera.position.lerp(cameraTarget, 0.04);
    } 
    else {
      // 3. OVERVIEW CAM: Wide-angle solar overview with slow floating drift & mouse parallax
      const driftX = Math.sin(time * 0.2) * 1.5;
      const driftY = Math.cos(time * 0.15) * 1.2;
      const driftZ = Math.sin(time * 0.1) * 1.5;
      
      cameraTarget.set(
        mousePos.x * 5.0 + driftX,
        52.0 + mousePos.y * 3.0 + driftY,
        34.0 + driftZ
      );
      cameraLook.set(mousePos.x * 2.0, -1.0, 0.0);
      
      state.camera.position.lerp(cameraTarget, 0.035);
    }

    // Smoothly rotate camera to face target
    const currentLook = new THREE.Vector3(0, 0, -1).applyQuaternion(state.camera.quaternion);
    const targetDirection = new THREE.Vector3().copy(cameraLook).sub(state.camera.position).normalize();
    currentLook.lerp(targetDirection, 0.045);
    
    const targetTarget = new THREE.Vector3().copy(state.camera.position).add(currentLook);
    state.camera.lookAt(targetTarget);
  });

  // Render the spaceship mesh inside the camera/ship rig
  const activePlanetPos = activeModule && planetPositionsRef.current[activeModule] 
    ? planetPositionsRef.current[activeModule] 
    : null;

  return (
    <group ref={shipRef}>
      <Spaceship activePlanetPos={activePlanetPos} isWarping={isWarping} />
    </group>
  );
}

export function SolarSystem({
  mousePos,
  activeModule,
  onModuleClick,
}: {
  mousePos: { x: number; y: number };
  activeModule: ModuleType;
  onModuleClick: (mod: NonNullable<ModuleType>) => void;
}) {
  const lowDetail = useReducedMotion3D();
  const planetPositionsRef = useRef<Record<string, THREE.Vector3>>({});
  const [isWarping, setIsWarping] = useState(false);

  // Speed up and multiply stars during warp to create star-warp lines/stretching
  const starCount = isWarping ? 10000 : (lowDetail ? 4000 : 8000);
  const starSpeed = isWarping ? 15.0 : 0.25;
  const starFactor = isWarping ? 25.0 : 4.0;
  
  const dpr: [number, number] = lowDetail ? [1, 1.25] : [1, 1.75];

  return (
    <div className="fixed inset-0 z-[2]">
      <Canvas
        camera={{ position: [0, 52, 34], fov: 52 }}
        gl={{ 
          alpha: true, 
          antialias: !lowDetail, 
          powerPreference: 'high-performance',
          logarithmicDepthBuffer: true 
        }}
        dpr={dpr}
        shadows
        scene={{ background: null }}
      >
        <fog attach="fog" args={['#000003', 100, 320]} />
        
        {/* Soft, dark ambient space lighting */}
        <ambientLight intensity={0.08} />
        {/* Distant stellar rim light */}
        <directionalLight position={[-40, 50, -40]} intensity={0.4} color="#a0c0ff" />

        {/* Cinematic Starfield Backdrop */}
        <Stars
          radius={200}
          depth={80}
          count={starCount}
          factor={starFactor}
          saturation={0.45}
          fade
          speed={starSpeed}
        />

        {/* Volumetric Nebulas and Galactic core */}
        <Nebula lowDetail={lowDetail} />
        
        {/* Blazing central Sun */}
        <CosmicStar lowDetail={lowDetail} />

        {/* Realistic planetary bodies */}
        {PLANETS.map((p) => (
          <Planet
            key={p.id}
            displayName={p.displayName}
            section={p.section}
            orbitRadius={p.orbitRadius}
            size={p.size}
            color={p.color}
            orbitColor={p.orbitColor}
            planetType={p.planetType}
            orbitSpeed={p.orbitSpeed}
            initialAngle={p.initialAngle}
            isActive={activeModule === p.section}
            lowDetail={lowDetail}
            onClick={() => {
              if (p.section) {
                onModuleClick(p.section);
              }
            }}
            reportPosition={(pos) => {
              planetPositionsRef.current[p.section ?? p.id] = pos;
              planetPositionsRef.current[p.id] = pos;
            }}
          />
        ))}

        {/* Camera and Spaceship coordination rig */}
        <CameraAndShipRig
          mousePos={mousePos}
          activeModule={activeModule}
          planetPositionsRef={planetPositionsRef}
          isWarping={isWarping}
          setIsWarping={setIsWarping}
        />

        {/* GPU Accelerated bloom post-processing */}
        {!lowDetail && (
          <EffectComposer multisampling={0}>
            <Bloom
              luminanceThreshold={0.08}
              luminanceSmoothing={0.85}
              intensity={2.0}
              levels={6}
              mipmapBlur
            />
          </EffectComposer>
        )}
      </Canvas>
    </div>
  );
}
