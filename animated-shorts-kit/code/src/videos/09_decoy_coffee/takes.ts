// Subject-driven camera takes for 09_decoy_coffee — fast-paced cuts, arcs, Dutch tilt, dolly-zoom, hits & loop ending.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';

// Named 3D props matching set.tsx geometry (center + half-extents)
export const PROPS: Props = {
  menu: [[0, 2.55, 5.68], [1.9, 0.62, 0.25]],
  cups: [[0, 1.24, 6.72], [1.35, 0.36, 0.35]],
  smallcup: [[-0.95, 1.18, 6.72], [0.36, 0.32, 0.35]],
  medcup: [[0, 1.24, 6.72], [0.38, 0.36, 0.35]],
  largecup: [[0.95, 1.32, 6.72], [0.42, 0.44, 0.35]],
  counter: [[0, 1.05, 6.72], [1.85, 0.6, 0.5]],
};

export const TAKES: Take[] = [
  // 0.00 - 2.75: Frame-1 visual hook — tight wide establishing the barista, cups & confused customer, pushing onto decoy cup
  {
    name: 'hook',
    why: 'immediate visual hook showing barista, 3 cups, and customer reacting',
    keys: [
      K(R.hook, ['baker', 'youngman'], 'FS', 6, 6, 44, {push: 1.08, settle: [0.09, 0.32]}),
      K(T('hook', 'medium'), 'prop:medcup', 'MS', -10, 14, 38, {move: 'dolly', lead: 0.22, dur: 0.65, push: 1.12}),
    ],
  },

  // 2.75 - 5.45: Menu reveal -> whip down to Small $2.00 cup
  {
    name: 'menu',
    why: 'punchy pan onto overhead menu board then drop to Small $2 cup',
    keys: [
      K(R.menu, 'prop:menu', 'MS', 0, 2, 42, {push: 1.07, settle: [0.08, 0.26]}),
      K(T('menu', 'Small'), 'prop:smallcup', 'MS', -12, 16, 36, {move: 'pan', lead: 0.14, dur: 0.48, push: 1.1}),
    ],
  },

  // 5.45 - 9.03: Slide across Medium $4.50 -> slam to Large $5.00
  {
    name: 'prices',
    why: 'left-to-right comparison across Medium $4.50 and Large $5.00',
    keys: [
      K(R.prices, 'prop:medcup', 'MS', -4, 16, 36, {push: 1.1, settle: [0.07, 0.22]}),
      K(T('prices', 'Large'), 'prop:largecup', 'MS', 14, 15, 36, {move: 'arc', lead: 0.14, dur: 0.42, push: 1.14}),
    ],
  },

  // 9.03 - 11.91: "Wait, fifty cents more for the giant cup?" — shocked MCU + dolly zoom!
  {
    name: 'wait',
    why: 'customer realization with subtle vertigo zoom',
    keys: [
      K(R.wait, 'youngman', 'MCU', -16, 3, 44, {fov1: 31, push: 1.12, roll: -2, roll1: 2, settle: [0.08, 0.24]}),
    ],
  },

  // 11.91 - 14.37: "You feel like a genius grabbing the large." — proud low angle
  {
    name: 'genius',
    why: 'heroic angle on customer celebrating the Large choice',
    keys: [
      K(R.genius, 'arms:youngman', 'MS', -18, -2, 42, {push: 1.1, settle: [0.07, 0.28]}),
    ],
  },

  // 14.37 - 16.49: "Until the barista smiles." — golden-hour smirk + slight Dutch tilt
  {
    name: 'smile',
    why: 'golden-hour ominous barista smirk',
    keys: [
      K(R.smile, 'baker', 'MCU', 14, 2, 36, {push: 1.14, roll: 3, roll1: 0, settle: [0.08, 0.28]}),
    ],
  },

  // 16.49 - 20.00: Blue-night drop begins — slow sinister push onto the $4.50 Medium cup
  {
    name: 'turn',
    why: 'mood shifts to night spotlight over the decoy cup',
    keys: [
      K(R.turn, ['baker', 'prop:cups'], 'MS', 8, 10, 42, {push: 1.09, settle: [0.06, 0.35]}),
      K(T('turn', 'never'), 'prop:medcup', 'CU', 0, 15, 34, {move: 'dolly', lead: 0.28, dur: 0.78, push: 1.1}),
    ],
  },

  // 20.00 - 21.53: "It is a decoy." — tight locked spotlight hero shot with dramatic tilt
  {
    name: 'decoy',
    why: 'peak decoy reveal under blue-night spotlight',
    keys: [
      K(R.decoy, 'prop:medcup', 'CU', -8, 14, 34, {push: 1.16, roll: -3.5, roll1: 0, settle: [0.1, 0.2]}),
    ],
  },

  // 21.53 - 26.22: "Without it, you compare a $2 small to a $5 large, and pick the small."
  {
    name: 'compare',
    why: 'wide look showing empty middle gap, then customer picking Small',
    keys: [
      K(R.compare, 'prop:cups', 'MS', 0, 16, 40, {push: 1.06, settle: [0.07, 0.25]}),
      K(T('compare', 'small'), 'prop:smallcup', 'MS', -12, 16, 36, {move: 'arc', lead: 0.16, dur: 0.55, push: 1.08}),
      K(T('compare', 'large'), 'prop:largecup', 'MS', 14, 16, 36, {move: 'whip', lead: 0.12, dur: 0.36, push: 1.06}),
      K(T('compare', 'pick'), 'youngman', 'MS', -10, 4, 42, {move: 'pan', lead: 0.15, dur: 0.55, push: 1.08}),
    ],
  },

  // 26.22 - 30.65: "With the medium right in the middle, $5 suddenly feels like a bargain."
  {
    name: 'bargain',
    why: 'golden-hour slam-back of Medium cup then pull to celebrating customer',
    keys: [
      K(R.bargain, 'prop:cups', 'MS', 0, 15, 40, {push: 1.08, settle: [0.09, 0.2]}),
      K(T('bargain', 'five'), ['youngman', 'baker'], 'FS', 8, 6, 44, {move: 'pullpush', lead: 0.22, dur: 0.72, push: 1.08}),
    ],
  },

  // 30.65 - 35.00: "Be honest, would you grab the large too? Yes or no. Because..."
  {
    name: 'ask',
    why: 'direct viewer binary question leading smoothly back into Frame 1',
    keys: [
      K(R.ask, ['baker', 'youngman'], 'FS', 6, 6, 44, {push: 1.08, settle: [0.07, 0.25]}),
      K(T('ask', 'Yes'), 'youngman', 'MCU', -8, 3, 38, {move: 'dolly', lead: 0.14, dur: 0.45, push: 1.1}),
      K(T('ask', 'Because'), 'prop:medcup', 'MS', 6, 14, 40, {move: 'whip', lead: 0.12, dur: 0.34, push: 1.08}),
    ],
  },
];

// Camera hit kicks on key beats (slam / decoy reveal / menu pop)
export const KICKS: Kick[] = [
  {t: 0.05, a: 0.04, z: 0.18},
  {t: 8.06, a: 0.05, z: 0.22},   // "$5" slam
  {t: 20.56, a: 0.08, z: 0.32},  // "decoy" impact!
  {t: 26.58, a: 0.09, z: 0.35},  // Medium slams back onto counter!
  {t: 32.93, a: 0.05, z: 0.2},   // "Yes" punch
];

// Crisp directional whip-pan blurs
export const WHIPS: Whip[] = [
  {t: 24.72, s: 0.22},
  {t: 34.18, s: 0.24},
];

// Subtle exposure flash pops on the big reveal & slam-back
export const FLASHES: Flash[] = [
  {t: 20.56, a: 0.18},
  {t: 26.58, a: 0.22},
];
