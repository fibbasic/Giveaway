// Solid bounding boxes for framing & logic checks in 11_pizza_math (reusing the kit's downtown street world!)
import {townSolids} from '../../engine/kits/downtown/townData';

type Box = [number, number, number, number, number, number, string];

// Waist-height 0.68m sidewalk pizza stand counter placed cleanly in front of grocery awning (awning ends z=5.16).
// Character chins sit at y=0.84m, eyes at y=1.11m -> 100% unobstructed face & smirk framing!
export const COUNTER_SOLID: Box = [-1.80, 1.80, 0, 0.68, 6.30, 7.20, 'pizza counter'];
export const MENU_SOLID: Box = [-1.95, 1.95, 2.00, 3.30, 5.52, 5.78, 'pizza menu board'];

export const SOLIDS: Box[] = [...townSolids(), COUNTER_SOLID, MENU_SOLID];
export const LOGIC_SOLIDS: Box[] = [
  ...townSolids().filter((b) => b[2] < 1.0 && !b[6].startsWith('far car')),
  COUNTER_SOLID,
];
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
