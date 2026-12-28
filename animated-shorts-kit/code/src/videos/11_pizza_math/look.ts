// Light story for 11_pizza_math — uses the kit's crisp calibrated sunlit daylight + warm golden hour (zero bloom wash, zero dark scenes!).
import type {Tod} from '../../engine/look/look';

//   0.00 -  7.84s : crisp sunlit daylight street pizza stand
//   7.84 -  9.66s : warm golden-hour chef smirk close-up
//   9.66 - 24.42s : crisp sunlit daylight pizza-area comparison (sharp signs & textures!)
//  24.42 - 28.03s : crisp sunlit daylight loop straight back to Frame 1
export const TOD: [number, Tod][] = [
  [0, 'day'],
  [7.84, 'golden'],
  [9.66, 'day'],
  [24.42, 'day'],
];

export const INTERIOR = {
  shots: [] as string[],
  centre: [0, 6.75] as [number, number],
  pool: [0, 1.0, 6.75] as [number, number, number],
  lamp: [0, 3.6, 6.9] as [number, number, number],
  lampPt: [0, 2.5, 6.9] as [number, number, number],
  cool: [-2.4, 2.3, 8.2] as [number, number, number],
  warm: [2.2, 2.8, 6.9] as [number, number, number],
};

// Keep mood = 0 so daylight stays crisp, clear, and consistent throughout.
export const MOOD = (_f: number) => 0;
