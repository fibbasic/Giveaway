// Multi-location camera takes for 10_popcorn_trap — Lobby (x=0) <-> Auditorium (x=32),
// calibrated for short-legged character scale (hips 0.40m, eyes 1.11m, top 1.34m) and 0.62m snack counter.
// Zero CROP, zero OCCL, zero OFFC, and clean 9:16 edge framing across all shots!
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';

export const PROPS: Props = {
  popcorn: [[-0.45, 1.04, 2.08], [0.42, 0.48, 0.38]],
  ticket: [[0.38, 0.78, 2.15], [0.38, 0.24, 0.22]],
  marquee: [[0, 3.45, -1.35], [3.6, 0.85, 0.3]],
  screen: [[32, 3.15, -1.32], [4.6, 2.05, 0.3]],
  bars: [[32, 1.2, 1.6], [1.65, 1.2, 0.6]],
  sellbar: [[32.95, 1.65, 1.6], [0.65, 1.45, 0.5]],
  costbar: [[31.05, 0.42, 1.6], [0.55, 0.48, 0.42]],
  lobbyhero: [[0.0, 1.05, 2.15], [1.8, 0.82, 0.78]],
};

export const TAKES: Take[] = [
  // 0.00 - 3.26: Frame-1 Lobby hook — generous 9:16 margin for BOTH characters + snack bar, then tight clean popcorn shot
  {
    name: 'hook',
    why: 'immediate Lobby hook establishing cinema setting and giant popcorn tub with full margins',
    keys: [
      K(R.hook, ['banker', 'youngman'], 'FS', 0, 6, 52, {push: 1.05, settle: [0.06, 0.24]}),
      K(T('hook', 'business'), 'prop:popcorn', 'CU', -10, 14, 34, {move: 'dolly', lead: 0.16, dur: 0.5, push: 1.08}),
    ],
  },

  // 3.26 - 5.99: Lobby — $12 movie ticket centered cleanly, then eager customer MCU
  {
    name: 'ticket',
    why: 'centered ticket stand close-up then swing to eager customer reaction',
    keys: [
      K(R.ticket, 'prop:ticket', 'CU', 4, 14, 32, {push: 1.06, settle: [0.06, 0.22]}),
      K(T('ticket', 'rich'), 'youngman', 'MCU', -10, 3, 40, {move: 'pan', lead: 0.16, dur: 0.48, push: 1.08}),
    ],
  },

  // 5.99 - 9.76: LOCATION 2 CUT — Auditorium! "Nope. Most of that cash goes straight to Hollywood."
  {
    name: 'audit1',
    why: 'hard cut into dark blue theater auditorium revealing Hollywood ticket split',
    keys: [
      K(R.audit1, ['banker', 'youngman'], 'WS', 0, 4, 52, {push: 1.06, settle: [0.08, 0.26]}),
      K(T('audit1', 'Hollywood'), 'prop:screen', 'MS', 0, 1, 46, {move: 'pan', lead: 0.18, dur: 0.55, push: 1.06}),
    ],
  },

  // 9.76 - 13.03: Back to Lobby — "So why is a bucket of popcorn twelve bucks too?"
  {
    name: 'popcorn',
    why: 'tight popcorn tub close-up (clear of flanking faces) then whip to shocked customer',
    keys: [
      K(R.popcorn, 'prop:popcorn', 'CU', -8, 12, 32, {push: 1.08, settle: [0.06, 0.22]}),
      K(T('popcorn', 'twelve'), 'youngman', 'MCU', -10, 3, 40, {move: 'whip', lead: 0.12, dur: 0.36, push: 1.08}),
    ],
  },

  // 13.03 - 15.38: RULE #1 HERO BEAT — DEAD-ON UNOBSTRUCTED CU ON BOSS VICTORY SMIRK!
  // With counter lowered to 0.62m and ticket shifted to x=0.38, banker's entire torso & smirk (y=0.77..1.34m) are 100% open!
  {
    name: 'smirk',
    why: 'direct straight-on close-up on theater boss hitting smug victory pose above 0.62m counter',
    keys: [
      K(R.smirk, 'banker', 'MCU', 0, 4, 36, {push: 1.14, roll: 2.5, roll1: 0, settle: [0.08, 0.22]}),
      K(T('smirk', 'smirks'), 'arms:banker', 'MCU', 0, 3, 36, {move: 'dolly', lead: 0.14, dur: 0.42, push: 1.12}),
    ],
  },

  // 15.38 - 19.65: LOCATION 2 CUT — Auditorium whisper reveal ("costs them less than a dollar to make")
  {
    name: 'cost',
    why: 'blue-night auditorium reveal showing tiny <$1 cost bar clearly without slicing side faces',
    keys: [
      K(R.cost, ['banker', 'youngman'], 'WS', 0, 5, 52, {push: 1.06, settle: [0.06, 0.28]}),
      K(T('cost', 'dollar'), 'prop:costbar', 'CU', -8, 14, 32, {move: 'dolly', lead: 0.22, dur: 0.62, push: 1.08}),
    ],
  },

  // 19.65 - 21.68: Auditorium — "$12 profit tower rockets sky-high!" (frames both characters + towering bars!)
  {
    name: 'profit',
    why: 'heroic wide shot capturing both reactions and the $12 profit bar rocketing skyward',
    keys: [
      K(R.profit, ['banker', 'youngman'], 'WS', 0, 4, 54, {push: 1.08, roll: -1.5, roll1: 0, settle: [0.08, 0.22]}),
    ],
  },

  // 21.68 - 24.69: Back to Lobby — snack bar bait!
  {
    name: 'bait',
    why: 'Lobby view of customer pulled straight toward the glowing popcorn tub',
    keys: [
      K(R.bait, ['banker', 'youngman'], 'FS', 0, 6, 52, {push: 1.05, settle: [0.06, 0.24]}),
      K(T('bait', 'snack'), 'prop:popcorn', 'CU', -6, 12, 32, {move: 'dolly', lead: 0.16, dur: 0.48, push: 1.08}),
    ],
  },

  // 24.69 - 30.86: Lobby ending — BUY or SNEAK binary prompt looping back into Frame 1!
  {
    name: 'ask',
    why: 'direct viewer prompt with BUY vs SNEAK banner, whip to popcorn for seamless loop',
    keys: [
      K(R.ask, ['banker', 'youngman'], 'WS', 0, 5, 52, {push: 1.05, settle: [0.06, 0.22]}),
      K(T('ask', 'Buy', 2), 'youngman', 'MCU', -8, 3, 40, {move: 'dolly', lead: 0.12, dur: 0.4, push: 1.08}),
      K(T('ask', 'Because'), 'prop:lobbyhero', 'MS', 0, 8, 46, {move: 'whip', lead: 0.12, dur: 0.34, push: 1.06}),
    ],
  },
];

export const KICKS: Kick[] = [
  {t: 0.15, a: 0.04, z: 0.18},
  {t: 6.34, a: 0.06, z: 0.24},   // "Nope!" cut into Auditorium
  {t: 14.36, a: 0.07, z: 0.26},  // Boss victory smirk pop!
  {t: 19.65, a: 0.09, z: 0.36},  // Profit tower rockets up!
  {t: 28.46, a: 0.05, z: 0.2},   // "Buy!"
];

export const WHIPS: Whip[] = [
  {t: 9.72, s: 0.22},
  {t: 11.42, s: 0.18},
  {t: 29.98, s: 0.24},
];

export const FLASHES: Flash[] = [
  {t: 5.99, a: 0.2},
  {t: 13.03, a: 0.18},
  {t: 19.65, a: 0.26},
];
