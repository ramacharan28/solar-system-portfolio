import type { ModuleType } from '../App';
import type { PlanetType } from '../components/PlanetTextures';

export interface PlanetConfig {
  id: string;
  displayName: string;
  section: ModuleType;
  orbitRadius: number;
  size: number;
  color: string;
  orbitColor: string;
  planetType: PlanetType;
  orbitSpeed: number;
  initialAngle: number;
}

/** Relative orbital layout — scaled for cinematic top-down view */
export const PLANETS: PlanetConfig[] = [
  {
    id: 'mercury',
    displayName: 'MERCURY',
    section: 'ABOUT',
    orbitRadius: 6.5,
    size: 0.35,
    color: '#8b857a',
    orbitColor: '#00d4ff',
    planetType: 'mercury',
    orbitSpeed: 0.08,
    initialAngle: 0.4,
  },
  {
    id: 'venus',
    displayName: 'VENUS',
    section: 'SKILLS',
    orbitRadius: 9.0,
    size: 0.55,
    color: '#d5a75c',
    orbitColor: '#00d4ff',
    planetType: 'venus',
    orbitSpeed: 0.06,
    initialAngle: 1.8,
  },
  {
    id: 'earth',
    displayName: 'EARTH',
    section: 'PROJECTS',
    orbitRadius: 12.0,
    size: 0.65,
    color: '#2b82c9',
    orbitColor: '#00d4ff',
    planetType: 'earth',
    orbitSpeed: 0.045,
    initialAngle: 3.2,
  },
  {
    id: 'mars',
    displayName: 'MARS',
    section: 'EXPERIENCE',
    orbitRadius: 15.0,
    size: 0.45,
    color: '#c1440e',
    orbitColor: '#00d4ff',
    planetType: 'mars',
    orbitSpeed: 0.035,
    initialAngle: 4.6,
  },
  {
    id: 'jupiter',
    displayName: 'JUPITER',
    section: 'RESUME',
    orbitRadius: 21.0,
    size: 1.4,
    color: '#b07f35',
    orbitColor: '#00d4ff',
    planetType: 'gas',
    orbitSpeed: 0.02,
    initialAngle: 0.9,
  },
  {
    id: 'saturn',
    displayName: 'SATURN',
    section: null,
    orbitRadius: 26.0,
    size: 1.15,
    color: '#e2bf7d',
    orbitColor: '#00d4ff',
    planetType: 'ringed',
    orbitSpeed: 0.015,
    initialAngle: 2.4,
  },
  {
    id: 'uranus',
    displayName: 'URANUS',
    section: null,
    orbitRadius: 31.0,
    size: 0.85,
    color: '#4b70dd',
    orbitColor: '#00d4ff',
    planetType: 'uranus',
    orbitSpeed: 0.01,
    initialAngle: 5.1,
  },
  {
    id: 'neptune',
    displayName: 'NEPTUNE',
    section: 'CONTACT',
    orbitRadius: 36.0,
    size: 0.8,
    color: '#274687',
    orbitColor: '#00d4ff',
    planetType: 'neptune',
    orbitSpeed: 0.008,
    initialAngle: 3.9,
  },
];

export const SECTION_LABELS: Record<NonNullable<ModuleType>, string> = {
  ABOUT: 'About',
  SKILLS: 'Skills',
  PROJECTS: 'Projects',
  EXPERIENCE: 'Experience',
  RESUME: 'Resume',
  CONTACT: 'Contact',
};
