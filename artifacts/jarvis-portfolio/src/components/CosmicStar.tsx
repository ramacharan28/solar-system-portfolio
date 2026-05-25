import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const vertexShader = `
  varying vec3 vPosition;
  varying vec3 vNormal;
  varying vec2 vUv;
  void main() {
    vUv = uv;
    vPosition = position;
    vNormal = normalize(normalMatrix * normal);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const fragmentShader = `
  uniform float uTime;
  varying vec3 vPosition;
  varying vec3 vNormal;
  varying vec2 vUv;

  // Hash and 3D value noise
  float hash(float n) { return fract(sin(n) * 43758.5453123); }
  
  float noise3D(vec3 x) {
    vec3 p = floor(x);
    vec3 f = fract(x);
    f = f * f * (3.0 - 2.0 * f);
    float n = p.x + p.y * 57.0 + 113.0 * p.z;
    return mix(mix(mix(hash(n + 0.0), hash(n + 1.0), f.x),
                   mix(hash(n + 57.0), hash(n + 58.0), f.x), f.y),
               mix(mix(hash(n + 113.0), hash(n + 114.0), f.x),
                   mix(hash(n + 170.0), hash(n + 171.0), f.x), f.y), f.z);
  }

  float fbm(vec3 p) {
    float f = 0.0;
    f += 0.5000 * noise3D(p); p = p * 2.02;
    f += 0.2500 * noise3D(p); p = p * 2.03;
    f += 0.1250 * noise3D(p); p = p * 2.01;
    f += 0.0625 * noise3D(p);
    return f;
  }

  void main() {
    // Flow speed of solar plasma
    vec3 flow = vec3(0.0, 0.0, uTime * 0.15);
    
    // Multi-frequency noise for turbulent surface
    float p1 = fbm(vPosition * 0.85 + flow);
    float p2 = fbm(vPosition * 1.85 - flow * 0.7);
    float plasma = p1 * 0.65 + p2 * 0.35;
    
    // Fresnel / rim glow calculation
    float rim = 1.0 - max(dot(vNormal, vec3(0.0, 0.0, 1.0)), 0.0);
    
    // Core color palette: glowing white-yellow core, intense orange body, deep red rim
    vec3 hotCore = vec3(1.0, 0.98, 0.82);
    vec3 midFlame = vec3(1.0, 0.48, 0.05);
    vec3 outerFlame = vec3(0.85, 0.08, 0.0);
    
    vec3 col = mix(hotCore, midFlame, plasma);
    col = mix(col, outerFlame, rim * 0.75);
    
    // Add corona emission glow
    col += vec3(1.0, 0.35, 0.05) * pow(rim, 3.2) * 1.5;
    
    gl_FragColor = vec4(col, 1.0);
  }
`;

const FLARE_CONFIGS: { pos: [number, number, number]; scale: number }[] = [
  { pos: [0, 4.5, 0], scale: 1.2 },
  { pos: [0, -4.5, 0], scale: 1.1 },
  { pos: [4.5, 0, 0], scale: 1.3 },
  { pos: [-4.5, 0, 0], scale: 1.1 },
  { pos: [0, 0, 4.5], scale: 1.25 },
  { pos: [0, 0, -4.5], scale: 1.15 },
  { pos: [3.2, 3.2, 0], scale: 1.0 },
  { pos: [-3.2, -3.2, 0], scale: 1.25 },
];

export function CosmicStar({ lowDetail }: { lowDetail: boolean }) {
  const coreRef = useRef<THREE.Mesh>(null);
  const glowInnerRef = useRef<THREE.Mesh>(null);
  const glowOuterRef = useRef<THREE.Mesh>(null);
  const flaresRef = useRef<THREE.Group>(null);
  const shaderRef = useRef<THREE.ShaderMaterial>(null);
  
  const segments = lowDetail ? 48 : 64;

  const flareRotations = useMemo(
    () =>
      FLARE_CONFIGS.map(() => [
        Math.random() * Math.PI,
        Math.random() * Math.PI,
        Math.random() * Math.PI,
      ] as [number, number, number]),
    [],
  );

  useFrame((state) => {
    const time = state.clock.elapsedTime;
    
    if (shaderRef.current) {
      shaderRef.current.uniforms.uTime.value = time;
    }

    // Solar heartbeat pulsing effect
    const pulse = 1.0 + Math.sin(time * 1.2) * 0.015;
    if (coreRef.current) {
      coreRef.current.scale.setScalar(pulse);
    }
    if (glowInnerRef.current) {
      glowInnerRef.current.scale.setScalar(1.22 * pulse);
    }
    if (glowOuterRef.current) {
      glowOuterRef.current.scale.setScalar(1.58 * (1.0 + Math.sin(time * 0.8) * 0.02));
    }
    if (flaresRef.current) {
      flaresRef.current.rotation.y = time * 0.05;
      flaresRef.current.rotation.x = Math.sin(time * 0.02) * 0.2;
    }
  });

  return (
    <group>
      {/* 1. Main Sun Mesh with Custom Plasma FBM Shader */}
      <mesh ref={coreRef}>
        <sphereGeometry args={[4.2, segments, segments]} />
        <shaderMaterial
          ref={shaderRef}
          vertexShader={vertexShader}
          fragmentShader={fragmentShader}
          uniforms={{ uTime: { value: 0 } }}
        />
      </mesh>

      {/* 2. Inner Glowing Corona Shell */}
      <mesh ref={glowInnerRef}>
        <sphereGeometry args={[4.2, 32, 32]} />
        <meshBasicMaterial
          color="#ffaa44"
          transparent
          opacity={0.35}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          side={THREE.BackSide}
        />
      </mesh>

      {/* 3. Outer Volumetric Corona Glow */}
      <mesh ref={glowOuterRef}>
        <sphereGeometry args={[4.2, 24, 24]} />
        <meshBasicMaterial
          color="#ff6600"
          transparent
          opacity={0.12}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          side={THREE.BackSide}
        />
      </mesh>

      {/* 4. Plasma Flare loops / solar ejecta */}
      <group ref={flaresRef}>
        {FLARE_CONFIGS.map((config, i) => (
          <mesh
            key={i}
            position={new THREE.Vector3(...config.pos).multiplyScalar(0.9)}
            rotation={flareRotations[i]}
          >
            <coneGeometry args={[0.25, 4.2 * config.scale, 12]} />
            <meshBasicMaterial
              color="#ffaa33"
              transparent
              opacity={0.35}
              blending={THREE.AdditiveBlending}
              depthWrite={false}
            />
          </mesh>
        ))}
      </group>

      {/* 5. Physically Realistic Dynamic Sunlight Sources */}
      {/* High-intensity main light source */}
      <pointLight 
        intensity={20.0} 
        distance={250} 
        decay={1.2} 
        color="#ffead0" 
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-camera-near={5}
        shadow-camera-far={100}
      />
      {/* Warm ambient filler light radiating outward */}
      <pointLight 
        intensity={10.0} 
        distance={80} 
        decay={1.5} 
        color="#ff8800" 
      />
    </group>
  );
}
