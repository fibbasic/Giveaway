// Light & mood story for 02_self_serve_grocery using v2 engine presets (day, workshop, indoor, golden).
import type {Tod} from '../../engine/look/look';
import {SHOT_REAL as R} from './timeline';

export const TOD: [number, Tod][] = [
  [0, 'indoor'],
  [R.mocked, 'day'],
  [R.build, 'workshop'],
  [R.turn, 'indoor'],
  [R.test, 'day'],
  [R.boom, 'indoor'],
  [R.karma, 'golden'],
];

export const INTERIOR = {
  shots: ['build'],
  centre: [12, 0.4] as [number, number],
  pool: [11.7, 0, -0.4] as [number, number, number],
  lamp: [11.7, 2.55, -0.2] as [number, number, number],
  lampPt: [11.7, 2.25, -0.3] as [number, number, number],
  cool: [12.8, 2.1, 3.0] as [number, number, number],
  warm: [11.7, 2.4, -0.2] as [number, number, number],
};

/** 0 = bright day store across the whole video */
export const MOOD = (_f: number) => 0;
