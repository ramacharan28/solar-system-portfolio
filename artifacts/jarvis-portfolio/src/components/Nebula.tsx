import { useRef, useEffect, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

// 3D Procedural Spiral Galaxy Particle System
function SpiralGalaxy() {
  const pointsRef = useRef<THREE.Points>(null);

  const [positions, colors] = useMemo(() => {
    const count = 3500;
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);

    const colorCore = new THREE.Color('#fff0d0'); // White-gold core
    const colorMiddle = new THREE.Color('#ff7700'); // Orange middle arms
    const colorOuter = new THREE.Color('#8800ff'); // Purple outer rim

    for (let i = 0; i < count; i++) {
      // 2 spiral arms
      const arm = i % 2 === 0 ? 0 : Math.PI;
      const r = Math.pow(Math.random(), 2.5) * 35.0; // Concentrated towards center
      const theta = r * 0.28 + arm; // Logarithmic spiral approximation

      // Random dispersion / thickness of arms
      const scatterX = (Math.random() - 0.5) * (3.0 + r * 0.18);
      const scatterY = (Math.random() - 0.5) * (1.5 + r * 0.05);
      const scatterZ = (Math.random() - 0.5) * (3.0 + r * 0.18);

      const x = Math.cos(theta) * r + scatterX;
      const y = scatterY;
      const z = Math.sin(theta) * r + scatterZ;

      pos[i * 3] = x;
      pos[i * 3 + 1] = y;
      pos[i * 3 + 2] = z;

      // Color mapping based on distance from core
      const distRatio = Math.min(1.0, r / 35.0);
      let tempColor = new THREE.Color();

      if (distRatio < 0.2) {
        tempColor.lerpColors(colorCore, colorMiddle, distRatio / 0.2);
      } else {
        tempColor.lerpColors(colorMiddle, colorOuter, (distRatio - 0.2) / 0.8);
      }

      col[i * 3] = tempColor.r;
      col[i * 3 + 1] = tempColor.g;
      col[i * 3 + 2] = tempColor.b;
    }

    return [pos, col];
  }, []);

  useFrame((_, delta) => {
    if (pointsRef.current) {
      // Slow rotation of galaxy
      pointsRef.current.rotation.y += delta * 0.012;
    }
  });

  return (
    <points ref={pointsRef} position={[60, 22, -90]} rotation={[0.4, 0, -0.6]}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
        <bufferAttribute
          attach="attributes-color"
          args={[colors, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.22}
        vertexColors
        transparent
        opacity={0.75}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
}

// Orbiting Asteroid Belt
function AsteroidBelt({
  count,
  radius,
  spread,
  orbitSpeed,
  lowDetail,
}: {
  count: number;
  radius: number;
  spread: number;
  orbitSpeed: number;
  lowDetail: boolean;
}) {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);

  // Pre-calculate angular offsets and radii to avoid drift
  const asteroidData = useMemo(() => {
    const data = [];
    for (let i = 0; i < count; i++) {
      data.push({
        angle: (i / count) * Math.PI * 2 + Math.random() * 0.4,
        r: radius + (Math.random() - 0.5) * spread,
        y: (Math.random() - 0.5) * (spread * 0.25),
        scale: 0.05 + Math.random() * 0.12,
        rotSpeedX: (Math.random() - 0.5) * 0.5,
        rotSpeedY: (Math.random() - 0.5) * 0.5,
      });
    }
    return data;
  }, [count, radius, spread]);

  useFrame((state) => {
    const mesh = meshRef.current;
    if (!mesh) return;

    const time = state.clock.elapsedTime;

    asteroidData.forEach((ast, i) => {
      // Orbit around the sun
      const currentAngle = ast.angle + time * orbitSpeed;
      const x = Math.cos(currentAngle) * ast.r;
      const z = Math.sin(currentAngle) * ast.r;

      dummy.position.set(x, ast.y, z);
      // Tumble rotation
      dummy.rotation.set(
        time * ast.rotSpeedX,
        time * ast.rotSpeedY,
        0
      );
      dummy.scale.setScalar(ast.scale);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    });

    mesh.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, count]} castShadow receiveShadow>
      <dodecahedronGeometry args={[1, lowDetail ? 0 : 1]} />
      <meshStandardMaterial color="#403c38" roughness={0.92} metalness={0.08} />
    </instancedMesh>
  );
}

export function Nebula({ lowDetail }: { lowDetail: boolean }) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.006;
    }
  });

  return (
    <group>
      {/* 3D Spiral Galaxy on Upper Right */}
      <SpiralGalaxy />

      {/* Volumetric Nebula Gas Shells */}
      <group ref={groupRef}>
        {/* Blue Nebula Left */}
        <mesh position={[-50, 12, -65]}>
          <sphereGeometry args={[85, lowDetail ? 16 : 32, lowDetail ? 16 : 32]} />
          <meshBasicMaterial
            color="#0044cc"
            transparent
            opacity={0.055}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
            side={THREE.BackSide}
          />
        </mesh>
        
        {/* Purple/Magenta Nebula Right */}
        <mesh position={[45, -8, -80]}>
          <sphereGeometry args={[95, lowDetail ? 16 : 32, lowDetail ? 16 : 32]} />
          <meshBasicMaterial
            color="#5500aa"
            transparent
            opacity={0.065}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
            side={THREE.BackSide}
          />
        </mesh>

        {/* Orange Solar corona scatter nebula near core */}
        <mesh position={[5, -15, -45]}>
          <sphereGeometry args={[75, lowDetail ? 12 : 24, lowDetail ? 12 : 24]} />
          <meshBasicMaterial
            color="#ff5500"
            transparent
            opacity={0.025}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
            side={THREE.BackSide}
          />
        </mesh>
      </group>

      {/* Main Asteroid Belt orbiting between Mars (15.0) and Jupiter (21.0) */}
      <AsteroidBelt 
        count={lowDetail ? 180 : 350} 
        radius={18.0} 
        spread={2.2} 
        orbitSpeed={0.025} 
        lowDetail={lowDetail} 
      />

      {/* Outer Kuiper Belt beyond Neptune's orbit (36.0) */}
      <AsteroidBelt 
        count={lowDetail ? 90 : 160} 
        radius={42.5} 
        spread={4.5} 
        orbitSpeed={0.005} 
        lowDetail={lowDetail} 
      />
    </group>
  );
}
