import { useRef, useState, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import * as THREE from 'three';
import { PlanetType, createPlanetTexture, createRingTexture } from './PlanetTextures';

interface PlanetProps {
  name: string;
  orbitRadius: number;
  orbitSpeed: number;
  size: number;
  color: string;
  orbitColor: string;
  planetType: PlanetType;
  isActive: boolean;
  isTarget: boolean;
  onClick: () => void;
  reportPosition: (pos: THREE.Vector3) => void;
}

export function Planet({ name, orbitRadius, orbitSpeed, size, color, orbitColor, planetType, isActive, isTarget, onClick, reportPosition }: PlanetProps) {
  const groupRef = useRef<THREE.Group>(null);
  const meshRef = useRef<THREE.Mesh>(null);
  const angleRef = useRef(Math.random() * Math.PI * 2);
  const [hovered, setHovered] = useState(false);

  const texture = useMemo(() => createPlanetTexture(planetType), [planetType]);
  const ringTexture = useMemo(() => planetType === 'ringed' ? createRingTexture() : null, [planetType]);

  useFrame((_, delta) => {
    if (!isActive) {
      angleRef.current += delta * orbitSpeed;
    }
    if (groupRef.current) {
      groupRef.current.position.x = Math.cos(angleRef.current) * orbitRadius;
      groupRef.current.position.z = Math.sin(angleRef.current) * orbitRadius;
      
      const worldPos = new THREE.Vector3();
      groupRef.current.getWorldPosition(worldPos);
      reportPosition(worldPos);
    }
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * 0.5;
    }
  });

  const scale = hovered || isActive ? 1.3 : 1;
  const emissiveIntensity = hovered || isActive ? 0.4 : 0.1;

  return (
    <group>
      {/* Orbit Path */}
      <mesh rotation={[-Math.PI / 2, 0, 0]}>
        <torusGeometry args={[orbitRadius, 0.02, 64, 100]} />
        <meshBasicMaterial color={orbitColor} transparent opacity={0.15} />
      </mesh>

      {/* Planet Group */}
      <group ref={groupRef}>
        <mesh 
          ref={meshRef}
          scale={scale}
          onPointerOver={() => setHovered(true)}
          onPointerOut={() => setHovered(false)}
          onClick={onClick}
        >
          <sphereGeometry args={[size, 64, 64]} />
          <meshStandardMaterial 
            map={texture} 
            emissive={color} 
            emissiveIntensity={emissiveIntensity} 
            roughness={0.6} 
            metalness={0.2} 
          />
        </mesh>

        {/* Ring */}
        {planetType === 'ringed' && ringTexture && (
          <mesh rotation={[Math.PI/2 - 0.3, 0, 0]} scale={scale}>
            <ringGeometry args={[size*1.6, size*2.8, 64]} />
            <meshBasicMaterial map={ringTexture} side={THREE.DoubleSide} transparent depthWrite={false} />
          </mesh>
        )}

        {/* Atmosphere */}
        <mesh scale={scale * 1.25}>
          <sphereGeometry args={[size, 32, 32]} />
          <meshBasicMaterial color={color} transparent opacity={0.25} depthWrite={false} blending={THREE.AdditiveBlending} />
        </mesh>

        <Html center position={[0, size * scale + 1.5, 0]} style={{ pointerEvents: 'none' }}>
          <div className="font-display text-cyan-400 text-sm tracking-widest glow-text whitespace-nowrap opacity-80" style={{ transform: hovered || isActive ? 'scale(1.2)' : 'scale(1)', transition: 'transform 0.3s' }}>
            {name}
          </div>
        </Html>
      </group>
    </group>
  );
}
