// Continuous camera takes for 07_free_delivery following 03_CAMERA_GRAMMAR.md.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';

export const PROPS: Props = {
  hookSign: [[0, 1.82, 4.94], [0.72, 0.52, 0.25]],
  mathSign: [[0, 1.82, 4.94], [0.76, 0.52, 0.25]],
  trapSign: [[0, 1.76, -1.82], [0.72, 0.52, 0.2]],
  temptPair: [[0, 1.84, -1.82], [0.95, 0.5, 0.2]],
  receiptBanner: [[0.16, 1.5, 5.0], [0.54, 0.78, 0.2]],
  profitPair: [[0, 1.84, 4.94], [1.05, 0.52, 0.25]],
  gapPair: [[0, 1.86, -1.82], [0.96, 0.5, 0.2]],
  pileSign: [[0, 1.78, -1.82], [0.74, 0.52, 0.2]],
  loopPair: [[0, 1.82, 4.94], [0.96, 0.52, 0.25]],
};

export const TAKES: Take[] = [
  {
    name: 'hook',
    why: 'Frame-1 conflict outside storefront: recurring host beside giant FREE DELIVERY ROBBED YOU board',
    keys: [
      K(R.hook, ['goldman', 'prop:hookSign', 'woman'], 'FS', 0, 5, 54, {settle: [0.08, 0.35], push: 1.06}),
      K(T('hook', 'robbed'), ['goldman', 'prop:hookSign', 'woman'], 'FS', 5, 4, 50, {move: 'arc', lead: 0.18, dur: 0.72, push: 1.07}),
    ],
  },
  {
    name: 'math',
    why: 'Simple checkout math: $10 order + $3 delivery = $13 total',
    keys: [
      K(R.math, ['goldman', 'prop:mathSign', 'woman'], 'FS', 0, 5, 55, {settle: [0.08, 0.36], push: 1.05}),
      K(T('math', 'Delivery'), ['goldman', 'prop:mathSign', 'woman'], 'FS', -6, 5, 52, {move: 'dolly', lead: 0.2, dur: 0.76, push: 1.06}),
    ],
  },
  {
    name: 'trap',
    why: 'Inside aisle: SPEND $15 FREE DELIVERY progress bar trap stuck at $10 / $15',
    keys: [
      K(R.trap, ['goldman', 'prop:trapSign', 'woman'], 'FS', 0, 6, 56, {settle: [0.08, 0.38], push: 1.05}),
      K(T('trap', 'free'), ['goldman', 'prop:trapSign', 'woman'], 'FS', 4, 6, 54, {move: 'dolly', lead: 0.2, dur: 0.78, push: 1.06}),
    ],
  },
  {
    name: 'tempt',
    why: 'Inside aisle: shopper sees I SAVE $3 next to +$6 SNACK temptation',
    keys: [
      K(R.tempt, ['woman', 'prop:temptPair', 'man'], 'FS', 0, 6, 56, {settle: [0.08, 0.38], push: 1.05}),
      K(T('tempt', 'add'), ['woman', 'prop:temptPair', 'man'], 'FS', -4, 6, 54, {move: 'dolly', lead: 0.2, dur: 0.78, push: 1.06}),
    ],
  },
  {
    name: 'snack',
    why: 'Storefront receipt payoff: $10 + $6 snack = $16 paid instead of $13',
    keys: [
      K(R.snack, ['woman', 'prop:receiptBanner', 'goldman'], 'FS', 0, 6, 58, {settle: [0.08, 0.38], push: 1.05}),
      K(T('snack', 'sixteen'), ['woman', 'prop:receiptBanner', 'goldman'], 'FS', 6, 5, 56, {move: 'arc', lead: 0.2, dur: 0.78, push: 1.06}),
    ],
  },
  {
    name: 'profit',
    why: 'Reverse payoff: -$3 delivery waived vs +$6 extra profit for the shop',
    keys: [
      K(R.profit, ['woman', 'goldman', 'man', 'prop:profitPair'], 'FS', 0, 5, 56, {settle: [0.08, 0.38], push: 1.05}),
      K(T('profit', 'made'), ['woman', 'goldman', 'man', 'prop:profitPair'], 'FS', -8, 5, 54, {move: 'dolly', lead: 0.2, dur: 0.78, push: 1.06}),
    ],
  },
  {
    name: 'gap',
    why: 'Inside aisle: $14.00 item beside $15.00 limit highlighting the $1.00 SHORT gap',
    keys: [
      K(R.gap, ['goldman', 'prop:gapPair', 'shopper'], 'FS', 0, 6, 56, {settle: [0.08, 0.38], push: 1.05}),
      K(T('gap', 'below'), ['goldman', 'prop:gapPair', 'shopper'], 'FS', -4, 6, 54, {move: 'dolly', lead: 0.2, dur: 0.78, push: 1.06}),
    ],
  },
  {
    name: 'pile',
    why: 'Inside aisle: overflowing cart under YOU SAVED $3 / CART $28 warning sign',
    keys: [
      K(R.pile, ['woman', 'prop:pileSign', 'goldman'], 'FS', 0, 6, 56, {settle: [0.08, 0.38], push: 1.05}),
      K(T('pile', 'won'), ['woman', 'prop:pileSign', 'goldman'], 'FS', 4, 6, 54, {move: 'dolly', lead: 0.2, dur: 0.78, push: 1.06}),
    ],
  },
  {
    name: 'loop',
    why: 'Golden-hour loop callback comparing $13 vs $16 matching Frame 1 framing',
    keys: [
      K(R.loop, ['goldman', 'prop:loopPair', 'woman'], 'FS', 0, 5, 54, {settle: [0.08, 0.36], push: 1.06}),
      K(T('loop', 'Because'), ['goldman', 'prop:loopPair', 'woman'], 'FS', 0, 5, 54, {move: 'dolly', lead: 0.18, dur: 0.72, push: 1.07}),
    ],
  },
];

export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
