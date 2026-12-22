// Collision solids for 07_free_delivery: downtown town, grocery shell, shelves, and checkout displays.
import {townSolids, type Box} from '../../engine/kits/downtown/townData';

const STORY_SOLIDS: Box[] = [
  // Exterior & interior grocery store walls (doorway open at x in [-1.2, 1.2], z = 4)
  [-4.1, 4.1, 0, 3.7, -14.1, -13.9, 'grocery back wall'],
  [-4.1, -3.9, 0, 3.7, -14.1, 4.2, 'grocery left wall'],
  [3.9, 4.1, 0, 3.7, -14.1, 4.2, 'grocery right wall'],
  [-4.1, -1.22, 0, 3.7, 3.9, 4.25, 'grocery front wall L'],
  [1.22, 4.1, 0, 3.7, 3.9, 4.25, 'grocery front wall R'],
  [-1.25, 1.25, 2.6, 3.7, 3.9, 4.25, 'grocery front lintel'],

  // Grocery sidewalk awning poles & default chalkboards
  [-4.05, -3.85, 0, 2.45, 5.05, 5.25, 'awning pole L'],
  [3.85, 4.05, 0, 2.45, 5.05, 5.25, 'awning pole R'],
  [-3.85, -3.45, 0, 1.25, 4.5, 5.0, 'sidewalk signpost L'],
  [-3.05, -2.35, 0, 0.95, 4.55, 5.15, 'chalkboard A-frame'],
  [2.22, 3.04, 0, 1.18, 4.55, 5.3, 'cover placard'],

  // Center aisle shelves
  [-1.8, -1.16, 0, 2.25, -11.9, -2.2, 'aisle shelf L'],
  [1.16, 1.8, 0, 2.25, -11.9, -2.2, 'aisle shelf R'],

  // Back wall & side wall shelving
  [-3.9, -2.7, 0, 2.25, -13.9, -13.45, 'back shelf L'],
  [-0.85, 3.9, 0, 2.25, -13.9, -13.45, 'back shelf R'],
  [-3.9, -3.45, 0, 2.25, 0.5, 2.7, 'side wall shelf'],

  // Checkout counter & entrance props
  [-3.28, -1.52, 0, 1.55, 1.15, 2.05, 'checkout counter'],
  [-2.52, -1.88, 0, 0.8, -1.72, -1.08, 'endcap pyramid L'],
  [1.88, 2.52, 0, 0.8, -1.72, -1.08, 'endcap pyramid R'],
  [3.25, 3.92, 0, 0.68, 3.2, 3.9, 'pickle barrel'],
  [-3.8, -3.1, 0, 0.58, 2.85, 3.85, 'produce crates'],

  // Sidewalk hero delivery display table (clear of characters at z >= 6.20)
  [-0.62, 0.62, 0, 0.84, 5.02, 5.66, 'delivery table'],
  // Promo sign stands tucked cleanly behind table
  [-0.58, 0.58, 0, 2.15, 4.78, 5.0, 'hero promo stand'],

  // Interior aisle promo boards (z = -1.76, clear of aisle shelves at z <= -2.2)
  [-0.95, 0.95, 0, 2.05, -1.96, -1.72, 'aisle promo stands'],
];

export const SOLIDS: Box[] = [...townSolids(), ...STORY_SOLIDS];
export const LOGIC_SOLIDS: Box[] = SOLIDS.filter((b) => b[2] < 1.0 && !b[6].startsWith('far car'));
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
