// Smooth, crisp camera takes for 11_pizza_math following 03_CAMERA_GRAMMAR.md:
//   - Natural operator motion (gentle push-ins, smooth dolly/arc/pan travel)
//   - ZERO whip blur, ZERO Dutch tilts, ZERO harsh camera shake kicks -> razor-sharp visuals!
//   - Tight close-ups (CU/MCU) on both characters & the sidewalk pizza proof
//   - Waist-height 0.68m counter + proven 09_decoy_coffee sightlines -> zero head occlusion or edge crops!
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';

export const PROPS: Props = {
  twopies: [[-0.66, 0.74, 6.75], [0.62, 0.24, 0.34]],
  bigpie: [[0.68, 0.74, 6.75], [0.46, 0.24, 0.46]],
  counterpies: [[0.0, 0.80, 6.75], [1.28, 0.42, 0.50]],
  proof: [[0.0, 0.82, 6.75], [0.68, 0.44, 0.52]],
  slices: [[0.0, 1.12, 6.75], [0.80, 0.42, 0.40]],
  menu: [[0.0, 2.65, 5.65], [1.90, 0.64, 0.22]],
};

export const TAKES: Take[] = [
  // 0.00 - 4.31: Frame-1 establishing two-shot (both people + menu + pizzas) -> smooth dolly onto pizzas
  {
    name: 'hook',
    why: 'crisp Frame-1 sidewalk pizza stand proof with smooth dolly onto the pies',
    keys: [
      K(R.hook, ['baker', 'youngman'], 'WS', 4, 5, 46, {push: 1.06, settle: [0.05, 0.28]}),
      K(T('hook', 'eighteen-inch'), 'prop:counterpies', 'MS', 0, 16, 36, {move: 'dolly', lead: 0.22, dur: 0.72, push: 1.06}),
    ],
  },

  // 4.31 - 7.84: Smooth look at the two 12" pies -> gentle pan to customer MCU
  {
    name: 'same',
    why: 'clear close-up of the two 12" pies transitioning smoothly to customer MCU',
    keys: [
      K(R.same, 'prop:twopies', 'MS', -6, 18, 36, {push: 1.06, settle: [0.04, 0.24]}),
      K(T('same', 'two'), 'youngman', 'MCU', -12, 3, 36, {move: 'pan', lead: 0.20, dur: 0.62, push: 1.06}),
    ],
  },

  // 7.84 - 9.66: Golden-hour chef smirk close-up (calm, level, razor-sharp!)
  {
    name: 'smirk',
    why: 'unobstructed golden-hour close-up on the chef smirking',
    keys: [
      K(R.smirk, 'baker', 'MCU', 12, 2, 34, {push: 1.08, settle: [0.05, 0.26]}),
    ],
  },

  // 9.66 - 12.69: Clean tilt to overhead menu board (AREA = pi * r^2) -> chef MCU
  {
    name: 'area',
    why: 'readable menu board showing AREA formula then calm pan to chef MCU',
    keys: [
      K(R.area, 'prop:menu', 'MS', 0, 2, 42, {push: 1.05, settle: [0.04, 0.24]}),
      K(T('area', 'area'), 'baker', 'MCU', 10, 3, 36, {move: 'pan', lead: 0.20, dur: 0.62, push: 1.06}),
    ],
  },

  // 12.69 - 16.40: Close-up on two 12" pies (226 in²) -> gentle pan to customer
  {
    name: 'two12',
    why: 'crisp close-up on the two 12" pies with 226 in^2 badge then customer reaction',
    keys: [
      K(R.two12, 'prop:twopies', 'MS', -6, 18, 36, {push: 1.06, settle: [0.04, 0.24]}),
      K(T('two12', 'twenty-six'), 'youngman', 'MCU', -10, 3, 36, {move: 'pan', lead: 0.20, dur: 0.62, push: 1.06}),
    ],
  },

  // 16.40 - 19.30: Close-up on giant 18" pizza (254 in²) -> gentle arc to customer
  {
    name: 'one18',
    why: 'crisp close-up on giant 18" pie with 254 in^2 badge then customer reaction',
    keys: [
      K(R.one18, 'prop:bigpie', 'MS', 8, 18, 36, {push: 1.07, settle: [0.04, 0.24]}),
      K(T('one18', 'fifty-four'), 'youngman', 'MCU', -10, 3, 36, {move: 'arc', lead: 0.18, dur: 0.58, push: 1.06}),
    ],
  },

  // 19.30 - 21.68: Smooth overhead close-up showing two 12" pies stacked on 18" rim (+28 in²!)
  {
    name: 'diff',
    why: 'crystal-clear close-up of the 12" pies over the 18" rim revealing the +28 in^2 ring',
    keys: [
      K(R.diff, 'prop:proof', 'MS', 0, 22, 36, {push: 1.08, settle: [0.05, 0.24]}),
    ],
  },

  // 21.68 - 24.42: Clean close-up on the two bonus pepperoni slices -> calm chef wink MCU
  {
    name: 'slices',
    why: 'clear close-up on the two bonus slices then smooth pan to chef winking',
    keys: [
      K(R.slices, 'prop:slices', 'MS', 0, 10, 36, {push: 1.06, settle: [0.04, 0.24]}),
      K(T('slices', 'box'), 'baker', 'MCU', 10, 2, 36, {move: 'pan', lead: 0.20, dur: 0.58, push: 1.06}),
    ],
  },

  // 24.42 - 28.03: Natural loop back to Frame-1 sidewalk two-shot
  {
    name: 'ask',
    why: 'friendly viewer question returning smoothly to Frame-1 counter comparison',
    keys: [
      K(R.ask, ['baker', 'youngman'], 'WS', 4, 5, 46, {push: 1.06, settle: [0.05, 0.24]}),
      K(T('ask', 'Yes'), 'youngman', 'MCU', -8, 3, 36, {move: 'dolly', lead: 0.18, dur: 0.52, push: 1.06}),
      K(T('ask', 'Because'), 'prop:counterpies', 'MS', 0, 16, 36, {move: 'pan', lead: 0.18, dur: 0.48, push: 1.06}),
    ],
  },
];

// Zero harsh camera shake, zero full-screen blur whips, zero blinding flashes -> razor-sharp video!
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
