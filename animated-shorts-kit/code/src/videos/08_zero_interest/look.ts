// Light & mood story for 08_zero_interest using real v2 engine presets + INTERIOR spotlight + blue-night MOOD.
import type {Tod} from '../../engine/look/look';
import {SHOT_REAL as R} from './timeline';

export const TOD: [number, Tod][] = [
  [0, 'day'],
  [R.bait, 'day'],
  [R.clock, 'day'],
  [R.miss, 'day'],
  [R.clause, 'workshop'],
  [R.shock, 'workshop'],
  [R.math, 'day'],
  [R.trap, 'day'],
  [R.loop, 'golden'],
];

// Practical-lit workshop interior inside THE OKLAHOMA NEWS (x = 9.95..14.05, z = -1.5..4.0)
export const INTERIOR = {
  shots: ['clause', 'shock'],
  centre: [12, 0.4] as [number, number],
  pool: [11.55, 0, -0.5] as [number, number, number],
  lamp: [11.65, 2.55, -0.2] as [number, number, number],
  lampPt: [11.65, 2.25, -0.35] as [number, number, number],
  cool: [12.9, 2.1, 3.0] as [number, number, number],
  warm: [11.65, 2.4, -0.2] as [number, number, number],
};

/**
 * Dramatic blue-night mood ramp on the `miss` beat (month 12, 1 day late)
 * so the warning sign and shocked face punch hard off the background.
 * Smooth fade-in and clean reset before the workshop INTERIOR spotlight takes over.
 */
export const MOOD = (f: number) => {
  const t = f / 30;
  const start = R.miss;
  const end = R.clause;
  if (t < start || t >= end) return 0;
  const inK = Math.min(1, (t - start) / 0.45);
  const outK = Math.min(1, (end - t) / 0.25);
  return 0.85 * Math.min(inK, outK);
};
