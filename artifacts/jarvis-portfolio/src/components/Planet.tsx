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
  initialAngle: number;
  isActive: boolean;
  isTarget: boolean;
  onClick: () => void;
  reportPosition: (pos: THREE.Vector3) => void;
}

export function Planet({ name, orbitRadius, orbitSpeed, size, color, orbitColor, planetType, initialAngle, isActive, isTarget, onClick, reportPosition }: PlanetProps) {
  const groupRef = useRef<THREE.Group>(null);
  const meshRef = useRef<THREE.Mesh>(null);
  const angleRef = useRef(initialAngle);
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
      meshRef.current.rotation.y += delta * 0.4;
    }
  });

  const scale = hovered || isActive ? 1.25 : 1;
  const emissiveIntensity = hovered || isActive ? 0.5 : 0.15;

  return (
    <group>
      {/* Orbit Path */}
      <mesh rotation={[-Math.PI / 2, 0, 0]}>
        <torusGeometry args={[orbitRadius, 0.025, 64, 200]} />
        <meshBasicMaterial color="#aaccff" transparent opacity={0.2} />
      </mesh>

      {/* Planet Group */}
      <group ref={groupRef}>
        <mesh
          ref={meshRef}
          scale={scale}
          onPointerOver={() => { setHovered(true); document.body.style.cursor = 'pointer'; }}
          onPointerOut={() => { setHovered(false); document.body.style.cursor = 'auto'; }}
          onClick={onClick}
        >
          <sphereGeometry args={[size, 64, 64]} />
          <meshStandardMaterial
            map={texture}
            emissive={color}
            emissiveIntensity={emissiveIntensity}
            roughness={0.55}
            metalness={0.1}
          />
        </mesh>

        {/* Saturn rings */}
        {planetType === 'ringed' && ringTexture && (
          <mesh rotation={[Math.PI / 2 - 0.25, 0, 0.1]} scale={scale}>
            <ringGeometry args={[size * 1.5, size * 2.9, 128]} />
            <meshBasicMaterial map={ringTexture} side={THREE.DoubleSide} transparent depthWrite={false} opacity={0.9} />
          </mesh>
        )}

        {/* Atmosphere glow */}
        <mesh scale={scale * 1.22}>
          <sphereGeometry args={[size, 32, 32]} />
          <meshBasicMaterial color={color} transparent opacity={0.22} depthWrite={false} blending={THREE.AdditiveBlending} />
        </mesh>

        {/* Label */}
        <Html center position={[0, size * scale + 1.8, 0]} style={{ pointerEvents: 'none' }}>
          <div
            style={{
              fontFamily: 'Orbitron, sans-serif',
              color: hovered || isActive ? '#ffffff' : '#00d4ff',
              fontSize: '11px',
              letterSpacing: '0.25em',
              whiteSpace: 'nowrap',
              textShadow: '0 0 8px #00d4ff, 0 0 16px #00d4ff',
              transform: hovered || isActive ? 'scale(1.15)' : 'scale(1)',
              transition: 'all 0.3s',
              opacity: 0.9,
            }}
          >
            {name}
          </div>
        </Html>
      </group>
    </group>
  );
}
