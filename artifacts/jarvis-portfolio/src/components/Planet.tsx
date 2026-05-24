import { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import * as THREE from 'three';

interface PlanetProps {
  name: string;
  orbitRadius: number;
  orbitSpeed: number;
  size: number;
  color: string;
  isActive: boolean;
  onClick: () => void;
}

export function Planet({ name, orbitRadius, orbitSpeed, size, color, isActive, onClick }: PlanetProps) {
  const groupRef = useRef<THREE.Group>(null);
  const meshRef = useRef<THREE.Mesh>(null);
  const angleRef = useRef(Math.random() * Math.PI * 2);
  const [hovered, setHovered] = useState(false);

  useFrame((_, delta) => {
    if (!isActive) {
      angleRef.current += delta * orbitSpeed;
    }
    if (groupRef.current) {
      groupRef.current.position.x = Math.cos(angleRef.current) * orbitRadius;
      groupRef.current.position.z = Math.sin(angleRef.current) * orbitRadius;
    }
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * 0.5;
    }
  });

  const scale = hovered || isActive ? 1.3 : 1;

  return (
    <group>
      {/* Orbit Path */}
      <mesh rotation={[-Math.PI / 2, 0, 0]}>
        <torusGeometry args={[orbitRadius, 0.02, 16, 100]} />
        <meshBasicMaterial color="#00d4ff" transparent opacity={0.15} />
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
          <sphereGeometry args={[size, 32, 32]} />
          <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.2} roughness={0.6} metalness={0.2} />
        </mesh>

        {/* Atmosphere */}
        <mesh scale={scale * 1.3}>
          <sphereGeometry args={[size, 32, 32]} />
          <meshBasicMaterial color={color} transparent opacity={0.2} depthWrite={false} blending={THREE.AdditiveBlending} />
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
