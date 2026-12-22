// Light & mood story for 07_free_delivery using untouched v2 engine presets (day, indoor, golden).
import type {Tod} from '../../engine/look/look';
import {SHOT_REAL as R} from './timeline';

export const TOD: [number, Tod][] = [
  [0, 'day'],
  [R.math, 'day'],
  [R.trap, 'indoor'],
  [R.tempt, 'indoor'],
  [R.snack, 'day'],
  [R.profit, 'day'],
  [R.gap, 'indoor'],
  [R.pile, 'indoor'],
  [R.loop, 'golden'],
];

/** 0 = bright lighting across the whole Short. */
export const MOOD = (_f: number) => 0;
