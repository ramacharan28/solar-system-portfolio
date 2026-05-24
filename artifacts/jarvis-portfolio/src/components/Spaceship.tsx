import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export function Spaceship() {
  const groupRef = useRef<THREE.Group>(null);
  const leftLightRef = useRef<THREE.PointLight>(null);
  const rightLightRef = useRef<THREE.PointLight>(null);

  useFrame((state) => {
    const time = state.clock.elapsedTime;
    if (groupRef.current) {
      groupRef.current.position.y = -8 + Math.sin(time * 0.8) * 0.3;
      groupRef.current.rotation.z = Math.sin(time * 0.5) * 0.05;
      groupRef.current.rotation.x = Math.sin(time * 0.4) * 0.02;
    }
    
    const intensity = 1.5 + Math.sin(time * 3) * 0.5;
    if (leftLightRef.current) leftLightRef.current.intensity = intensity;
    if (rightLightRef.current) rightLightRef.current.intensity = intensity;
  });

  const bodyMaterial = new THREE.MeshStandardMaterial({ color: '#1a2233', roughness: 0.3, metalness: 0.8 });
  const glassMaterial = new THREE.MeshStandardMaterial({ color: '#000000', roughness: 0.1, metalness: 0.9, transparent: true, opacity: 0.8 });
  const glowMaterial = new THREE.MeshBasicMaterial({ color: '#00d4ff' });

  return (
    <group ref={groupRef} position={[0, -8, 20]}>
      {/* Main fuselage */}
      <mesh material={bodyMaterial}>
        <boxGeometry args={[4, 0.8, 8]} />
      </mesh>
      
      {/* Cockpit */}
      <mesh material={glassMaterial} position={[0, 0.6, 2]}>
        <sphereGeometry args={[0.7, 16, 16]} />
      </mesh>
      
      {/* Wings */}
      <mesh material={bodyMaterial} position={[-3.5, 0, 0]}>
        <boxGeometry args={[3, 0.15, 2.5]} />
      </mesh>
      <mesh material={bodyMaterial} position={[3.5, 0, 0]}>
        <boxGeometry args={[3, 0.15, 2.5]} />
      </mesh>
      
      {/* Engine pods */}
      <group position={[-1.8, 0, -4]}>
        <mesh material={bodyMaterial} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.4, 0.4, 1.5, 16]} />
        </mesh>
        <mesh material={glowMaterial} position={[0, 0, -0.8]}>
          <sphereGeometry args={[0.3, 16, 16]} />
        </mesh>
        <pointLight ref={leftLightRef} color="#00d4ff" intensity={2} distance={8} position={[0, 0, -1]} />
      </group>
      
      <group position={[1.8, 0, -4]}>
        <mesh material={bodyMaterial} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.4, 0.4, 1.5, 16]} />
        </mesh>
        <mesh material={glowMaterial} position={[0, 0, -0.8]}>
          <sphereGeometry args={[0.3, 16, 16]} />
        </mesh>
        <pointLight ref={rightLightRef} color="#00d4ff" intensity={2} distance={8} position={[0, 0, -1]} />
      </group>
    </group>
  );
}
