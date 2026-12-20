// Light & mood story for 05_streetcar_scandal (US-targeted Streetcar + Downtown plot-twist experiment).
import type {Tod} from '../../engine/look/look';
import {SHOT_REAL as R} from './timeline';

export const TOD: [number, Tod][] = [
  [0, 'day'],
  [R.golden, 'day'],
  [R.plot, 'day'],
  [R.twist, 'golden'],
  [R.rip, 'day'],
  [R.court, 'golden'],
  [R.fine, 'day'],
  [R.outro, 'golden'],
];

export const INTERIOR = {
  shots: [] as string[],
  centre: [22.0, 11.7] as [number, number],
  pool: [22.0, 0.38, 11.7] as [number, number, number],
  lamp: [22.0, 2.45, 11.7] as [number, number, number],
  lampPt: [22.0, 2.2, 11.7] as [number, number, number],
  cool: [22.0, 2.2, 15.0] as [number, number, number],
  warm: [22.0, 2.5, 11.7] as [number, number, number],
};

/** Mild moody dusk drop on the secret corporate twist & 1949 court verdict beats. */
export const MOOD = (_f: number) => 0;
