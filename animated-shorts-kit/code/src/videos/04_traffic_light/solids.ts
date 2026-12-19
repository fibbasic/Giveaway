// Collision solids for 04_traffic_light: downtown town, grocery shell, workshop, signal pole, and A-frame sign.
import {townSolids, type Box} from '../../engine/kits/downtown/townData';

const STORY_SOLIDS: Box[] = [
  // Grocery store walls (keeps camera/people checks accurate for downtown block)
  [-4.1, 4.1, 0, 3.7, -14.1, -13.9, 'grocery back wall'],
  [-4.1, -3.9, 0, 3.7, -14.1, 4.2, 'grocery left wall'],
  [3.9, 4.1, 0, 3.7, -14.1, 4.2, 'grocery right wall'],
  [-4.1, -1.22, 0, 3.7, 3.9, 4.25, 'grocery front wall L'],
  [1.22, 4.1, 0, 3.7, 3.9, 4.25, 'grocery front wall R'],
  [-1.25, 1.25, 2.6, 3.7, 3.9, 4.25, 'grocery front lintel'],
  [-4.05, -3.85, 0, 2.45, 5.05, 5.25, 'awning pole L'],
  [3.85, 4.05, 0, 2.45, 5.05, 5.25, 'awning pole R'],
  [-3.85, -3.45, 0, 1.25, 4.5, 5.0, 'sidewalk signpost L'],
  [-3.05, -2.35, 0, 0.95, 4.55, 5.15, 'chalkboard A-frame'],
  [2.25, 2.95, 0, 0.95, 4.55, 5.15, 'sign2 A-frame'],

  // Workshop room (x = 9.95 .. 14.05, z = -1.5 .. 4.0)
  [9.9, 14.1, 0, 3.25, -1.58, -1.42, 'workshop back wall'],
  [9.9, 10.05, 0, 3.25, -1.5, 4.0, 'workshop left wall'],
  [13.95, 14.1, 0, 3.25, -1.5, 4.0, 'workshop right wall'],
  [10.22, 12.58, 0, 1.12, -1.46, -0.72, 'workshop bench'],
  [12.72, 13.88, 0, 1.75, -1.42, -0.88, 'workshop shelf'],
  [9.95, 11.15, 0, 0.82, 0.72, 1.08, 'workshop sawhorse'],
  [13.22, 13.88, 0, 0.68, 0.65, 1.15, 'workshop crates'],

  // Story props: traffic signal pole on open curb spot (clear of grocery doors and lamps)
  [1.76, 2.24, 0, 3.45, 6.86, 7.34, 'signal pole'],
  // Story props: wooden horse-cart debris prop on curb corner during crash beats? Keep clear of people.
  [-2.62, -1.88, 0, 0.95, 8.95, 9.65, 'cart wheel prop'],
];

export const SOLIDS: Box[] = [...townSolids(), ...STORY_SOLIDS];
export const LOGIC_SOLIDS: Box[] = SOLIDS.filter((b) => b[2] < 1.0 && !b[6].startsWith('far car'));
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
