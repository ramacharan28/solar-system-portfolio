import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export function Spaceship() {
  const groupRef = useRef<THREE.Group>(null);
  const engineGlow1Ref = useRef<THREE.PointLight>(null);
  const engineGlow2Ref = useRef<THREE.PointLight>(null);
  const engineGlow3Ref = useRef<THREE.PointLight>(null);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (groupRef.current) {
      groupRef.current.position.y = -6 + Math.sin(t * 0.7) * 0.25;
      groupRef.current.rotation.z = Math.sin(t * 0.4) * 0.03;
      groupRef.current.rotation.x = Math.sin(t * 0.3) * 0.015;
    }
    const pulse = 2.0 + Math.sin(t * 4) * 0.8;
    if (engineGlow1Ref.current) engineGlow1Ref.current.intensity = pulse;
    if (engineGlow2Ref.current) engineGlow2Ref.current.intensity = pulse * 0.7;
    if (engineGlow3Ref.current) engineGlow3Ref.current.intensity = pulse * 0.5;
  });

  const bodyMat = new THREE.MeshStandardMaterial({
    color: '#1c2840',
    roughness: 0.25,
    metalness: 0.85,
    envMapIntensity: 1,
  });
  const panelMat = new THREE.MeshStandardMaterial({
    color: '#243050',
    roughness: 0.3,
    metalness: 0.9,
  });
  const accentMat = new THREE.MeshStandardMaterial({
    color: '#0a1428',
    roughness: 0.2,
    metalness: 0.95,
  });
  const glowMat = new THREE.MeshBasicMaterial({
    color: '#00aaff',
    transparent: true,
    opacity: 0.9,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });

  return (
    <group ref={groupRef} position={[0, -6, 22]}>
      {/* ── Main fuselage (elongated, pointed forward) ── */}
      <mesh material={bodyMat} position={[0, 0, 0]}>
        <boxGeometry args={[2.2, 0.55, 7]} />
      </mesh>

      {/* Nose cone */}
      <mesh material={bodyMat} position={[0, 0.1, 3.6]} rotation={[Math.PI / 2, 0, 0]}>
        <coneGeometry args={[0.6, 2.0, 8]} />
      </mesh>

      {/* Cockpit canopy */}
      <mesh material={new THREE.MeshStandardMaterial({ color: '#000510', roughness: 0.05, metalness: 1, transparent: true, opacity: 0.85 })} position={[0, 0.45, 1.5]}>
        <sphereGeometry args={[0.55, 16, 16, 0, Math.PI * 2, 0, Math.PI / 2]} />
      </mesh>

      {/* Solar panel wings (left) */}
      <mesh material={panelMat} position={[-3.2, 0, 0.5]}>
        <boxGeometry args={[3.5, 0.08, 2.8]} />
      </mesh>
      <mesh material={accentMat} position={[-3.2, 0.05, 0.5]}>
        <boxGeometry args={[3.4, 0.04, 0.1]} />
      </mesh>
      <mesh material={accentMat} position={[-3.2, 0.05, 0.5]}>
        <boxGeometry args={[0.1, 0.04, 2.7]} />
      </mesh>

      {/* Solar panel wings (right) */}
      <mesh material={panelMat} position={[3.2, 0, 0.5]}>
        <boxGeometry args={[3.5, 0.08, 2.8]} />
      </mesh>
      <mesh material={accentMat} position={[3.2, 0.05, 0.5]}>
        <boxGeometry args={[3.4, 0.04, 0.1]} />
      </mesh>
      <mesh material={accentMat} position={[3.2, 0.05, 0.5]}>
        <boxGeometry args={[0.1, 0.04, 2.7]} />
      </mesh>

      {/* Wing strakes */}
      <mesh material={bodyMat} position={[-1.5, 0, -0.5]}>
        <boxGeometry args={[1.8, 0.15, 4]} />
      </mesh>
      <mesh material={bodyMat} position={[1.5, 0, -0.5]}>
        <boxGeometry args={[1.8, 0.15, 4]} />
      </mesh>

      {/* ── Engine nacelles ── */}
      <group position={[-1.2, -0.15, -3.2]}>
        <mesh material={bodyMat} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.35, 0.42, 2.2, 16]} />
        </mesh>
        {/* Engine glow sphere */}
        <mesh material={glowMat} position={[0, 0, -1.1]}>
          <sphereGeometry args={[0.38, 16, 16]} />
        </mesh>
        <pointLight ref={engineGlow1Ref} color="#0088ff" intensity={2} distance={12} position={[0, 0, -1.2]} />
      </group>

      <group position={[1.2, -0.15, -3.2]}>
        <mesh material={bodyMat} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.35, 0.42, 2.2, 16]} />
        </mesh>
        <mesh material={glowMat} position={[0, 0, -1.1]}>
          <sphereGeometry args={[0.38, 16, 16]} />
        </mesh>
        <pointLight ref={engineGlow2Ref} color="#0088ff" intensity={2} distance={12} position={[0, 0, -1.2]} />
      </group>

      {/* Center engine thruster */}
      <group position={[0, -0.1, -3.5]}>
        <mesh material={bodyMat} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.25, 0.32, 1.8, 16]} />
        </mesh>
        <mesh material={glowMat} position={[0, 0, -0.9]}>
          <sphereGeometry args={[0.28, 16, 16]} />
        </mesh>
        <pointLight ref={engineGlow3Ref} color="#00ccff" intensity={1.5} distance={8} position={[0, 0, -1]} />
      </group>

      {/* Engine glow halos (large additive spheres) */}
      <mesh position={[-1.2, -0.15, -3.8]}>
        <sphereGeometry args={[0.8, 16, 16]} />
        <meshBasicMaterial color="#0055ff" transparent opacity={0.12} blending={THREE.AdditiveBlending} depthWrite={false} />
      </mesh>
      <mesh position={[1.2, -0.15, -3.8]}>
        <sphereGeometry args={[0.8, 16, 16]} />
        <meshBasicMaterial color="#0055ff" transparent opacity={0.12} blending={THREE.AdditiveBlending} depthWrite={false} />
      </mesh>
    </group>
  );
}
