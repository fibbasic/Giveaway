// Calm, grounded character choreography for 12_fake_ticket using the animated-shorts-kit cast!
//   - Hero ('youngman'): places fake orange slip on his beige 1984 sedan, strolls off, returns at 5 PM humming & freezes!
//   - Brand-new Rookie ('youngwoman'): walks down the cobblestone sidewalk, stops at hero's bumper, flips the orange slip in awning shadow!
//   - Enforcer ('cop'): arrives at 5 PM standing solidly beside the chunky $500 yellow/red steel boot!
//   - Zero sideways oscillators, zero jumping spam — believable human pacing!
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

const HERO_AT_WIPER: [number, number, number] = [0.55, 0, 7.25];
const HERO_LEAVE: [number, number, number] = [-1.45, 0, 7.22];
const TICKET_WORLD: [number, number, number] = [0.63, 1.07, 9.22];
const BOOT_WORLD: [number, number, number] = [1.28, 0.35, 8.53];
const ROOKIE_STOP: [number, number, number] = [1.40, 0, 7.22];
const ROOKIE_AWNING: [number, number, number] = [0.15, 0, 5.75];
const AWNING_SLIP_WORLD: [number, number, number] = [0.40, 1.16, 6.20];
const COP_AT_BOOT: [number, number, number] = [1.65, 0, 7.22];
const HERO_AT_BOOT: [number, number, number] = [-0.45, 0, 7.22];

const lerp = (a: number, b: number, t: number) => a + (b - a) * Math.max(0, Math.min(1, t));
const sm = (t: number) => {
  const c = Math.max(0, Math.min(1, t));
  return c * c * (3 - 2 * c);
};

