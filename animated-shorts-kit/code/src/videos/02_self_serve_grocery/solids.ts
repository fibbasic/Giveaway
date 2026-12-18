// Collision solids for grocery store shell, shelving runs, counter, workshop, and downtown street.
import {townSolids, type Box} from '../../engine/kits/downtown/townData';

const GROCERY_SOLIDS: Box[] = [
  // Exterior & interior store walls (doorway open at x in [-1.2, 1.2], z = 4)
  [-4.1, 4.1, 0, 3.7, -14.1, -13.9, 'grocery back wall'],
  [-4.1, -3.9, 0, 3.7, -14.1, 4.2, 'grocery left wall'],
  [3.9, 4.1, 0, 3.7, -14.1, 4.2, 'grocery right wall'],
  [-4.1, -1.22, 0, 3.7, 3.9, 4.25, 'grocery front wall L'],
  [1.22, 4.1, 0, 3.7, 3.9, 4.25, 'grocery front wall R'],
  [-1.25, 1.25, 2.6, 3.7, 3.9, 4.25, 'grocery front lintel'],

  // Sidewalk A-frame signs & awning poles
  [-4.05, -3.85, 0, 2.45, 5.05, 5.25, 'awning pole L'],
  [3.85, 4.05, 0, 2.45, 5.05, 5.25, 'awning pole R'],
  [-3.85, -3.45, 0, 1.25, 4.5, 5.0, 'sidewalk signpost L'],
  [-3.05, -2.35, 0, 0.95, 4.55, 5.15, 'chalkboard A-frame'],
  [2.25, 2.95, 0, 0.95, 4.55, 5.15, 'sign2 A-frame'],

  // Center aisle shelves
  [-1.8, -1.16, 0, 2.25, -11.9, -2.2, 'aisle shelf L'],
  [1.16, 1.8, 0, 2.25, -11.9, -2.2, 'aisle shelf R'],

  // Back wall shelving & left counter wall shelving
  [-3.9, -2.7, 0, 2.25, -13.9, -13.45, 'back shelf L'],
  [-0.85, 3.9, 0, 2.25, -13.9, -13.45, 'back shelf R'],
  [-3.9, -3.45, 0, 2.25, 0.5, 2.7, 'side wall shelf'],

  // Checkout counter & cash register
  [-3.28, -1.52, 0, 1.55, 1.15, 2.05, 'checkout counter'],

  // Endcap pyramids & entrance barrel/crates
  [-2.52, -1.88, 0, 0.8, -1.72, -1.08, 'endcap pyramid L'],
  [1.88, 2.52, 0, 0.8, -1.72, -1.08, 'endcap pyramid R'],
  [3.25, 3.92, 0, 0.68, 3.2, 3.9, 'pickle barrel'],
  [-3.8, -3.1, 0, 0.58, 2.85, 3.85, 'produce crates'],

  // Workshop room (x = 9.95 .. 14.05, z = -1.5 .. 4.0)
  [9.9, 14.1, 0, 3.25, -1.58, -1.42, 'workshop back wall'],
  [9.9, 10.05, 0, 3.25, -1.5, 4.0, 'workshop left wall'],
  [13.95, 14.1, 0, 3.25, -1.5, 4.0, 'workshop right wall'],
  [10.22, 12.58, 0, 1.12, -1.46, -0.72, 'workshop bench'],
  [12.72, 13.88, 0, 1.75, -1.42, -0.88, 'workshop shelf'],
  [9.95, 11.15, 0, 0.82, 0.72, 1.08, 'workshop sawhorse'],
  [13.22, 13.88, 0, 0.68, 0.65, 1.15, 'workshop crates'],
];

export const SOLIDS: Box[] = [...townSolids(), ...GROCERY_SOLIDS];
export const LOGIC_SOLIDS: Box[] = SOLIDS.filter((b) => b[2] < 1.0 && !b[6].startsWith('far car'));
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
