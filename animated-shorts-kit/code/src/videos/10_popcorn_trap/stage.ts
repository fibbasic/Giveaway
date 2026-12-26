// Dual-location staging for 10_popcorn_trap:
//   Room A (Lobby, x=0): theater boss (banker) behind snack bar + customer (youngman) front-left
//   Room B (Auditorium, x=32): center-aisle reveal with glowing silver screen & animated profit bars!
import {TOTAL, shotAt, W} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';

export {TOTAL, shotAt};

export type Stage = {
  people: PersonP[];
  carts: CartP[];
  extra: string[];
  cars: CarP[];
  meters: MeterP[];
  things: Things;
  clock: number;
  nStoryCars: number;
};

// Lobby coordinates (0 overlap with 0.62m counter z=1.65..2.55, back wall z=-1.35)
const BOSS_LOBBY: [number, number, number] = [1.05, 0, 1.05];
const CUST_LOBBY: [number, number, number] = [-0.88, 0, 3.25];
const POPCORN_L: [number, number, number] = [-0.45, 1.02, 2.08];
const TICKET_L: [number, number, number] = [0.38, 0.78, 2.15];

// Auditorium coordinates (center aisle x=29.3..34.7 wide open — 0.70m clear of seats!)
const BOSS_AUDIT: [number, number, number] = [30.0, 0, 2.55];
const CUST_AUDIT: [number, number, number] = [34.0, 0, 2.65];
const SCREEN_A: [number, number, number] = [32.0, 3.15, -1.25];
const SELL_BAR_A: [number, number, number] = [32.95, 2.0, 1.6];

const lerp = (a: number, b: number, t: number) => a + (b - a) * Math.max(0, Math.min(1, t));
const sm = (t: number) => {
  const c = Math.max(0, Math.min(1, t));
  return c * c * (3 - 2 * c);
};

