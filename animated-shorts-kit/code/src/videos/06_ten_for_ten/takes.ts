// Continuous camera takes for 06_ten_for_ten following 03_CAMERA_GRAMMAR.md.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';

export const PROPS: Props = {
  promoHero: [[0, 1.8, 4.94], [0.7, 0.52, 0.25]],
  promoPair: [[0, 1.84, 4.94], [1.05, 0.52, 0.25]],
  limitSign: [[0, 1.72, -1.82], [0.68, 0.5, 0.2]],
  pricePair: [[0, 1.88, -1.82], [0.95, 0.5, 0.2]],
  receiptBanner: [[0.16, 1.5, 5.0], [0.54, 0.78, 0.2]],
};

export const TAKES: Take[] = [
  {
    name: 'hook',
    why: 'Frame-1 shock outside grocery storefront: giant yellow 10 FOR $10 sign towering over red soup pyramid',
    keys: [
      K(R.hook, ['woman', 'prop:promoHero', 'goldman'], 'FS', 0, 5, 54, {settle: [0.08, 0.35], push: 1.06}),
      K(T('hook', 'screams'), ['woman', 'prop:promoHero', 'goldman'], 'FS', 6, 4, 50, {move: 'arc', lead: 0.18, dur: 0.72, push: 1.07}),
    ],
  },
  {
    name: 'fake',
    why: 'Side-by-side truth reveal: 10 FOR $10 next to $1.00 EACH with one lone soup can',
    keys: [
      K(R.fake, ['woman', 'goldman', 'man', 'prop:promoPair'], 'FS', 0, 5, 56, {settle: [0.08, 0.38], push: 1.05}),
      K(T('fake', 'one'), ['woman', 'goldman', 'man', 'prop:promoPair'], 'FS', -8, 5, 54, {move: 'dolly', lead: 0.2, dur: 0.78, push: 1.06}),
    ],
  },
  {
    name: 'anchor',
    why: 'Grocery aisle interior: giant red LIMIT 10 placard pushes shopper panic beside overflowing cart',
    keys: [
      K(R.anchor, ['woman', 'prop:limitSign', 'shopper'], 'FS', 0, 6, 56, {settle: [0.08, 0.38], push: 1.05}),
      K(T('anchor', 'panicking'), ['woman', 'prop:limitSign', 'shopper'], 'FS', 4, 6, 54, {move: 'dolly', lead: 0.2, dur: 0.78, push: 1.06}),
    ],
  },
  {
    name: 'leftdigit',
    why: 'Grocery aisle interior: $4.99 left-digit illusion vs $5.00 side-by-side comparison',
    keys: [
      K(R.leftdigit, ['goldman', 'prop:pricePair', 'man'], 'FS', 0, 6, 56, {settle: [0.08, 0.38], push: 1.05}),
      K(T('leftdigit', 'feels'), ['goldman', 'prop:pricePair', 'man'], 'FS', -4, 6, 54, {move: 'dolly', lead: 0.2, dur: 0.78, push: 1.06}),
    ],
  },
  {
    name: 'receipt',
    why: 'Storefront payoff: tall white $4.00 to $38.00 receipt banner unrolls behind shocked shopper',
    keys: [
      K(R.receipt, ['woman', 'prop:receiptBanner', 'goldman'], 'FS', 0, 6, 58, {settle: [0.08, 0.38], push: 1.05}),
      K(T('receipt', 'holding'), ['woman', 'prop:receiptBanner', 'goldman'], 'FS', 6, 5, 56, {move: 'arc', lead: 0.2, dur: 0.78, push: 1.06}),
    ],
  },
  {
    name: 'loop',
    why: 'Golden-hour loop callback matching Frame 1 framing around giant 10 FOR $10 sign',
    keys: [
      K(R.loop, ['woman', 'prop:promoHero', 'goldman'], 'FS', 0, 5, 54, {settle: [0.08, 0.38], push: 1.06}),
      K(T('loop', 'which'), ['woman', 'prop:promoHero', 'goldman'], 'FS', 0, 5, 54, {move: 'dolly', lead: 0.18, dur: 0.72, push: 1.07}),
    ],
  },
];

export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
