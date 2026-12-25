// Lightweight lighting mood presets borrowed from the NoCodeHack engine
// and adapted directly to animated-shorts-kit's Three.js rig + sky + fog format.

export type MoodName = 'dawn' | 'noon' | 'dusk' | 'night' | 'alpine';

export interface MoodPreset {
  name: MoodName;
  /** Normalized-friendly directional light vector (toward the sun/key) */
  sunDir: [number, number, number];
  sun: string;
  sunI: number;
  skyFill: string;
  groundFill: string;
  hemiI: number;
  amb: string;
  ambI: number;
  /** Edge rim light color & intensity for crisp character separation */
  rim: string;
  rimI: number;
  bounce: string;
  bounceI: number;
  /** Fog / atmospheric haze */
  fog: { color: string; near: number; far: number };
  /** Painted sky gradient stops [0..1, hex] */
  skyStops: [number, string][];
  /** Mix weights carried over from NoCodeHack SUNS table */
  dawnMix: number;
  stormMix: number;
  shadowRadius: number;
}

export const MOOD_PRESETS: Record<MoodName, MoodPreset> = {
  dawn: {
    name: 'dawn',
    sunDir: [-0.942, 0.255, 0.206],
    sun: '#ffbf80',
    sunI: 5.4,
    skyFill: '#8b9ad8',
    groundFill: '#c98e72',
    hemiI: 1.25,
    amb: '#b89ec6',
    ambI: 0.18,
    rim: '#ffcf91',
    rimI: 1.35,
    bounce: '#ffb074',
    bounceI: 0.34,
    fog: { color: '#f0b89e', near: 26, far: 165 },
    skyStops: [
      [0, '#444f9e'],
      [0.4, '#8b72b4'],
      [0.72, '#e49378'],
      [0.9, '#ffc788'],
      [1, '#f4ae84'],
    ],
    dawnMix: 1.0,
    stormMix: 0.0,
    shadowRadius: 12,
  },
  noon: {
    name: 'noon',
    sunDir: [-0.697, 0.68, 0.221],
    sun: '#fff3e2',
    sunI: 5.65,
    skyFill: '#b4b8dc',
    groundFill: '#c8ae9a',
    hemiI: 1.55,
    amb: '#c0c2dc',
    ambI: 0.22,
    rim: '#dceaff',
    rimI: 0.95,
    bounce: '#ffd8b0',
    bounceI: 0.3,
    fog: { color: '#bcd2ee', near: 18, far: 130 },
    skyStops: [
      [0, '#2f6fd0'],
      [0.42, '#5f9ae2'],
      [0.74, '#a9cdf0'],
      [0.88, '#d8e8f6'],
      [1, '#dfe6ee'],
    ],
    dawnMix: 0.0,
    stormMix: 0.0,
    shadowRadius: 12,
  },
  dusk: {
    name: 'dusk',
    sunDir: [0.856, 0.24, -0.35],
    sun: '#ffaa64',
    sunI: 4.8,
    skyFill: '#7f89c4',
    groundFill: '#aa7c72',
    hemiI: 1.15,
    amb: '#9a8bb8',
    ambI: 0.16,
    rim: '#ffc88e',
    rimI: 1.25,
    bounce: '#f29a6c',
    bounceI: 0.28,
    fog: { color: '#c48f9a', near: 22, far: 145 },
    skyStops: [
      [0, '#2d3770'],
      [0.38, '#625792'],
      [0.68, '#b8717e'],
      [0.86, '#f09b6c'],
      [1, '#d88c74'],
    ],
    dawnMix: 0.86,
    stormMix: 0.24,
    shadowRadius: 12,
  },
  night: {
    name: 'night',
    sunDir: [0.45, 0.62, -0.64],
    sun: '#8ab8ff',
    sunI: 2.2,
    skyFill: '#354b84',
    groundFill: '#2a2e48',
    hemiI: 0.82,
    amb: '#40507c',
    ambI: 0.24,
    rim: '#6ec4ff',
    rimI: 1.45,
    bounce: '#4c6ea8',
    bounceI: 0.18,
    fog: { color: '#1b2c52', near: 18, far: 120 },
    skyStops: [
      [0, '#091229'],
      [0.45, '#13244a'],
      [0.78, '#1e396c'],
      [1, '#264475'],
    ],
    dawnMix: 0.0,
    stormMix: 0.94,
    shadowRadius: 10,
  },
  alpine: {
    name: 'alpine',
    sunDir: [-0.824, 0.557, -0.105],
    sun: '#fff6ea',
    sunI: 5.9,
    skyFill: '#a8c6f2',
    groundFill: '#c2cde0',
    hemiI: 1.48,
    amb: '#bdd0ec',
    ambI: 0.22,
    rim: '#e0f0ff',
    rimI: 1.15,
    bounce: '#c8def6',
    bounceI: 0.34,
    fog: { color: '#c8def4', near: 24, far: 165 },
    skyStops: [
      [0, '#1e5cc2'],
      [0.4, '#4e8fe2'],
      [0.75, '#a6cef5'],
      [1, '#e6eff8'],
    ],
    dawnMix: 0.0,
    stormMix: 0.0,
    shadowRadius: 12,
  },
};

/** Scale a preset's sun direction vector to a shadow-casting directional light offset. */
export function sunOffsetFor(mood: MoodName, distance = 18): [number, number, number] {
  const [x, y, z] = MOOD_PRESETS[mood].sunDir;
  const len = Math.hypot(x, y, z) || 1;
  return [(x / len) * distance, (y / len) * distance, (z / len) * distance];
}
