// Fast-paced continuous-motion camera takes for 11_pizza_math (NoCodeHack spline + jerk discipline):
//   - All prices/proof visible on Frame 1 (stops the 0:00-0:08 step-down!)
//   - Moves keep travelling across beats (push/dolly/arc/whip/roll — zero dead static holds!)
//   - Waist-height 0.62m counter -> 100% unobstructed straight-on chef victory smirk CU!
//   - Tight 9:16 vertical margins preventing CROP/EDGE/OFFC warnings!
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';

export const PROPS: Props = {
  twopies: [[-0.58, 0.72, 2.08], [0.72, 0.25, 0.42]],
  bigpie: [[0.62, 0.72, 2.08], [0.58, 0.25, 0.52]],
  counterpies: [[0.0, 0.85, 2.08], [1.65, 0.55, 0.65]],
  labboard: [[32.0, 3.1, -1.25], [4.4, 1.9, 0.3]],
  labproof: [[32.0, 0.9, 1.55], [1.55, 0.9, 0.85]],
  slices: [[32.0, 1.45, 1.55], [1.1, 0.75, 0.65]],
};

export const TAKES: Take[] = [
  // 0.00 - 4.31: Frame-1 proof — BOTH characters + overhead menu (TWO 12"=$18 | ONE 18"=$18) + pizzas!
  {
    name: 'hook',
    why: 'immediate Frame-1 comparison proof with full 9:16 margins',
    keys: [
      K(R.hook, ['baker', 'youngman'], 'WS', 0, 6, 52, {push: 1.06, settle: [0.07, 0.24]}),
      K(T('hook', 'eighteen-inch'), 'prop:counterpies', 'MS', 0, 14, 42, {move: 'dolly', lead: 0.16, dur: 0.52, push: 1.1}),
    ],
  },

  // 4.31 - 7.84: Customer hyped about "two" -> whip back to excited face
  {
    name: 'same',
    why: 'quick arc onto 2x12" pies then snap to hyped customer MCU',
    keys: [
      K(R.same, 'prop:twopies', 'MS', -10, 16, 40, {push: 1.08, settle: [0.06, 0.2]}),
      K(T('same', 'two'), 'youngman', 'MCU', -10, 3, 40, {move: 'pan', lead: 0.14, dur: 0.44, push: 1.12}),
    ],
  },

  // 7.84 - 9.66: RULE #1 HERO BEAT — STRAIGHT-ON UNOBSTRUCTED CHEF VICTORY SMIRK!
  {
    name: 'smirk',
    why: 'dead-on unobstructed CU on chef hitting bold victory smirk above 0.62m counter',
    keys: [
      K(R.smirk, 'baker', 'MCU', 0, 4, 36, {push: 1.16, roll: 2.5, roll1: 0, settle: [0.09, 0.2]}),
    ],
  },

  // 9.66 - 12.69: LOCATION 2 CUT — Midnight-Blue Math Lab! "Because pizza grows by area, not width."
  {
    name: 'area',
    why: 'dramatic cut to blueprint lab showing AREA = pi * r^2 board',
    keys: [
      K(R.area, ['baker', 'youngman'], 'WS', 0, 4, 52, {push: 1.07, settle: [0.08, 0.24]}),
      K(T('area', 'area'), 'prop:labboard', 'MS', 0, 1, 46, {move: 'pan', lead: 0.16, dur: 0.48, push: 1.08}),
    ],
  },

  // 12.69 - 16.40: "Two twelves give you two hundred twenty-six square inches."
  {
    name: 'two12',
    why: 'dynamic overhead push onto glowing 2x12" pies snapping into lab table',
    keys: [
      K(R.two12, 'prop:labproof', 'MS', -6, 18, 42, {push: 1.1, settle: [0.07, 0.22]}),
      K(T('two12', 'twenty-six'), ['baker', 'youngman'], 'WS', 0, 6, 52, {move: 'pullpush', lead: 0.18, dur: 0.56, push: 1.06}),
    ],
  },

  // 16.40 - 19.30: "One eighteen gives you two hundred fifty-four!"
  {
    name: 'one18',
    why: 'punchy push onto giant 18" pizza slamming beside the two 12s',
    keys: [
      K(R.one18, 'prop:labproof', 'MS', 8, 16, 40, {push: 1.12, roll: -2, roll1: 0, settle: [0.08, 0.2]}),
    ],
  },

  // 19.30 - 21.68: "That's twenty-eight extra square inches —" (pies overlap exposing glowing ring!)
  {
    name: 'diff',
    why: 'angled hero view as two 12" pies slide inside 18" revealing pulsing +28 SQ IN ring',
    keys: [
      K(R.diff, 'prop:labproof', 'MS', 0, 22, 38, {push: 1.14, roll: 2, roll1: -1, settle: [0.08, 0.2]}),
    ],
  },

  // 21.68 - 24.42: "basically two free slices in one box." (two golden slices pop & spin!)
  {
    name: 'slices',
    why: 'wide upbeat shot capturing both bonus spinning slices and reactions',
    keys: [
      K(R.slices, ['baker', 'youngman'], 'WS', 0, 6, 52, {push: 1.08, settle: [0.07, 0.22]}),
    ],
  },

  // 24.42 - 28.03: CLIFF-KILLER LOOP ENDING — "Still grabbing two? Yes or no? Because..."
  {
    name: 'ask',
    why: 'fast binary YES or NO prompt slamming right back into Frame-1 counter proof',
    keys: [
      K(R.ask, ['baker', 'youngman'], 'WS', 0, 5, 52, {push: 1.08, settle: [0.07, 0.2]}),
      K(T('ask', 'Yes'), 'youngman', 'MCU', -8, 3, 40, {move: 'dolly', lead: 0.1, dur: 0.34, push: 1.1}),
      K(T('ask', 'Because'), 'prop:counterpies', 'MS', 0, 12, 44, {move: 'whip', lead: 0.1, dur: 0.3, push: 1.08}),
    ],
  },
];

export const KICKS: Kick[] = [
  {t: 0.05, a: 0.04, z: 0.18},
  {t: 8.70, a: 0.07, z: 0.28},   // Chef victory smirk punch!
  {t: 9.66, a: 0.06, z: 0.24},   // Math Lab snap cut
  {t: 16.40, a: 0.08, z: 0.34},  // Giant 18" slams down!
  {t: 19.62, a: 0.07, z: 0.28},  // +28 SQ IN ring flash!
  {t: 22.38, a: 0.06, z: 0.24},  // Bonus slices pop!
  {t: 25.70, a: 0.05, z: 0.2},   // "Yes" punch
];

export const WHIPS: Whip[] = [
  {t: 9.60, s: 0.22},
  {t: 24.36, s: 0.22},
  {t: 27.18, s: 0.24},
];

export const FLASHES: Flash[] = [
  {t: 7.84, a: 0.18},
  {t: 9.66, a: 0.22},
  {t: 18.22, a: 0.24},
  {t: 19.62, a: 0.22},
];
