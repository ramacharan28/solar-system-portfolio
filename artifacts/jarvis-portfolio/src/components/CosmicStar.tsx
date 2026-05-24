import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const vertexShader = `
  varying vec2 vUv;
  varying vec3 vNormal;
  void main() {
    vUv = uv;
    vNormal = normalize(normalMatrix * normal);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const fragmentShader = `
  uniform float uTime;
  varying vec2 vUv;
  varying vec3 vNormal;

  float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float noise(vec2 p) {
    vec2 i = floor(p); vec2 f = fract(p);
    float a = hash(i); float b = hash(i + vec2(1,0));
    float c = hash(i + vec2(0,1)); float d = hash(i + vec2(1,1));
    vec2 u = f*f*(3.0-2.0*f);
    return mix(a, b, u.x) + (c-a)*u.y*(1.0-u.x) + (d-b)*u.x*u.y;
  }

  void main() {
    vec2 uv = vUv + vec2(uTime * 0.05, uTime * 0.03);
    float n = noise(uv * 4.0) * 0.5 + noise(uv * 8.0 + 0.5) * 0.25 + noise(uv * 16.0) * 0.125;
    float rim = 1.0 - max(dot(vNormal, vec3(0,0,1)), 0.0);
    vec3 hotCore = vec3(1.0, 0.95, 0.8);
    vec3 midFlame = vec3(1.0, 0.5, 0.05);
    vec3 outerFlame = vec3(0.8, 0.1, 0.0);
    vec3 col = mix(hotCore, midFlame, n);
    col = mix(col, outerFlame, rim * 0.6);
    col += vec3(1.0, 0.8, 0.3) * pow(rim, 3.0) * 0.5;
    gl_FragColor = vec4(col, 1.0);
  }
`;

export function CosmicStar() {
  const groupRef = useRef<THREE.Group>(null);
  const coreRef = useRef<THREE.Mesh>(null);
  const ringsRef = useRef<THREE.Group>(null);
  const flaresRef = useRef<THREE.Group>(null);
  const shaderRef = useRef<THREE.ShaderMaterial>(null);

  useFrame((state) => {
    const time = state.clock.elapsedTime;
    
    if (shaderRef.current) {
      shaderRef.current.uniforms.uTime.value = time;
    }

    if (groupRef.current && coreRef.current && ringsRef.current && flaresRef.current) {
      coreRef.current.scale.setScalar(1 + Math.sin(time * 2) * 0.02);
      
      let i = 0;
      ringsRef.current.children.forEach((ring) => {
        i++;
        ring.rotation.x += 0.005 * i;
        ring.rotation.y += 0.003 * i;
      });

      flaresRef.current.rotation.y = time * 0.1;
      flaresRef.current.rotation.z = time * 0.05;
    }
  });

  const flarePositions = [
    [0, 3, 0], [0, -3, 0], [3, 0, 0], [-3, 0, 0], [0, 0, 3], [0, 0, -3]
  ];

  return (
    <group ref={groupRef}>
      {/* Core Star */}
      <mesh ref={coreRef}>
        <sphereGeometry args={[3, 64, 64]} />
        <shaderMaterial 
          ref={shaderRef}
          vertexShader={vertexShader}
          fragmentShader={fragmentShader}
          uniforms={{ uTime: { value: 0 } }}
        />
      </mesh>

      {/* Corona Glow */}
      <mesh scale={1.5}>
        <sphereGeometry args={[3, 32, 32]} />
        <meshBasicMaterial color="#ff8800" transparent opacity={0.2} depthWrite={false} blending={THREE.AdditiveBlending} side={THREE.BackSide} />
      </mesh>

      {/* Solar Flares */}
      <group ref={flaresRef}>
        {flarePositions.map((pos, i) => (
          <mesh key={i} position={new THREE.Vector3(...pos).multiplyScalar(0.8)} rotation={[Math.random() * Math.PI, Math.random() * Math.PI, 0]}>
            <coneGeometry args={[0.2, 4, 16]} />
            <meshBasicMaterial color="#ffaa00" transparent opacity={0.6} blending={THREE.AdditiveBlending} depthWrite={false} />
          </mesh>
        ))}
      </group>

      {/* Lights */}
      <pointLight intensity={8} distance={80} color="#ffaa44" />
      <pointLight intensity={4} distance={40} color="#ffffff" />

      {/* Glow Aura */}
      <mesh>
        <sphereGeometry args={[3.5, 32, 32]} />
        <meshBasicMaterial color="#ffaa00" transparent opacity={0.15} depthWrite={false} side={THREE.BackSide} />
      </mesh>

      {/* Energy Rings */}
      <group ref={ringsRef}>
        {[4, 5.5, 7].map((radius, i) => (
          <mesh key={i} rotation={[Math.random() * Math.PI, Math.random() * Math.PI, 0]}>
            <torusGeometry args={[radius, 0.05, 16, 100]} />
            <meshBasicMaterial color="#ffaa00" transparent opacity={0.3} blending={THREE.AdditiveBlending} />
          </mesh>
        ))}
      </group>
    </group>
  );
}
