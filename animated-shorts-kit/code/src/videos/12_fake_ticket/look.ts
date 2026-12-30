// Golden-hour cobblestone street lighting matching the user's reference stills:
//   - Warm low orange sun vs. cool cobalt-violet sky & long shadows ('golden' = GOLDEN_C2!)
//   - Brief moody awning shadow pool ('workshop') for the 24.90 - 30.20s rookie flip reveal
//   - Zero extra floodlights or bloom wash inside set.tsx!
import type {Tod} from '../../engine/look/look';

export const TOD: [number, Tod][] = [
  [0, 'golden'],
  [24.90, 'workshop'],
  [30.20, 'golden'],
];

export const INTERIOR = {
  shots: ['awning'],
  centre: [0.2, 6.0] as [number, number],
  pool: [0.2, 0.9, 5.9] as [number, number, number],
  lamp: [0.2, 2.38, 6.2] as [number, number, number],
  lampPt: [0.2, 1.9, 6.3] as [number, number, number],
  cool: [-2.2, 2.0, 7.4] as [number, number, number],
  warm: [1.5, 2.1, 6.2] as [number, number, number],
};

export const MOOD = (_f: number) => 0;
