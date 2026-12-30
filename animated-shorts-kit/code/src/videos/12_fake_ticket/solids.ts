// Solid bounding boxes for framing & logic checks in 12_fake_ticket
import {townSolids} from '../../engine/kits/downtown/townData';

type Box = [number, number, number, number, number, number, string];

// Hero weathered sage-beige 1984 boxy sedan parked curbside at x = 0, z = 9.45
export const HERO_CAR_SOLID: Box = [-2.08, 2.08, 0, 1.48, 8.60, 10.30, 'hero beige sedan'];
// Adjacent parked 1984 sedans along near curb
export const NEAR_CARS_SOLIDS: Box[] = [
  [-6.88, -2.72, 0, 1.48, 8.60, 10.30, 'parked olive sedan'],
  [-11.68, -7.52, 0, 1.48, 8.60, 10.30, 'parked cream sedan'],
  [4.72, 8.88, 0, 1.48, 8.60, 10.30, 'parked rust sedan'],
];
// Hero curb parking meter directly beside front bumper
export const HERO_METER_SOLID: Box = [2.22, 2.54, 0, 1.42, 7.82, 8.14, 'hero parking meter'];

export const SOLIDS: Box[] = [
  ...townSolids(),
  HERO_CAR_SOLID,
  ...NEAR_CARS_SOLIDS,
  HERO_METER_SOLID,
];

export const LOGIC_SOLIDS: Box[] = [
  ...townSolids().filter((b) => b[2] < 1.0 && !b[6].startsWith('far car')),
  HERO_CAR_SOLID,
  HERO_METER_SOLID,
];

export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
