// Fast-paced close-up camera takes for 11_pizza_math — bright sunlit single pizzeria (NoCodeHack spline + jerk discipline):
//   - All prices/proof visible on Frame 1 (stops the 0:00-0:08 step-down!)
//   - Tight close-ups (CU/MCU) on both faces & the sunlit marble counter pizza math!
//   - Moves keep travelling across beats (push/dolly/arc/pan/whip/roll — zero dead static holds!)
//   - Waist-height 0.62m counter -> 100% unobstructed straight-on chef victory smirk CU!
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';

export const PROPS: Props = {
  twopies: [[-0.64, 0.70, 2.08], [0.64, 0.24, 0.36]],
  bigpie: [[0.68, 0.70, 2.08], [0.48, 0.24, 0.48]],
  counterpies: [[0.0, 0.80, 2.08], [1.28, 0.46, 0.56]],
  proof: [[0.0, 0.86, 2.08], [0.76, 0.52, 0.58]],
  slices: [[0.0, 1.18, 2.08], [0.85, 0.48, 0.45]],
  menu: [[0.0, 3.05, -1.25], [3.5, 0.88, 0.22]],
};

export const TAKES: Take[] = [
  // 0.00 - 4.31: Frame-1 proof — BOTH characters close + menu (TWO 12"=$18 | ONE 18"=$18) -> push into pizzas!
  {
    name: 'hook',
    why: 'immediate Frame-1 pizzeria comparison proof pulling into tight pizza close-up',
    keys: [
      K(R.hook, ['baker', 'youngman'], 'WS', 0, 5, 48, {push: 1.08, settle: [0.07, 0.24]}),
      K(T('hook', 'eighteen-inch'), 'prop:counterpies', 'MS', 0, 18, 36, {move: 'dolly', lead: 0.16, dur: 0.48, push: 1.12}),
    ],
  },

  // 4.31 - 7.84: Close-up on the two 12" pies -> tight excited customer MCU
  {
    name: 'same',
    why: 'tight CU on 2x12" pies snapping straight to hyped customer MCU',
    keys: [
      K(R.same, 'prop:twopies', 'CU', -8, 20, 34, {push: 1.1, settle: [0.06, 0.2]}),
      K(T('same', 'two'), 'youngman', 'MCU', -10, 3, 34, {move: 'pan', lead: 0.12, dur: 0.4, push: 1.12}),
    ],
  },

  // 7.84 - 9.66: RULE #1 HERO BEAT — STRAIGHT-ON UNOBSTRUCTED CHEF VICTORY SMIRK CU!
  {
    name: 'smirk',
    why: 'dead-on unobstructed tight CU on chef golden victory smirk above 0.62m counter',
    keys: [
      K(R.smirk, 'baker', 'CU', 0, 3, 32, {push: 1.15, roll: 2.5, roll1: 0, settle: [0.08, 0.2]}),
    ],
  },

  // 9.66 - 12.69: Sunlit menu board flips to AREA = pi * r^2 -> chef MCU explaining!
  {
    name: 'area',
    why: 'bright sunlit tilt onto AREA = pi*r^2 menu board then tight chef MCU',
    keys: [
      K(R.area, 'prop:menu', 'MS', 0, 2, 42, {push: 1.07, settle: [0.07, 0.22]}),
      K(T('area', 'area'), 'baker', 'MCU', 6, 3, 34, {move: 'pan', lead: 0.14, dur: 0.44, push: 1.1}),
    ],
  },

  // 12.69 - 16.40: Tight CU on two 12" pies (226 in²) -> tight customer reaction MCU
  {
    name: 'two12',
    why: 'close-up on two 12" pies popping with 226 in^2 badge then customer MCU',
    keys: [
      K(R.two12, 'prop:twopies', 'CU', -6, 22, 34, {push: 1.12, settle: [0.07, 0.2]}),
      K(T('two12', 'twenty-six'), 'youngman', 'MCU', -8, 3, 34, {move: 'pan', lead: 0.14, dur: 0.42, push: 1.1}),
    ],
  },

  // 16.40 - 19.30: Punchy CU on giant 18" pizza (254 in²) -> shocked customer MCU!
  {
    name: 'one18',
    why: 'dramatic close-up on giant 18" pizza lifting with 254 in^2 badge',
    keys: [
      K(R.one18, 'prop:bigpie', 'CU', 8, 22, 32, {push: 1.14, roll: -2, roll1: 0, settle: [0.08, 0.2]}),
      K(T('one18', 'fifty-four'), 'youngman', 'MCU', -10, 3, 34, {move: 'whip', lead: 0.12, dur: 0.34, push: 1.12}),
    ],
  },

  // 19.30 - 21.68: Overhead tight CU as two 12" pies sit on 18" exposing bright gold +28 in² ring!
  {
    name: 'diff',
    why: 'tight overhead hero proof CU showing two 12s on top of 18 with pulsing gold +28 ring',
    keys: [
      K(R.diff, 'prop:proof', 'CU', 0, 26, 34, {push: 1.15, roll: 2, roll1: -1, settle: [0.08, 0.2]}),
    ],
  },

  // 21.68 - 24.42: Tight close-up on two spinning bonus pepperoni slices -> chef wink MCU!
  {
    name: 'slices',
    why: 'close-up on two golden pepperoni bonus slices popping & spinning then chef wink',
    keys: [
      K(R.slices, 'prop:slices', 'MS', 0, 10, 34, {push: 1.12, settle: [0.07, 0.2]}),
      K(T('slices', 'box'), 'baker', 'MCU', 4, 3, 34, {move: 'pan', lead: 0.14, dur: 0.4, push: 1.1}),
    ],
  },

  // 24.42 - 28.03: CLIFF-KILLER LOOP ENDING — "Still grabbing two? Yes or no? Because..."
  {
    name: 'ask',
    why: 'fast binary YES or NO prompt slamming right back into Frame-1 counter proof',
    keys: [
      K(R.ask, ['baker', 'youngman'], 'WS', 0, 5, 48, {push: 1.08, settle: [0.07, 0.2]}),
      K(T('ask', 'Yes'), 'youngman', 'MCU', -8, 3, 34, {move: 'dolly', lead: 0.1, dur: 0.34, push: 1.12}),
      K(T('ask', 'Because'), 'prop:counterpies', 'MS', 0, 16, 36, {move: 'whip', lead: 0.1, dur: 0.3, push: 1.1}),
    ],
  },
];

export const KICKS: Kick[] = [
  {t: 0.05, a: 0.04, z: 0.18},
  {t: 8.70, a: 0.07, z: 0.28},   // Chef victory smirk punch!
  {t: 9.66, a: 0.05, z: 0.22},   // Menu board flip to AREA
  {t: 16.40, a: 0.08, z: 0.32},  // Giant 18" pop!
  {t: 19.62, a: 0.07, z: 0.28},  // +28 SQ IN gold ring!
  {t: 22.38, a: 0.06, z: 0.24},  // Bonus pepperoni slices pop!
  {t: 25.70, a: 0.05, z: 0.2},   // "Yes" punch
];

export const WHIPS: Whip[] = [
  {t: 9.60, s: 0.2},
  {t: 18.18, s: 0.2},
  {t: 24.36, s: 0.22},
  {t: 27.18, s: 0.24},
];

export const FLASHES: Flash[] = [
  {t: 7.84, a: 0.14},
  {t: 18.22, a: 0.18},
  {t: 19.62, a: 0.16},
];
