// Continuous camera takes for 03_sliced_bread following 03_CAMERA_GRAMMAR.md.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';

export const PROPS: Props = {
  slicerSide: [[-6.26, 1.05, 5.24], [0.45, 0.35, 0.35]],
  loafTable: [[0.0, 0.92, -1.55], [0.55, 0.25, 0.35]],
  trashBin: [[1.12, 0.42, -1.55], [0.28, 0.42, 0.28]],
  benchFire: [[11.35, 1.35, -1.0], [0.65, 0.55, 0.4]],
  benchClean: [[11.48, 1.18, -0.96], [0.65, 0.42, 0.38]],
  soldSign: [[-4.62, 0.5, 5.16], [0.38, 0.5, 0.3]],
};

// All BAKERY sidewalk shots stay on positive az (+18..+34) so lamp [-6.75, 0, 7.9] never crosses the lens.
export const TAKES: Take[] = [
  {
    name: 'hook',
    why: 'Sidewalk reveal outside bakery: Otto presents sliced loaf while bakers laugh',
    keys: [
      K(R.hook, ['shopper2', 'baker', 'magee', 'banker'], 'FS', 34, 5, 50, {settle: [0.08, 0.42], push: 1.05}),
      K(T('hook', 'laughed'), ['shopper2', 'baker', 'magee', 'banker'], 'MS', 38, 4, 48, {move: 'arc', lead: 0.25, dur: 0.85, push: 1.06}),
    ],
  },
  {
    name: 'whole',
    why: 'Store interior: woman and grandma struggle sawing crooked chunks off a whole loaf',
    keys: [
      K(R.whole, ['woman', 'prop:loafTable', 'grandma'], 'FS', 4, 7, 50, {settle: [0.08, 0.42], push: 1.05}),
      K(T('whole', 'sawed'), ['woman', 'prop:loafTable', 'grandma'], 'MS', 8, 6, 52, {move: 'arc', lead: 0.2, dur: 0.85, push: 1.06}),
    ],
  },
  {
    name: 'mocked',
    why: 'Baker waves Otto off outside bakery as rival mocks crumbs and stale slices',
    keys: [
      K(R.mocked, ['man', 'baker', 'magee'], 'FS', 34, 5, 50, {settle: [0.08, 0.42], push: 1.05}),
      K(T('mocked', 'stale'), ['man', 'baker', 'magee'], 'MS', 38, 4, 48, {move: 'pullpush', lead: 0.22, dur: 0.8, push: 1.06}),
    ],
  },
  {
    name: 'fire',
    why: 'Workshop interior: roaring flames consume machine and blueprints while Otto watches',
    keys: [
      K(R.fire, ['prop:benchFire', 'magee'], 'MS', 8, 7, 62, {settle: [0.08, 0.42], push: 1.05}),
      K(T('fire', 'gone'), ['prop:benchFire', 'magee'], 'MS', 2, 5, 60, {move: 'dolly', lead: 0.22, dur: 0.85, push: 1.07}),
    ],
  },
  {
    name: 'pins',
    why: 'Store interior: hairpin-pinned loaf on table and customer tossing loaf into trash bin',
    keys: [
      K(R.pins, ['magee', 'prop:loafTable', 'woman'], 'FS', -8, 7, 50, {settle: [0.08, 0.42], push: 1.05}),
      K(T('pins', 'tossed'), ['magee', 'prop:loafTable', 'woman', 'prop:trashBin'], 'MS', 6, 6, 50, {move: 'arc', lead: 0.22, dur: 0.85, push: 1.06}),
    ],
  },
  {
    name: 'turn',
    why: 'Workshop breakthrough: reciprocating blades slice loaf and waxed paper wraps it tight',
    keys: [
      K(R.turn, ['prop:benchClean', 'magee'], 'MS', 8, 7, 62, {settle: [0.08, 0.42], push: 1.05}),
      K(T('turn', 'waxed'), ['prop:benchClean', 'magee'], 'MS', 2, 5, 58, {move: 'dolly', lead: 0.25, dur: 0.85, push: 1.07}),
    ],
  },
  {
    name: 'boom',
    why: 'Sidewalk crowd lines up past SOLD OUT board outside bakery',
    keys: [
      K(R.boom, ['paperboy', 'baker', 'woman', 'shopper', 'youngman'], 'FS', 34, 6, 52, {settle: [0.08, 0.42], push: 1.05}),
      K(T('boom', 'lined'), ['paperboy', 'baker', 'woman', 'shopper', 'youngman'], 'FS', 38, 6, 50, {move: 'pullpush', lead: 0.25, dur: 0.9, push: 1.06}),
    ],
  },
  {
    name: 'karma',
    why: 'Golden-hour sidewalk callback as former mockers hold bread baskets and toast Otto',
    keys: [
      K(R.karma, ['baker', 'magee', 'banker'], 'MS', 30, 5, 50, {settle: [0.08, 0.42], push: 1.05}),
      K(T('karma', 'best'), ['baker', 'magee', 'banker'], 'MS', 22, 4, 46, {move: 'pullpush', lead: 0.25, dur: 0.85, push: 1.07}),
    ],
  },
];

export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
