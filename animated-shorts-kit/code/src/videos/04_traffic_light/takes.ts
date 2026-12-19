// Continuous camera takes for 04_traffic_light (33s high-conflict loop experiment).
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';

export const PROPS: Props = {
  benchSignal: [[11.35, 1.38, -0.98], [0.55, 0.45, 0.35]],
  streetSignal: [[2.0, 2.55, 7.1], [0.35, 0.65, 0.3]],
  dealBoard: [[-1.72, 1.68, 5.22], [0.65, 0.35, 0.2]],
  cartDebris: [[-1.95, 0.42, 5.75], [0.55, 0.45, 0.35]],
};

export const TAKES: Take[] = [
  {
    name: 'hook',
    why: 'High-conflict frame-1 opening: broken cart debris, smoke & shocked cop + citizens',
    keys: [
      K(R.hook, ['prop:cartDebris', 'banker', 'cop', 'woman'], 'FS', 4, 6, 54, {settle: [0.08, 0.35], push: 1.06}),
      K(T('hook', 'stop'), ['banker', 'cop', 'woman'], 'MS', -4, 5, 52, {move: 'arc', lead: 0.2, dur: 0.7, push: 1.06}),
    ],
  },
  {
    name: 'chaos',
    why: 'Cop points up at violently flipping two-position STOP/GO street signal',
    keys: [
      K(R.chaos, ['man', 'cop', 'prop:streetSignal'], 'FS', -8, 6, 54, {settle: [0.08, 0.38], push: 1.05}),
      K(T('chaos', 'stop'), ['man', 'cop', 'prop:streetSignal'], 'FS', 4, 5, 52, {move: 'pullpush', lead: 0.2, dur: 0.75, push: 1.06}),
    ],
  },
  {
    name: 'panic',
    why: 'Drivers slam horns and townsfolk jump toward the curb',
    keys: [
      K(R.panic, ['prop:cartDebris', 'woman', 'paperboy', 'cop'], 'FS', 6, 5, 54, {settle: [0.08, 0.38], push: 1.05}),
      K(T('panic', 'horns'), ['woman', 'paperboy', 'cop'], 'MS', -4, 4, 52, {move: 'arc', lead: 0.2, dur: 0.7, push: 1.06}),
    ],
  },
  {
    name: 'build',
    why: 'Garrett Morgan in workshop assembling glowing 3-position brass signal',
    keys: [
      K(R.build, ['prop:benchSignal', 'mechanic'], 'MS', 8, 7, 62, {settle: [0.08, 0.4], push: 1.05}),
      K(T('build', 'glowing'), ['prop:benchSignal', 'mechanic'], 'MS', 2, 5, 60, {move: 'dolly', lead: 0.22, dur: 0.8, push: 1.07}),
    ],
  },
  {
    name: 'turn',
    why: 'Close workshop showcase as signal cycles red -> green -> glowing yellow',
    keys: [
      K(R.turn, ['prop:benchSignal', 'mechanic'], 'MS', 6, 6, 60, {settle: [0.08, 0.35], push: 1.06}),
      K(T('turn', 'yellow'), ['prop:benchSignal', 'mechanic'], 'MS', 0, 5, 58, {move: 'dolly', lead: 0.18, dur: 0.65, push: 1.08}),
    ],
  },
  {
    name: 'boom',
    why: 'Cities buy it fast; GE $40,000 sign & tall glowing 3-color signal',
    keys: [
      K(R.boom, ['prop:dealBoard', 'banker', 'mechanic', 'cop', 'prop:streetSignal'], 'FS', -4, 6, 56, {settle: [0.08, 0.38], push: 1.05}),
      K(T('boom', 'paid'), ['prop:dealBoard', 'banker', 'mechanic', 'cop', 'prop:streetSignal'], 'FS', 0, 5, 56, {move: 'pullpush', lead: 0.22, dur: 0.8, push: 1.05}),
    ],
  },
  {
    name: 'loop',
    why: 'Golden-hour seamless loop ending beside glowing yellow traffic signal',
    keys: [
      K(R.loop, ['cop', 'mechanic', 'prop:streetSignal'], 'MS', 2, 5, 52, {settle: [0.08, 0.35], push: 1.07}),
    ],
  },
];

export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
