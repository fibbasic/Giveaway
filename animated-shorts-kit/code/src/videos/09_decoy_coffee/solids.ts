// Solid bounding boxes for framing & logic checks in 09_decoy_coffee
import {townSolids} from '../../engine/kits/downtown/townData';

type Box = [number, number, number, number, number, number, string];

// Espresso bar counter placed cleanly in front of grocery awning (awning ends z=5.16)
export const COUNTER_SOLID: Box = [-1.75, 1.75, 0, 1.0, 6.32, 7.18, 'coffee counter'];
export const MENU_SOLID: Box = [-1.95, 1.95, 1.95, 3.35, 5.52, 5.78, 'menu board'];

export const SOLIDS: Box[] = [...townSolids(), COUNTER_SOLID, MENU_SOLID];
export const LOGIC_SOLIDS: Box[] = [
  ...townSolids().filter((b) => b[2] < 1.0 && !b[6].startsWith('far car')),
  COUNTER_SOLID,
];
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
