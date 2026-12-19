// Light & mood story for 03_sliced_bread using v2 engine presets (day, indoor, workshop, golden).
import type {Tod} from '../../engine/look/look';
import {SHOT_REAL as R} from './timeline';

export const TOD: [number, Tod][] = [
  [0, 'day'],
  [R.whole, 'indoor'],
  [R.mocked, 'day'],
  [R.fire, 'workshop'],
  [R.pins, 'indoor'],
  [R.turn, 'workshop'],
  [R.boom, 'day'],
  [R.karma, 'golden'],
];

export const INTERIOR = {
  shots: ['fire', 'turn'],
  centre: [12, 0.4] as [number, number],
  pool: [11.55, 0, -0.5] as [number, number, number],
  lamp: [11.65, 2.55, -0.2] as [number, number, number],
  lampPt: [11.65, 2.25, -0.35] as [number, number, number],
  cool: [12.9, 2.1, 3.0] as [number, number, number],
  warm: [11.65, 2.4, -0.2] as [number, number, number],
};

/** 0 = bright lighting across the whole video (mood shifts come from TOD presets). */
export const MOOD = (_f: number) => 0;
