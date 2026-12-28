// Light story for 11_pizza_math — bright sunlit single-location artisan pizzeria ALL the way through (ZERO dark scenes!).
import type {Tod} from '../../engine/look/look';
import {MOOD_PRESETS} from '../../engine/hybrid';

//   0.00 -  7.84s : bright sunlit daylight pizzeria hook & counter
//   7.84 -  9.66s : rich golden-hour chef victory smirk close-up!
//   9.66 - 24.42s : crisp sunlit daylight pizzeria pizza-math proof (bright, warm & crystal-clear!)
//  24.42 - 28.03s : warm golden-hour YES/NO loop straight back into Frame 1!
export const TOD: [number, Tod][] = [
  [0, 'day'],
  [7.84, 'golden'],
  [9.66, 'day'],
  [24.42, 'golden'],
];

export const HYBRID_MOODS = {
  pizzeria: MOOD_PRESETS.noon,
  smirk: MOOD_PRESETS.dusk,
  proof: MOOD_PRESETS.noon,
  loop: MOOD_PRESETS.dawn,
};

export const INTERIOR = {
  shots: [] as string[],
  centre: [0, 2.0] as [number, number],
  pool: [0, 1.0, 2.0] as [number, number, number],
  lamp: [0, 4.2, 2.2] as [number, number, number],
  lampPt: [0, 3.0, 2.2] as [number, number, number],
  cool: [-2.8, 2.6, 4.2] as [number, number, number],
  warm: [2.4, 2.8, 2.4] as [number, number, number],
};

// Keep the entire Short bright and sunny — zero dark/night MOOD drops!
export const MOOD = (_f: number) => 0;
