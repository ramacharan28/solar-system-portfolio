import { useRef, useState, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import * as THREE from 'three';
import type { ModuleType } from '../App';
import { PlanetType, createPlanetTexture, createRingTexture } from './PlanetTextures';
import { SECTION_LABELS } from '../config/planets';

interface PlanetProps {
  displayName: string;
  section: ModuleType;
  orbitRadius: number;
  orbitSpeed: number;
  size: number;
  color: string;
  orbitColor: string;
  planetType: PlanetType;
  initialAngle: number;
  isActive: boolean;
  lowDetail: boolean;
  onClick: () => void;
  reportPosition: (pos: THREE.Vector3) => void;
}

export function Planet({
  displayName,
  section,
  orbitRadius,
  orbitSpeed,
  size,
  color,
  orbitColor,
  planetType,
  initialAngle,
  isActive,
  lowDetail,
  onClick,
  reportPosition,
}: PlanetProps) {
  const groupRef = useRef<THREE.Group>(null);
  const meshRef = useRef<THREE.Mesh>(null);
  const cloudsRef = useRef<THREE.Mesh>(null);
  const angleRef = useRef(initialAngle);
  const [hovered, setHovered] = useState(false);

  const segments = lowDetail ? 32 : 64;
  const texture = useMemo(() => createPlanetTexture(planetType), [planetType]);
  const ringTexture = useMemo(
    () => (planetType === 'ringed' ? createRingTexture() : null),
    [planetType],
  );

  // Orbit path calculations - pause orbiting if active/opened to let user read
  useFrame((_, delta) => {
    if (!isActive) {
      angleRef.current += delta * orbitSpeed;
    }
    
    const group = groupRef.current;
    if (group) {
      group.position.x = Math.cos(angleRef.current) * orbitRadius;
      group.position.z = Math.sin(angleRef.current) * orbitRadius;
      
      const worldPos = new THREE.Vector3();
      group.getWorldPosition(worldPos);
      reportPosition(worldPos);
    }
    
    // Smooth planetary rotation
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * 0.15;
    }
    // Separate slightly faster rotation for Earth clouds
    if (cloudsRef.current) {
      cloudsRef.current.rotation.y += delta * 0.22;
      cloudsRef.current.rotation.x += delta * 0.04;
    }
  });

  const scale = hovered || isActive ? 1.25 : 1.0;
  const highlight = hovered || isActive;
  const sectionLabel = section ? SECTION_LABELS[section] : 'SCENERY TELEMETRY';

  // Customize standard material roughness and metalness based on type
  const [roughness, metalness] = useMemo(() => {
    if (planetType === 'earth') return [0.35, 0.1];
    if (planetType === 'gas' || planetType === 'ringed' || planetType === 'uranus' || planetType === 'neptune') return [0.85, 0.0];
    return [0.75, 0.15]; // rocky planets
  }, [planetType]);

  // Procedural stats for HUD card
  const stats = useMemo(() => {
    return {
      temp: planetType === 'mercury' ? '430°C' : planetType === 'venus' ? '462°C' : planetType === 'earth' ? '15°C' : planetType === 'mars' ? '-63°C' : planetType === 'gas' ? '-108°C' : '-197°C',
      mass: (size * 10).toFixed(2) + ' E⊕',
      status: section ? 'NAV-LINKED' : 'AESTHETIC',
      sector: Math.floor(orbitRadius * 1.5).toString().padStart(2, '0')
    };
  }, [planetType, size, orbitRadius, section]);

  return (
    <group>
      {/* Thin elegant glowing orbit ring */}
      <mesh rotation={[-Math.PI / 2, 0, 0]}>
        <torusGeometry args={[orbitRadius, 0.008, 8, lowDetail ? 96 : 180]} />
        <meshBasicMaterial color="#00d4ff" transparent opacity={0.12} />
      </mesh>

      <group ref={groupRef}>
        {/* Main Planet Sphere */}
        <mesh
          ref={meshRef}
          scale={scale}
          castShadow
          receiveShadow
          onPointerOver={(e) => {
            e.stopPropagation();
            setHovered(true);
            document.body.style.cursor = 'pointer';
          }}
          onPointerOut={() => {
            setHovered(false);
            document.body.style.cursor = 'auto';
          }}
          onClick={(e) => {
            e.stopPropagation();
            if (section) {
              onClick();
            }
          }}
        >
          <sphereGeometry args={[size, segments, segments]} />
          <meshStandardMaterial
            map={texture}
            roughness={roughness}
            metalness={metalness}
            emissive={color}
            emissiveIntensity={0.03} // Extremely low emissive so it respects the Sun's light
          />
        </mesh>

        {/* Earth Cloud Layer */}
        {planetType === 'earth' && (
          <mesh ref={cloudsRef} scale={scale * 1.018}>
            <sphereGeometry args={[size, segments, segments]} />
            <meshStandardMaterial
              color="#ffffff"
              transparent
              opacity={0.3}
              depthWrite={false}
              blending={THREE.NormalBlending}
            />
          </mesh>
        )}

        {/* Saturn's Beautiful 3D Rings */}
        {planetType === 'ringed' && ringTexture && (
          <mesh rotation={[Math.PI / 2 - 0.18, 0, 0.05]} scale={scale} castShadow receiveShadow>
            <ringGeometry args={[size * 1.45, size * 2.85, lowDetail ? 48 : 80]} />
            <meshStandardMaterial
              map={ringTexture}
              side={THREE.DoubleSide}
              transparent
              depthWrite={false}
              opacity={0.9}
              roughness={0.7}
              metalness={0.1}
            />
          </mesh>
        )}

        {/* Atmosphere Silhouette Glow */}
        <mesh scale={scale * 1.08}>
          <sphereGeometry args={[size, 24, 24]} />
          <meshBasicMaterial
            color={color}
            transparent
            opacity={highlight ? 0.35 : 0.12}
            depthWrite={false}
            blending={THREE.AdditiveBlending}
            side={THREE.BackSide}
          />
        </mesh>

        {/* Hover Highlight Ring */}
        {highlight && (
          <mesh scale={scale * 1.25}>
            <sphereGeometry args={[size, 16, 16]} />
            <meshBasicMaterial
              color="#00d4ff"
              transparent
              opacity={0.08}
              depthWrite={false}
              blending={THREE.AdditiveBlending}
              side={THREE.BackSide}
            />
          </mesh>
        )}

        {/* Futuristic Leader HUD Overlay */}
        <Html 
          center 
          position={[0, size * scale + 0.5, 0]} 
          style={{ pointerEvents: 'none' }}
        >
          <div className="relative font-mono flex items-start select-none" style={{ width: '220px', height: '110px' }}>
            {/* SVG Connecting leader line (Stark HUD design) */}
            <svg 
              className="absolute left-0 bottom-0 pointer-events-none" 
              style={{
                width: '100px',
                height: '75px',
                transform: 'translate(-30px, -20px)',
                opacity: highlight ? 0.95 : 0.42,
                transition: 'opacity 0.25s ease'
              }}
              viewBox="0 0 100 75"
            >
              {/* Dot on planet */}
              <circle cx="85" cy="65" r="3" fill="#00ffff" />
              {/* Leader path */}
              <path 
                d="M 20 15 L 60 15 L 85 65" 
                fill="none" 
                stroke="#00ffff" 
                strokeWidth="1.2" 
                strokeDasharray={highlight ? "0" : "3,3"}
              />
            </svg>

            {/* Glowing Holographic Info Box */}
            <div 
              style={{
                position: 'absolute',
                left: '35px',
                top: '-15px',
                transform: highlight ? 'scale(1.04) translateY(-4px)' : 'scale(0.96)',
                transformOrigin: 'left bottom',
                transition: 'transform 0.25s cubic-bezier(0.2, 0.8, 0.2, 1), opacity 0.25s ease',
                opacity: highlight ? 1.0 : 0.65,
                width: '170px'
              }}
              className="glass-hud p-2.5 rounded border border-cyan-500/20 shadow-[0_0_15px_rgba(0,212,255,0.06)]"
            >
              {/* Header */}
              <div className="flex justify-between items-center border-b border-cyan-500/30 pb-1 mb-1">
                <span className="text-[10px] font-display font-black tracking-widest text-white glow-text">
                  {displayName}
                </span>
                <span className="text-[7px] text-[#00ffcc] font-mono tracking-wider">
                  SEC::{stats.sector}
                </span>
              </div>

              {/* Section Module Name */}
              <div className="text-[9px] text-[#00d4ff] font-display font-medium tracking-wider mb-1">
                {sectionLabel.toUpperCase()}
              </div>

              {/* Telemetry info (visible on hover) */}
              <div 
                className="space-y-[2px] text-[7px] text-cyan-300/80 font-mono border-t border-cyan-500/10 pt-1"
                style={{
                  height: highlight ? 'auto' : '0px',
                  opacity: highlight ? 1 : 0,
                  overflow: 'hidden',
                  transition: 'height 0.25s ease, opacity 0.2s ease'
                }}
              >
                <div>TEMP :: {stats.temp}</div>
                <div>MASS :: {stats.mass}</div>
                <div>SYNC :: {stats.status}</div>
              </div>
            </div>
          </div>
        </Html>
      </group>
    </group>
  );
}
