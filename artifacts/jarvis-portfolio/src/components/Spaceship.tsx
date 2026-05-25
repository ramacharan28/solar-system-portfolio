import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface SpaceshipProps {
  activePlanetPos: THREE.Vector3 | null;
  isWarping: boolean;
}

export function Spaceship({ activePlanetPos, isWarping }: SpaceshipProps) {
  const groupRef = useRef<THREE.Group>(null);
  const thrusterLeftRef = useRef<THREE.Mesh>(null);
  const thrusterRightRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const time = state.clock.elapsedTime;
    const group = groupRef.current;
    if (!group) return;

    // Zero-G idle floating motion
    if (!isWarping) {
      group.position.y = Math.sin(time * 1.5) * 0.15;
      group.position.x = Math.sin(time * 0.8) * 0.08;
      
      // Face towards active planet or face the sun (center)
      if (activePlanetPos) {
        const targetRot = Math.atan2(
          activePlanetPos.x - group.parent!.position.x,
          activePlanetPos.z - group.parent!.position.z
        );
        group.rotation.y = THREE.MathUtils.lerp(group.rotation.y, targetRot + Math.PI, 0.05);
      } else {
        // Face the Sun
        group.rotation.y = THREE.MathUtils.lerp(group.rotation.y, Math.PI, 0.03);
      }
      group.rotation.z = Math.sin(time * 1.2) * 0.03; // slight roll
      group.rotation.x = Math.sin(time * 0.6) * 0.02; // slight pitch
    } else {
      // Warp flight animations
      group.rotation.x = THREE.MathUtils.lerp(group.rotation.x, -0.15, 0.1);
      group.rotation.z = THREE.MathUtils.lerp(group.rotation.z, Math.sin(time * 15.0) * 0.02, 0.25);
    }

    // Pulsing thruster glow scale
    const pulse = 1.0 + Math.sin(time * 30.0) * 0.15 + (isWarping ? 1.5 : 0.0);
    if (thrusterLeftRef.current) {
      thrusterLeftRef.current.scale.set(pulse, pulse, 1.0 + (isWarping ? 3.0 : 0.0));
    }
    if (thrusterRightRef.current) {
      thrusterRightRef.current.scale.set(pulse, pulse, 1.0 + (isWarping ? 3.0 : 0.0));
    }
  });

  return (
    <group ref={groupRef}>
      {/* Fuselage - Main Sleek Body */}
      <mesh position={[0, 0, 0]} castShadow receiveShadow>
        <coneGeometry args={[0.42, 2.2, 8]} />
        <meshStandardMaterial
          color="#1a2535"
          roughness={0.25}
          metalness={0.85}
          emissive="#004488"
          emissiveIntensity={0.15}
        />
      </mesh>

      {/* Cockpit - Glowing Holographic Glass */}
      <mesh position={[0, 0.15, -0.22]} rotation={[-0.22, 0, 0]}>
        <coneGeometry args={[0.22, 0.8, 6]} />
        <meshStandardMaterial
          color="#00ffff"
          roughness={0.05}
          metalness={0.95}
          emissive="#00d4ff"
          emissiveIntensity={0.65}
          transparent
          opacity={0.88}
        />
      </mesh>

      {/* Left Wing */}
      <group position={[-0.2, -0.05, 0.45]} rotation={[0, 0.35, 0.08]}>
        {/* Wing Panel */}
        <mesh castShadow>
          <boxGeometry args={[1.5, 0.05, 0.6]} />
          <meshStandardMaterial
            color="#22334a"
            roughness={0.3}
            metalness={0.9}
          />
        </mesh>
        {/* Solar Wing Trim - Holographic */}
        <mesh position={[-0.45, 0.03, 0]}>
          <boxGeometry args={[0.6, 0.01, 0.55]} />
          <meshBasicMaterial color="#00ffcc" transparent opacity={0.6} />
        </mesh>
      </group>

      {/* Right Wing */}
      <group position={[0.2, -0.05, 0.45]} rotation={[0, -0.35, -0.08]}>
        {/* Wing Panel */}
        <mesh castShadow>
          <boxGeometry args={[1.5, 0.05, 0.6]} />
          <meshStandardMaterial
            color="#22334a"
            roughness={0.3}
            metalness={0.9}
          />
        </mesh>
        {/* Solar Wing Trim - Holographic */}
        <mesh position={[0.45, 0.03, 0]}>
          <boxGeometry args={[0.6, 0.01, 0.55]} />
          <meshBasicMaterial color="#00ffcc" transparent opacity={0.6} />
        </mesh>
      </group>

      {/* Left Engine Thruster Port */}
      <mesh position={[-0.22, -0.05, 1.05]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.15, 0.12, 0.35, 8]} />
        <meshStandardMaterial color="#334455" roughness={0.5} metalness={0.95} />
      </mesh>

      {/* Right Engine Thruster Port */}
      <mesh position={[0.22, -0.05, 1.05]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.15, 0.12, 0.35, 8]} />
        <meshStandardMaterial color="#334455" roughness={0.5} metalness={0.95} />
      </mesh>

      {/* Engine Exhaust Flares (Additive Blending Glowing Cones) */}
      <mesh ref={thrusterLeftRef} position={[-0.22, -0.05, 1.55]} rotation={[Math.PI / 2, 0, 0]}>
        <coneGeometry args={[0.13, 0.9, 12]} />
        <meshBasicMaterial
          color="#00d4ff"
          transparent
          opacity={0.88}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>

      <mesh ref={thrusterRightRef} position={[0.22, -0.05, 1.55]} rotation={[Math.PI / 2, 0, 0]}>
        <coneGeometry args={[0.13, 0.9, 12]} />
        <meshBasicMaterial
          color="#00d4ff"
          transparent
          opacity={0.88}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>
    </group>
  );
}
