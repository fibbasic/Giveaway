// Continuous camera takes for 02_self_serve_grocery following 03_CAMERA_GRAMMAR.md.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';

export const PROPS: Props = {};

export const TAKES: Take[] = [
  {
    name: 'hook',
    why: 'Front aisle reveal: Saunders locks clerks out while customer stares at basket',
    keys: [
      K(R.hook, ['goldman', 'woman', 'man'], 'MS', 2, 5, 48, {settle: [0.08, 0.42], push: 1.05}),
      K(T('hook', 'forced'), ['goldman', 'woman', 'man'], 'MCU', -4, 4, 46, {move: 'arc', lead: 0.25, dur: 0.85, push: 1.06}),
    ],
  },
  {
    name: 'oldway',
    why: 'Customer line waiting on left while overworked clerk runs down right aisle',
    keys: [
      K(R.oldway, ['woman', 'shopper2', 'grandma', 'man'], 'FS', 6, 6, 50, {settle: [0.08, 0.42], push: 1.05}),
      K(T('oldway', 'overworked'), ['woman', 'man'], 'MS', 4, 5, 48, {move: 'pullpush', lead: 0.2, dur: 0.75, push: 1.06}),
    ],
  },
  {
    name: 'mocked',
    why: 'Rivals sneer on sidewalk outside the corner grocery',
    keys: [
      K(R.mocked, ['man', 'goldman', 'banker', 'shopper2'], 'FS', 8, 5, 52, {settle: [0.08, 0.42], push: 1.05}),
      K(T('mocked', 'sneered'), ['man', 'goldman', 'banker', 'shopper2'], 'MS', -10, 4, 50, {move: 'arc', lead: 0.25, dur: 0.85, push: 1.06}),
    ],
  },
  {
    name: 'build',
    why: 'Workshop interior under practical lamp light as Saunders sketches shelf maze',
    keys: [
      K(R.build, 'goldman', 'MS', 12, 8, 50, {settle: [0.08, 0.42], push: 1.06}),
      K(T('build', 'bright'), 'goldman', 'MCU', -12, 5, 44, {move: 'pullpush', lead: 0.25, dur: 0.85, push: 1.08}),
    ],
  },
  {
    name: 'turn',
    why: 'Bright center grocery aisle push-in comparing list vs open candy-shop shelf',
    keys: [
      K(R.turn, ['goldman', 'youngman'], 'MS', 6, 5, 46, {settle: [0.08, 0.42], push: 1.06}),
      K(T('turn', 'candy'), ['goldman', 'youngman'], 'MCU', -8, 4, 42, {move: 'dolly', lead: 0.25, dur: 0.85, push: 1.08}),
    ],
  },
  {
    name: 'test',
    why: 'Opening morning doorway as first customer enters and line wraps down sidewalk',
    keys: [
      K(R.test, ['paperboy', 'goldman', 'woman', 'shopper', 'grandma'], 'FS', 8, 6, 50, {settle: [0.08, 0.42], push: 1.05}),
      K(T('test', 'wrapped'), ['paperboy', 'goldman', 'woman', 'shopper', 'grandma'], 'FS', -8, 7, 50, {move: 'pullpush', lead: 0.25, dur: 0.9, push: 1.05}),
    ],
  },
  {
    name: 'boom',
    why: 'Customers gliding through colorful center aisles piling full baskets',
    keys: [
      K(R.boom, ['woman', 'shopper'], 'FS', 4, 6, 48, {settle: [0.08, 0.42], push: 1.06}),
      K(T('boom', 'twice'), ['woman', 'shopper'], 'MS', -6, 5, 46, {move: 'arc', lead: 0.2, dur: 0.85, push: 1.06}),
    ],
  },
  {
    name: 'karma',
    why: 'Golden-hour sidewalk callback as smug rivals hold shopping baskets too',
    keys: [
      K(R.karma, ['man', 'goldman', 'banker'], 'MS', 10, 5, 50, {settle: [0.08, 0.42], push: 1.05}),
      K(T('karma', 'shop'), 'goldman', 'MCU', -10, 3, 42, {move: 'pullpush', lead: 0.25, dur: 0.85, push: 1.08}),
    ],
  },
];

export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
