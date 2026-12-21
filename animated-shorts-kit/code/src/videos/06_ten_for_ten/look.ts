// Light & mood story for 06_ten_for_ten using untouched v2 engine presets (day, indoor, golden).
import type {Tod} from '../../engine/look/look';
import {SHOT_REAL as R} from './timeline';

export const TOD: [number, Tod][] = [
  [0, 'day'],
  [R.fake, 'day'],
  [R.anchor, 'indoor'],
  [R.leftdigit, 'indoor'],
  [R.receipt, 'day'],
  [R.loop, 'golden'],
];

/** 0 = bright lighting across the whole Short. */
export const MOOD = (_f: number) => 0;
