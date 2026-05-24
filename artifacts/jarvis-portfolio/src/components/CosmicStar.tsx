import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export function CosmicStar() {
  const groupRef = useRef<THREE.Group>(null);
  const coreRef = useRef<THREE.Mesh>(null);
  const ringsRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (groupRef.current && coreRef.current && ringsRef.current) {
      const time = state.clock.elapsedTime;
      coreRef.current.scale.setScalar(1 + Math.sin(time * 2) * 0.05);
      
      let i = 0;
      ringsRef.current.children.forEach((ring) => {
        i++;
        ring.rotation.x += 0.005 * i;
        ring.rotation.y += 0.003 * i;
      });
    }
  });

  return (
    <group ref={groupRef}>
      {/* Core Star */}
      <mesh ref={coreRef}>
        <sphereGeometry args={[2, 64, 64]} />
        <meshStandardMaterial emissive="#00d4ff" emissiveIntensity={3} color="white" />
      </mesh>

      {/* Lights */}
      <pointLight intensity={8} distance={80} color="#00d4ff" />
      <pointLight intensity={4} distance={40} color="white" />

      {/* Glow Aura */}
      <mesh>
        <sphereGeometry args={[2.5, 32, 32]} />
        <meshBasicMaterial color="#0066ff" transparent opacity={0.15} depthWrite={false} side={THREE.BackSide} />
      </mesh>

      {/* Energy Rings */}
      <group ref={ringsRef}>
        {[3, 4, 5].map((radius, i) => (
          <mesh key={i} rotation={[Math.random() * Math.PI, Math.random() * Math.PI, 0]}>
            <torusGeometry args={[radius, 0.05, 16, 100]} />
            <meshBasicMaterial color="#00d4ff" />
          </mesh>
        ))}
      </group>
    </group>
  );
}
