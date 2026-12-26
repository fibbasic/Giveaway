// Multi-location camera takes for 10_popcorn_trap — Lobby (x=0) <-> Auditorium (x=32),
// plus a dead-on unobstructed MCU/CU victory smirk on the theater boss!
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';

export const PROPS: Props = {
  popcorn: [[-0.35, 1.48, 2.08], [0.46, 0.56, 0.42]],
  ticket: [[0.95, 1.18, 2.15], [0.42, 0.28, 0.24]],
  marquee: [[0, 3.45, -1.35], [3.6, 0.85, 0.3]],
  screen: [[32, 3.15, -1.32], [4.6, 2.05, 0.3]],
  bars: [[32, 1.25, 1.6], [1.65, 1.2, 0.6]],
  sellbar: [[32.95, 1.75, 1.6], [0.65, 1.45, 0.5]],
  costbar: [[31.05, 0.45, 1.6], [0.55, 0.52, 0.45]],
  lobbyhero: [[0.0, 1.35, 2.15], [1.85, 0.9, 0.8]],
};

export const TAKES: Take[] = [
  // 0.00 - 3.26: Frame-1 Lobby hook — boss, customer, glowing snack bar & giant popcorn tub
  {
    name: 'hook',
    why: 'immediate Lobby hook establishing cinema setting and giant popcorn tub',
    keys: [
      K(R.hook, ['banker', 'youngman'], 'FS', 0, 5, 46, {push: 1.09, settle: [0.09, 0.28]}),
      K(T('hook', 'business'), 'prop:popcorn', 'MS', -6, 12, 38, {move: 'dolly', lead: 0.16, dur: 0.5, push: 1.12}),
    ],
  },

  // 3.26 - 5.99: Lobby — $12 movie ticket setup
  {
    name: 'ticket',
    why: 'frame ticket stand then swing to eager customer reaction',
    keys: [
      K(R.ticket, 'prop:ticket', 'MS', 8, 12, 38, {push: 1.08, settle: [0.07, 0.24]}),
      K(T('ticket', 'rich'), 'youngman', 'MCU', -12, 3, 40, {move: 'pan', lead: 0.16, dur: 0.48, push: 1.1}),
    ],
  },

  // 5.99 - 9.76: LOCATION 2 CUT — Auditorium! "Nope. Most of that cash goes straight to Hollywood."
  {
    name: 'audit1',
    why: 'hard cut into dark blue theater auditorium revealing Hollywood ticket split',
    keys: [
      K(R.audit1, ['banker', 'youngman'], 'WS', 0, 4, 48, {push: 1.08, settle: [0.09, 0.26]}),
      K(T('audit1', 'Hollywood'), 'prop:screen', 'MS', 0, 1, 46, {move: 'pan', lead: 0.18, dur: 0.55, push: 1.08}),
    ],
  },

  // 9.76 - 13.03: Back to Lobby — "So why is a bucket of popcorn twelve bucks too?"
  {
    name: 'popcorn',
    why: 'whip back to glowing $12 popcorn tub in Lobby',
    keys: [
      K(R.popcorn, 'prop:popcorn', 'CU', -8, 12, 36, {push: 1.12, settle: [0.08, 0.24]}),
      K(T('popcorn', 'twelve'), 'youngman', 'MCU', -10, 3, 40, {move: 'whip', lead: 0.12, dur: 0.36, push: 1.1}),
    ],
  },

  // 13.03 - 15.38: RULE #1 HERO BEAT — HARD UNOBSTRUCTED CU ON BOSS VICTORY SMIRK!
  {
    name: 'smirk',
    why: 'direct straight-on close-up on theater boss hitting smug victory pose',
    keys: [
      K(R.smirk, 'banker', 'MCU', 0, 3, 36, {push: 1.16, roll: 2.5, roll1: 0, settle: [0.1, 0.22]}),
      K(T('smirk', 'smirks'), 'arms:banker', 'MCU', 0, 2, 34, {move: 'dolly', lead: 0.14, dur: 0.42, push: 1.14}),
    ],
  },

  // 15.38 - 19.65: LOCATION 2 CUT — Auditorium whisper reveal ("costs them less than a dollar to make")
  {
    name: 'cost',
    why: 'blue-night auditorium reveal showing tiny <$1 cost bar next to giant tub',
    keys: [
      K(R.cost, ['banker', 'youngman'], 'FS', 0, 5, 48, {push: 1.08, settle: [0.07, 0.3]}),
      K(T('cost', 'dollar'), 'prop:costbar', 'MS', -10, 14, 38, {move: 'dolly', lead: 0.22, dur: 0.65, push: 1.12}),
    ],
  },

  // 19.65 - 21.68: Auditorium — "$12 profit tower rockets sky-high!"
  {
    name: 'profit',
    why: 'low-angle heroic push watching $12 bar shoot up to the ceiling',
    keys: [
      K(R.profit, 'prop:bars', 'MS', 0, 4, 48, {push: 1.1, roll: -2.0, roll1: 0, settle: [0.09, 0.2]}),
    ],
  },

  // 21.68 - 24.69: Back to Lobby — snack bar bait!
  {
    name: 'bait',
    why: 'Lobby view of customer pulled straight toward the glowing popcorn tub',
    keys: [
      K(R.bait, ['banker', 'youngman'], 'FS', 4, 6, 46, {push: 1.08, settle: [0.07, 0.26]}),
      K(T('bait', 'snack'), 'prop:popcorn', 'MS', -4, 12, 38, {move: 'dolly', lead: 0.16, dur: 0.5, push: 1.12}),
    ],
  },

  // 24.69 - 30.86: Lobby ending — BUY or SNEAK binary prompt looping back into Frame 1!
  {
    name: 'ask',
    why: 'direct viewer prompt with BUY vs SNEAK banner, whip to popcorn for seamless loop',
    keys: [
      K(R.ask, ['banker', 'youngman'], 'FS', 0, 5, 48, {push: 1.06, settle: [0.07, 0.24]}),
      K(T('ask', 'Buy', 2), 'youngman', 'MCU', -8, 3, 40, {move: 'dolly', lead: 0.12, dur: 0.4, push: 1.1}),
      K(T('ask', 'Because'), 'prop:lobbyhero', 'MS', 0, 8, 44, {move: 'whip', lead: 0.12, dur: 0.34, push: 1.08}),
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