export function stage(f: number): Stage {
  const s = shotAt(f);
  const lf = s.lf;
  const P: PersonP[] = [];

  switch (s.name) {
    case 'hook': {
      // Lobby Frame-1 hook: boss presents giant popcorn tub slyly; customer shocked
      P.push({
        who: 'banker',
        p: BOSS_LOBBY,
        ...seq(lf, [
          [0, 'present', 'smirk'],
          [W('hook', 'movie') + 30, 'cross', 'smug'],
        ]),
        gaze: 'cam',
        talk: true,
      });
      P.push({
        who: 'youngman',
        p: CUST_LOBBY,
        ...seq(lf, [
          [0, 'lookSide', 'surprised'],
          [38, 'think', 'worried'],
        ]),
        gaze: POPCORN_L,
      });
      break;
    }

    case 'ticket': {
      // Lobby: "You think that twelve-dollar ticket makes them rich?"
      P.push({
        who: 'banker',
        p: BOSS_LOBBY,
        ...seq(lf, [
          [0, 'shrug', 'smirk'],
          [W('ticket', 'rich'), 'wink', 'smug'],
        ]),
        gaze: CUST_LOBBY,
      });
      P.push({
        who: 'youngman',
        p: CUST_LOBBY,
        ...seq(lf, [
          [0, 'point', 'happy'],
          [W('ticket', 'rich'), 'bounce', 'surprised'],
        ]),
        gaze: TICKET_L,
        talk: true,
      });
      break;
    }

    case 'audit1': {
      // Auditorium cut #1: "Nope. Most of that cash goes straight to Hollywood."
      const wHolly = W('audit1', 'Hollywood');
      P.push({
        who: 'banker',
        p: BOSS_AUDIT,
        ...seq(lf, [
          [0, 'shrug', 'neutral'],
          [W('audit1', 'cash'), 'point', 'worried'],
        ]),
        pointUp: true,
        gaze: SCREEN_A,
        talk: true,
      });
      P.push({
        who: 'youngman',
        p: CUST_AUDIT,
        ...seq(lf, [
          [0, 'lookSide', 'surprised'],
          [wHolly - 4, 'slump', 'worried'],
        ]),
        gaze: SCREEN_A,
      });
      break;
    }

    case 'popcorn': {
      // Back to Lobby: "So why is a bucket of popcorn twelve bucks too?"
      P.push({
        who: 'banker',
        p: BOSS_LOBBY,
        ...seq(lf, [
          [0, 'idle', 'smirk'],
          [W('popcorn', 'twelve'), 'present', 'grin'],
        ]),
        gaze: POPCORN_L,
      });
      P.push({
        who: 'youngman',
        p: CUST_LOBBY,
        ...seq(lf, [
          [0, 'think', 'worried'],
          [W('popcorn', 'popcorn'), 'point', 'shock'],
        ]),
        gaze: POPCORN_L,
        talk: true,
      });
      break;
    }

    case 'smirk': {
      // RULE #1 HERO BEAT: Tight, unobstructed victory smirk close-up on the theater boss!
      const wBoss = W('smirk', 'boss');
      const wSmirks = W('smirk', 'smirks');
      P.push({
        who: 'banker',
        p: BOSS_LOBBY,
        ...seq(lf, [
          [0, 'cross', 'smirk'],
          [wBoss - 2, 'proud', 'grin'],
          [wSmirks - 1, 'flex', 'smug'],
        ]),
        gaze: 'cam',
      });
      P.push({
        who: 'youngman',
        p: CUST_LOBBY,
        act: 'lookSide',
        expr: 'worried',
        gaze: BOSS_LOBBY,
      });
      break;
    }

    case 'cost': {
      // Auditorium cut #2 (blue-night whisper): "You see, that giant tub costs them less than a dollar to make."
      P.push({
        who: 'banker',
        p: BOSS_AUDIT,
        ...seq(lf, [
          [0, 'present', 'smug'],
          [W('cost', 'dollar'), 'wink', 'grin'],
        ]),
        gaze: [31.05, 0.55, 1.6],
        talk: true,
      });
      P.push({
        who: 'youngman',
        p: CUST_AUDIT,
        ...seq(lf, [
          [0, 'lookSide', 'surprised'],
          [W('cost', 'dollar'), 'eureka', 'shock'],
        ]),
        gaze: [31.05, 0.55, 1.6],
      });
      break;
    }

    case 'profit': {
      // Auditorium: "That's a huge profit jump!" — $12 golden tower rockets up!
      P.push({
        who: 'banker',
        p: BOSS_AUDIT,
        ...seq(lf, [
          [0, 'cheer', 'grin'],
          [W('profit', 'jump'), 'flex', 'proud'],
        ]),
        gaze: SELL_BAR_A,
      });
      P.push({
        who: 'youngman',
        p: CUST_AUDIT,
        ...seq(lf, [
          [0, 'eureka', 'shock'],
          [W('profit', 'jump'), 'slump', 'shock'],
        ]),
        gaze: SELL_BAR_A,
      });
      break;
    }

    case 'bait': {
      // Back to Lobby: "The movie is just bait to walk you past the snack bar."
      const walkK = sm(lf / 48);
      const cx = lerp(CUST_LOBBY[0], -0.45, walkK);
      const cz = lerp(CUST_LOBBY[2], 3.12, walkK);
      P.push({
        who: 'banker',
        p: BOSS_LOBBY,
        ...seq(lf, [
          [0, 'wave', 'smug'],
          [W('bait', 'snack'), 'present', 'grin'],
        ]),
        gaze: POPCORN_L,
        talk: true,
      });
      P.push({
        who: 'youngman',
        p: [cx, 0, cz],
        ...seq(lf, [
          [0, 'walk', 'happy'],
          [44, 'eureka', 'grin'],
        ]),
        gaze: POPCORN_L,
      });
      break;
    }

    case 'ask': {
      // Lobby ending: "Be honest, do you buy the popcorn or sneak snacks in? Buy or sneak? Because..."
      const wBuy2 = Math.round((28.46 - 24.69) * 30); // second "Buy" in "Buy or sneak?"
      const wBecause = W('ask', 'Because');
      P.push({
        who: 'banker',
        p: BOSS_LOBBY,
        ...seq(lf, [
          [0, 'wink', 'smug'],
          [wBuy2, 'point', 'happy'],
          [wBecause, 'proud', 'smirk'],
        ]),
        gaze: 'cam',
      });
      P.push({
        who: 'youngman',
        p: [-0.45, 0, 3.12],
        ...seq(lf, [
          [0, 'shrug', 'happy'],
          [wBuy2, 'wave', 'grin'],
          [wBecause, 'lookSide', 'surprised'],
        ]),
        gaze: lf < wBecause ? 'cam' : POPCORN_L,
        talk: lf < wBecause,
      });
      break;
    }
  }

  autoGaze(P, []);
  return {
    people: P,
    carts: [],
    extra: [],
    cars: [],
    meters: [],
    things: {},
    clock: 19.5,
    nStoryCars: 0,
  };
}
