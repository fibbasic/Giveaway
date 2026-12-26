// Light story for 10_popcorn_trap — warm golden cinema lobby vs cool blue-night theater auditorium reveal!
import type {Tod} from '../../engine/look/look';
import {ease, MOOD_PRESETS} from '../../engine/hybrid';

// TOD changes strictly on hard cuts:
//   0.00 -  5.99s : bright warm lobby ("Movie theaters... $12 ticket")
//   5.99 -  9.76s : dark moody auditorium ("Nope. Most goes to Hollywood.")
//   9.76 - 13.03s : warm lobby ("So why is a bucket of popcorn $12 too?")
//  13.03 - 15.38s : golden-hour boss victory smirk!
//  15.38 - 21.68s : deep blue-night auditorium spotlight reveal ("<$1 cost... huge profit jump!")
//  21.68 - 30.86s : warm lobby snack-bar trap & BUY/SNEAK loop!
export const TOD: [number, Tod][] = [
  [0, 'golden'],
  [5.99, 'day'],
  [9.76, 'golden'],
  [13.03, 'golden'],
  [15.38, 'day'],
  [21.68, 'golden'],
];

export const HYBRID_MOODS = {
  lobby: MOOD_PRESETS.dusk,
  auditorium: MOOD_PRESETS.night,
  smirk: MOOD_PRESETS.dawn,
};

// Keep empty so Video.tsx follows each room's live camera X (x=0 Lobby vs x=32 Auditorium)
export const INTERIOR = {
  shots: [] as string[],
  centre: [0, 2.0] as [number, number],
  pool: [0, 1.0, 2.0] as [number, number, number],
  lamp: [0, 4.2, 2.2] as [number, number, number],
  lampPt: [0, 3.0, 2.2] as [number, number, number],
  cool: [-2.8, 2.6, 4.2] as [number, number, number],
  warm: [2.4, 2.8, 2.4] as [number, number, number],
};

// Smooth atmospheric drop into blue-night inside the Auditorium during Hollywood split & Profit reveal!
export const MOOD = (f: number) => {
  const t = f / 30;
  const hollywoodDip = 0.72 * ease(5.92, 6.25, t) * (1 - ease(9.45, 9.80, t));
  const profitDip = 0.88 * ease(15.30, 15.75, t) * (1 - ease(21.35, 21.75, t));
  return Math.max(hollywoodDip, profitDip);
};
