// Light story for 11_pizza_math — warm wood-fire artisan pizzeria vs midnight-blue blueprint math lab!
import type {Tod} from '../../engine/look/look';
import {ease, MOOD_PRESETS} from '../../engine/hybrid';

//   0.00 -  7.84s : warm golden pizzeria hook & counter
//   7.84 -  9.66s : rich golden-hour chef victory smirk!
//   9.66 - 24.42s : cool midnight-blue math lab (MOOD drops for stark glowing neon pizza proof!)
//  24.42 - 28.03s : warm pizzeria YES/NO loop straight back into Frame 1!
export const TOD: [number, Tod][] = [
  [0, 'golden'],
  [7.84, 'golden'],
  [9.66, 'day'],
  [24.42, 'golden'],
];

export const HYBRID_MOODS = {
  pizzeria: MOOD_PRESETS.dusk,
  smirk: MOOD_PRESETS.dawn,
  mathLab: MOOD_PRESETS.night,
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

// Deep blue-night drop across the entire math lab reveal (9.66 - 24.42s)
export const MOOD = (f: number) => {
  const t = f / 30;
  return 0.88 * ease(9.58, 9.95, t) * (1 - ease(24.10, 24.50, t));
};
