// Collision solids for 08_zero_interest: downtown town, FIRST NATIONAL BANK sidewalk hero props, and workshop room.
import {townSolids, type Box} from '../../engine/kits/downtown/townData';

const STORY_SOLIDS: Box[] = [
  // Workshop room interior (x = 9.95..14.05, z = -1.5..4.0)
  [9.9, 14.1, 0, 3.25, -1.58, -1.42, 'workshop back wall'],
  [9.9, 10.05, 0, 3.25, -1.5, 4.0, 'workshop left wall'],
  [13.95, 14.1, 0, 3.25, -1.5, 4.0, 'workshop right wall'],
  [10.22, 12.58, 0, 1.12, -1.46, -0.72, 'workshop bench'],
  [12.72, 13.88, 0, 1.75, -1.42, -0.88, 'workshop shelf'],
  [9.95, 11.15, 0, 0.82, 0.72, 1.08, 'workshop sawhorse'],
  [13.22, 13.88, 0, 0.68, 0.65, 1.15, 'workshop crates'],

  // Bank sidewalk hero display table & sign stand (centered x=22.4, clear of hydrant [20.5, 7.6] & lamp [24.75, 7.9])
  [21.86, 22.94, 0, 0.82, 5.14, 5.66, 'bank display table'],
  [21.74, 23.06, 0, 2.28, 4.78, 5.02, 'bank hero sign stand'],

  // Workshop hero fine-print board tucked above back of bench (z = -1.36)
  [10.8, 12.16, 0.9, 2.38, -1.44, -1.24, 'workshop clause stand'],
];

export const SOLIDS: Box[] = [...townSolids(), ...STORY_SOLIDS];
export const LOGIC_SOLIDS: Box[] = SOLIDS.filter((b) => b[2] < 1.0 && !b[6].startsWith('far car'));
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
