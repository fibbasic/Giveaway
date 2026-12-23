// Dynamic continuous camera takes for 08_zero_interest showcasing unused kit grammar:
// tight Frame-1 MCU/arms framing, CU shock, fov1 dolly-zoom, roll/roll1 Dutch tilt, pullpush, whip, KICKS, WHIPS, FLASHES.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';

export const PROPS: Props = {
  hookSign: [[22.4, 1.82, 4.92], [0.7, 0.5, 0.22]],
  baitSign: [[22.4, 1.82, 4.92], [0.7, 0.5, 0.22]],
  calBoard: [[22.4, 1.8, 4.92], [0.68, 0.52, 0.22]],
  lateBoard: [[22.4, 1.82, 4.92], [0.7, 0.5, 0.22]],
  clauseBoard: [[11.48, 1.7, -1.32], [0.66, 0.54, 0.2]],
  billScroll: [[11.48, 1.62, -1.26], [0.56, 0.72, 0.2]],
  mathSign: [[22.4, 1.82, 4.92], [0.72, 0.5, 0.22]],
  coinStack: [[22.4, 1.0, 5.4], [0.46, 0.42, 0.28]],
  loopBoard: [[22.4, 1.82, 4.92], [0.72, 0.5, 0.22]],
};

export const TAKES: Take[] = [
  {
    name: 'hook',
    why: 'Tight Frame-1 conflict on recurring hero + 0% INTEREST sign (fixes distant 07 thumbnail)',
    keys: [
      K(R.hook, ['arms:goldman', 'prop:hookSign'], 'MCU', 6, 4, 48, {settle: [0.12, 0.3], push: 1.09, ecu: true}),
      K(T('hook', 'trapped'), ['goldman', 'prop:hookSign'], 'MS', -5, 4, 48, {move: 'pullpush', lead: 0.16, dur: 0.55, push: 1.06}),
    ],
  },
  {
    name: 'bait',
    why: 'Arc around $100 phone / $0 down offer outside FIRST NATIONAL BANK',
    keys: [
      K(R.bait, ['goldman', 'prop:baitSign', 'banker'], 'FS', 6, 5, 50, {settle: [0.08, 0.34], push: 1.05}),
      K(T('bait', 'Zero'), ['goldman', 'prop:baitSign', 'banker'], 'FS', -8, 4, 48, {move: 'arc', lead: 0.18, dur: 0.75, push: 1.06}),
    ],
  },
  {
    name: 'clock',
    why: 'Calendar flips 1 -> 11 PAID ON TIME with gentle pullpush',
    keys: [
      K(R.clock, ['goldman', 'prop:calBoard', 'woman'], 'FS', 0, 5, 50, {settle: [0.08, 0.35], push: 1.05}),
      K(T('clock', 'extra'), ['goldman', 'prop:calBoard', 'woman'], 'FS', 6, 4, 48, {move: 'pullpush', lead: 0.2, dur: 0.75, push: 1.07}),
    ],
  },
  {
    name: 'miss',
    why: 'Blue-night MOOD hit: tight CU shock reaction when month 12 hits 1 day late',
    keys: [
      K(R.miss, ['goldman', 'prop:lateBoard'], 'MS', -4, 5, 48, {settle: [0.1, 0.3], push: 1.08}),
      K(T('miss', 'late'), 'arms:goldman', 'CU', 8, 2, 42, {move: 'dolly', lead: 0.14, dur: 0.48, push: 1.08, ecu: true, roll: 3}),
    ],
  },
  {
    name: 'clause',
    why: 'Workshop INTERIOR spotlight with fov1 dolly-zoom onto hidden 29% APR fine print (camera strictly inside room)',
    keys: [
      K(R.clause, ['banker', 'prop:clauseBoard', 'goldman'], 'FS', 2, 6, 68, {settle: [0.08, 0.3], push: 1.05}),
      K(T('clause', 'Backdated'), ['banker', 'prop:clauseBoard', 'goldman'], 'FS', -2, 5, 64, {move: 'dolly', lead: 0.18, dur: 0.85, fov1: 72, push: 1.06}),
    ],
  },
  {
    name: 'shock',
    why: 'Workshop INTERIOR Dutch tilt (roll/roll1) as retroactive 12-month bill unrolls',
    keys: [
      K(R.shock, ['banker', 'prop:billScroll', 'goldman'], 'FS', 4, 5, 66, {settle: [0.08, 0.3], roll: 4, roll1: -4, push: 1.05}),
      K(T('shock', 'From'), ['banker', 'prop:billScroll', 'goldman'], 'FS', -2, 6, 68, {move: 'arc', lead: 0.18, dur: 0.72, roll: -3, roll1: 0, push: 1.06}),
    ],
  },
  {
    name: 'math',
    why: 'Bank exterior payoff: $100 phone jumps to $129 with crisp pullpush',
    keys: [
      K(R.math, ['goldman', 'prop:mathSign', 'woman'], 'FS', -4, 5, 50, {settle: [0.08, 0.34], push: 1.05}),
      K(T('math', 'jumped'), ['goldman', 'prop:mathSign', 'woman'], 'FS', 6, 4, 48, {move: 'pullpush', lead: 0.16, dur: 0.58, push: 1.07}),
    ],
  },
  {
    name: 'trap',
    why: 'Whip snap onto banker grinning beside rising gold coin stack',
    keys: [
      K(R.trap, ['prop:coinStack', 'banker'], 'FS', 0, 5, 52, {settle: [0.08, 0.32], push: 1.05}),
      K(T('trap', 'whole'), ['banker', 'prop:coinStack'], 'MS', -8, 4, 46, {move: 'whip', lead: 0.1, dur: 0.32, smooth: 0, push: 1.08}),
    ],
  },
  {
    name: 'loop',
    why: 'Golden-hour loop callback matching Frame 1 framing + YES/NO comment prompt board',
    keys: [
      K(R.loop, ['goldman', 'prop:loopBoard'], 'MS', -4, 4, 48, {settle: [0.08, 0.34], push: 1.06}),
      K(T('loop', 'Because'), ['arms:goldman', 'prop:loopBoard'], 'MCU', 6, 4, 48, {move: 'dolly', lead: 0.16, dur: 0.65, push: 1.08, ecu: true}),
    ],
  },
];

// Synced tactile FX bursts on real word timestamps (zero videos in 02-07 used these!)
export const KICKS: Kick[] = [
  {t: T('hook', 'trapped'), a: 0.09, z: 0.04},
  {t: T('miss', 'late'), a: 0.11, z: 0.05},
  {t: T('clause', 'Boom'), a: 0.13, z: 0.06},
  {t: T('shock', 'twenty-nine'), a: 0.11, z: 0.05},
  {t: T('math', 'jumped'), a: 0.1, z: 0.04},
];

export const WHIPS: Whip[] = [
  {t: T('trap', 'whole'), s: 1.0},
];

export const FLASHES: Flash[] = [
  {t: T('miss', 'late'), a: 0.32},
  {t: T('clause', 'Boom'), a: 0.42},
];
