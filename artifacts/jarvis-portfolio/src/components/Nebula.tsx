import { useRef, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export function Nebula() {
  const asteroidsRef = useRef<THREE.InstancedMesh>(null);
  const dummy = new THREE.Object3D();

  useEffect(() => {
    if (asteroidsRef.current) {
      for (let i = 0; i < 200; i++) {
        const angle = Math.random() * Math.PI * 2;
        const radius = 28 + (Math.random() - 0.5) * 5;
        const y = (Math.random() - 0.5) * 4;
        
        dummy.position.set(Math.cos(angle) * radius, y, Math.sin(angle) * radius);
        dummy.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, Math.random() * Math.PI);
        const scale = 0.1 + Math.random() * 0.2;
        dummy.scale.set(scale, scale, scale);
        dummy.updateMatrix();
        asteroidsRef.current.setMatrixAt(i, dummy.matrix);
      }
      asteroidsRef.current.instanceMatrix.needsUpdate = true;
    }
  }, []);

  const groupRef = useRef<THREE.Group>(null);
  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.05;
    }
  });

  return (
    <group>
      <group ref={groupRef}>
        <mesh position={[40, 20, -60]}>
          <sphereGeometry args={[90, 32, 32]} />
          <meshBasicMaterial color="#440088" transparent opacity={0.06} blending={THREE.AdditiveBlending} depthWrite={false} side={THREE.BackSide} />
        </mesh>
        <mesh position={[-50, -10, -80]}>
          <sphereGeometry args={[80, 32, 32]} />
          <meshBasicMaterial color="#008888" transparent opacity={0.06} blending={THREE.AdditiveBlending} depthWrite={false} side={THREE.BackSide} />
        </mesh>
        <mesh position={[0, -30, -100]}>
          <sphereGeometry args={[110, 32, 32]} />
          <meshBasicMaterial color="#0022aa" transparent opacity={0.05} blending={THREE.AdditiveBlending} depthWrite={false} side={THREE.BackSide} />
        </mesh>
      </group>
      
      <instancedMesh ref={asteroidsRef} args={[undefined, undefined, 200]}>
        <sphereGeometry args={[1, 8, 8]} />
        <meshStandardMaterial color="#222222" roughness={0.9} metalness={0.1} />
      </instancedMesh>
    </group>
  );
}