export function stage(f: number): Stage {
  const s = shotAt(f);
  const lf = s.lf;
  const t = f / 30;
  const P: PersonP[] = [];
  const K: CarP[] = [];

  // Subtle passing 1984 boxy car on the far lane (completely clear of all sidewalk cameras!)
  K.push({p: [28 - ((t * 4.2) % 56), 0, 14.4], ry: Math.PI, col: '#8d7c46', spin: t * 8});

  // Distant calm sidewalk pedestrians well clear of the hero block
  P.push(
    {who: 'shopper2', p: [-18 + t * 0.42, 0, 5.2], act: 'walk', expr: 'neutral', bg: true, pace: 0.72},
    {who: 'baker', p: [17 - t * 0.35, 0, 5.3], act: 'walk', expr: 'happy', dir: -1, bg: true, pace: 0.65},
  );

  let clock = 8.25; // 8:15 AM golden morning

  switch (s.name) {
    case 'hook': {
      // "Every morning in 1984, he parked downtown for free… by giving himself a fake parking ticket."
      const wGiving = W('hook', 'giving');
      const wFake = W('hook', 'fake');
      P.push({
        who: 'youngman',
        p: HERO_AT_WIPER,
        ...seq(lf, [
          [0, 'idle', 'smirk'],
          [wGiving, 'present', 'happy'],
          [wFake, 'wink', 'smug'],
        ]),
        gaze: lf < wFake ? TICKET_WORLD : 'cam',
        talk: true,
      });
      break;
    }

    case 'dash': {
      // "He kept one faded orange slip on the dash. Same spot. Same coffee."
      const wSame = W('dash', 'Same');
      P.push({
        who: 'youngman',
        p: HERO_AT_WIPER,
        ...seq(lf, [
          [0, 'point', 'smirk'],
          [wSame, 'cross', 'proud'],
        ]),
        gaze: lf < wSame ? TICKET_WORLD : 'cam',
      });
      break;
    }

    case 'june83': {
      // "Same faded date: June 1983." — macro rests cleanly on windshield ticket; hero waits casually on sidewalk
      P.push({
        who: 'youngman',
        p: [-0.85, 0, 7.25],
        act: 'idle',
        expr: 'smug',
        gaze: TICKET_WORLD,
      });
      break;
    }

    case 'years': {
      // "Meter maids never wrote a second ticket—so for two whole years, he paid zero dollars."
      const passX = lerp(-2.6, 2.0, sm(lf / Math.max(1, 165)));
      P.push({
        who: 'shopper',
        p: [passX, 0, 7.15],
        act: 'walk',
        expr: 'neutral',
        dir: 1,
        pace: 0.85,
        gaze: TICKET_WORLD,
      });
      P.push({
        who: 'youngman',
        p: HERO_LEAVE,
        act: 'wave',
        expr: 'smug',
        gaze: 'cam',
      });
      clock = 9.5;
      break;
    }

    case 'rookie': {
      // "Then a brand-new rookie walked down the block… and stopped right beside his bumper."
      const wStopped = W('rookie', 'stopped');
      const walkK = sm(lf / Math.max(1, wStopped + 8));
      const rx = lerp(4.2, ROOKIE_STOP[0], walkK);
      P.push({
        who: 'youngwoman',
        p: [rx, 0, ROOKIE_STOP[2]],
        ...seq(lf, [
          [0, 'walk', 'neutral'],
          [wStopped + 8, 'lookSide', 'surprised'],
        ]),
        dir: -1,
        pace: 0.92,
        gaze: TICKET_WORLD,
      });
      clock = 10.15;
      break;
    }

    case 'awning': {
      // "Under the awning shadow, she picked up the faded orange slip… and flipped it over."
      const wPicked = W('awning', 'picked');
      const wFlipped = W('awning', 'flipped');
      P.push({
        who: 'youngwoman',
        p: ROOKIE_AWNING,
        ...seq(lf, [
          [0, 'think', 'neutral'],
          [wPicked, 'present', 'surprised'],
          [wFlipped, 'point', 'smirk'],
        ]),
        dir: 1,
        gaze: lf < wPicked ? 'cam' : AWNING_SLIP_WORLD,
      });
      clock = 11.4;
      break;
    }

    case 'fivepm': {
      // "He walked back at five o'clock humming a song… and froze."
      const wFroze = W('fivepm', 'froze');
      const k = sm(lf / Math.max(1, wFroze));
      const hx = lerp(-2.9, HERO_AT_BOOT[0], k);
      P.push({
        who: 'youngman',
        p: [hx, 0, HERO_AT_BOOT[2]],
        ...seq(lf, [
          [0, 'walk', 'happy'],
          [wFroze, 'idle', 'surprised'],
        ]),
        dir: 1,
        pace: 0.95,
        gaze: BOOT_WORLD,
      });
      P.push({
        who: 'cop',
        p: COP_AT_BOOT,
        act: 'cross',
        expr: 'smug',
        gaze: HERO_AT_BOOT,
      });
      clock = 5.0; // 5:00 PM!
      break;
    }

    case 'boot': {
      // "His fake ticket was still there—right next to a $500 steel boot. Smart move… or deserved every dollar?"
      const wSmart = W('boot', 'Smart');
      const wDeserved = W('boot', 'deserved');
      P.push({
        who: 'youngman',
        p: HERO_AT_BOOT,
        ...seq(lf, [
          [0, 'slump', 'worried'],
          [wSmart, 'shrug', 'worried'],
          [wDeserved, 'lookSide', 'surprised'],
        ]),
        gaze: lf < wSmart ? BOOT_WORLD : 'cam',
      });
      P.push({
        who: 'cop',
        p: COP_AT_BOOT,
        ...seq(lf, [
          [0, 'point', 'smug'],
          [wSmart, 'cross', 'proud'],
        ]),
        gaze: lf < wSmart ? BOOT_WORLD : 'cam',
      });
      clock = 5.0;
      break;
    }
  }

  autoGaze(P, []);
  return {
    people: P,
    carts: [],
    extra: [],
    cars: K,
    meters: [],
    things: {},
    clock,
    nStoryCars: K.length,
  };
}
