// Light story for 09_decoy_coffee — uses our hybrid/lighting.ts mood helper + smooth blue-night MOOD drop on the whispered "decoy" reveal!
import type {Tod} from '../../engine/look/look';
import {ease, MOOD_PRESETS} from '../../engine/hybrid';

// TOD changes strictly on hard cuts:
//   0.00s - 14.37s : crisp daylight cafe street
//   14.37s - 16.49s: golden hour barista smirk
//   16.49s - 26.22s: daylight/night spotlight decoy reveal (MOOD drops to blue-night!)
//   26.22s - 30.65s: golden hour "feels like a bargain"
//   30.65s - 35.00s: crisp daylight loop back to Frame 1!
export const TOD: [number, Tod][] = [
  [0, 'day'],
  [14.37, 'golden'],
  [16.49, 'day'],
  [26.22, 'golden'],
  [30.65, 'day'],
];

// Reference hybrid presets so color contrast matches our NoCodeHack-borrowed rim/key palette.
export const HYBRID_MOODS = {
  hook: MOOD_PRESETS.noon,
  smile: MOOD_PRESETS.dusk,
  decoy: MOOD_PRESETS.night,
  bargain: MOOD_PRESETS.dawn,
};

export const INTERIOR = {
  shots: [] as string[],
  centre: [0, 6.75] as [number, number],
  pool: [0, 1.0, 6.75] as [number, number, number],
  lamp: [0, 3.6, 6.9] as [number, number, number],
  lampPt: [0, 2.5, 6.9] as [number, number, number],
  cool: [-2.4, 2.3, 8.2] as [number, number, number],
  warm: [2.2, 2.8, 6.9] as [number, number, number],
};

/** Smooth blue-night spotlight drop (0..0.92) right on the whispered "It is a decoy" reveal! */
export const MOOD = (f: number) => {
  const t = f / 30;
  const inDrop = ease(16.45, 19.35, t);
  const outDrop = 1 - ease(25.75, 26.55, t);
  return 0.88 * inDrop * outDrop;
};
