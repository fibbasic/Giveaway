// Collision solids for 05_streetcar_scandal: downtown town solids + custom story signs.
import {townSolids, type Box} from '../../engine/kits/downtown/townData';

const STORY_SOLIDS: Box[] = [
  // Story sign boards near FIRST NATIONAL BANK (x = 19.4..25.4) — kept clear of sidewalk cast at z = 6.2..6.6
  [19.4, 21.0, 0, 2.3, 4.9, 5.2, 'signboard left'],
  [23.2, 24.4, 0, 2.3, 4.9, 5.2, 'signboard right'],
  [20.0, 21.1, 0, 0.9, 5.3, 6.0, 'tire stack'],
];

export const SOLIDS: Box[] = [...townSolids(), ...STORY_SOLIDS];
export const LOGIC_SOLIDS: Box[] = SOLIDS.filter((b) => b[2] < 1.0 && !b[6].startsWith('far car'));
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
