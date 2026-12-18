// Deterministic per-frame staging for 02_self_serve_grocery (Clarence Saunders' self-service revolution).
import {TOTAL, shotAt, W, cl, ease, type V3} from '../../engine/core/clock';
import {autoGaze, carOn} from '../../engine/core/staging';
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
  turnstile: boolean;
  turnstileOpen: number;
};

const parkedCars: CarP[] = [
  {p: [-6.75, 0, 9.45], ry: Math.PI, col: '#2f4f6a'},
  {p: [6.75, 0, 9.45], ry: Math.PI, col: '#7a2f2a'},
];

export function stage(f: number): Stage {
  const s = shotAt(f);
  const lf = s.lf;
  const P: PersonP[] = [];
  const extra: string[] = [];
  const cars: CarP[] = [...parkedCars];
  const Mt: MeterP[] = [];
  const things: Things = {};
  let turnstile = false;
  let turnstileOpen = 0;

  switch (s.name) {
    case 'hook': {
      turnstile = true;
      const grabF = W('hook', 'grab');
      const basketF = W('hook', 'basket');
      P.push({
        who: 'goldman',
        p: [0.55, 0, -2.2],
        ...seq(lf, [
          [0, 'present', 'proud'],
          [grabF, 'point', 'smug'],
          [basketF, 'proud', 'grin'],
        ]),
        gaze: [-0.65, 1.1, -2.0],
      });
      P.push({
        who: 'woman',
        p: [-0.65, 0, -2.0],
        ...seq(lf, [
          [0, 'lookSide', 'surprised'],
          [grabF, 'idle', 'shock'],
        ]),
        basket: true,
        gaze: [0.55, 1.1, -2.2],
      });
      P.push({
        who: 'man',
        p: [-0.08, 0, -2.95],
        ...seq(lf, [
          [0, 'shrug', 'worried'],
          [grabF, 'wave', 'angry'],
        ]),
        gaze: [0.55, 1.1, -2.2],
      });
      break;
    }

    case 'oldway': {
      const overF = W('oldway', 'overworked');
      const tWalk = ease(cl((lf - 15) / Math.max(40, overF - 5)));
      const clerkZ = -4.2 + tWalk * 2.5;
      const clerkX = 0.65;

      P.push({
        who: 'woman',
        p: [-0.75, 0, -1.35],
        act: 'tired',
        expr: 'tired',
        gaze: [clerkX, 1.1, clerkZ],
      });
      P.push({
        who: 'shopper2',
        p: [-0.35, 0, -2.15],
        ...seq(lf, [
          [0, 'lookSide', 'neutral'],
          [overF, 'tired', 'worried'],
        ]),
        gaze: [clerkX, 1.1, clerkZ],
      });
      P.push({
        who: 'grandma',
        p: [0.05, 0, -2.9],
        ...seq(lf, [
          [0, 'idle', 'neutral'],
          [overF, 'tired', 'tired'],
        ]),
        gaze: [clerkX, 1.1, clerkZ],
      });
      P.push({
        who: 'man',
        p: [clerkX, 0, clerkZ],
        act: tWalk > 0.05 && tWalk < 0.96 ? 'walk' : 'tired',
        expr: 'worried',
        sweat: true,
        basket: true,
        gaze: [0.25, 1.1, 0.5],
      });
      break;
    }

    case 'mocked': {
      const sneerF = W('mocked', 'sneered');
      cars.push(carOn([[0, 18, 14.4], [240, -18, 14.4]], lf, '#2f4f6a', Math.PI, 'youngman'));
      P.push({
        who: 'goldman',
        p: [-0.35, 0, 6.5],
        ...seq(lf, [
          [0, 'think', 'worried'],
          [sneerF, 'lookSide', 'sad'],
        ]),
        gaze: [0.35, 1.1, 6.4],
      });
      P.push({
        who: 'banker',
        p: [0.35, 0, 6.4],
        ...seq(lf, [
          [0, 'cross', 'smug'],
          [sneerF, 'point', 'grin'],
        ]),
        gaze: [-0.35, 1.1, 6.5],
      });
      P.push({
        who: 'shopper2',
        p: [1.25, 0, 6.65],
        ...seq(lf, [
          [0, 'idle', 'smirk'],
          [sneerF, 'wink', 'happy'],
        ]),
        gaze: [-0.35, 1.1, 6.5],
      });
      P.push({
        who: 'man',
        p: [-1.25, 0, 6.65],
        ...seq(lf, [
          [0, 'cross', 'smug'],
          [sneerF, 'shrug', 'angry'],
        ]),
        gaze: [-0.35, 1.1, 6.5],
      });
      break;
    }

    case 'build': {
      extra.push('cal2', 'bulb');
      const brightF = W('build', 'bright');
      P.push({
        who: 'goldman',
        p: [12.0, 0, -0.35],
        ...seq(lf, [
          [0, 'think', 'neutral'],
          [Math.max(12, brightF - 18), 'eureka', 'happy'],
          [brightF, 'present', 'proud'],
        ]),
        gaze: 'cam',
      });
      break;
    }

    case 'turn': {
      extra.push('bulb');
      const candyF = W('turn', 'candy');
      P.push({
        who: 'goldman',
        p: [-0.35, 0, -5.8],
        ...seq(lf, [
          [0, 'present', 'happy'],
          [candyF, 'eureka', 'proud'],
        ]),
        basket: true,
        gaze: [0.45, 1.1, -5.3],
      });
      P.push({
        who: 'youngman',
        p: [0.45, 0, -5.3],
        ...seq(lf, [
          [0, 'think', 'neutral'],
          [candyF, 'cheer', 'surprised'],
        ]),
        gaze: [-0.35, 1.1, -5.8],
      });
      break;
    }

    case 'test': {
      turnstile = true;
      turnstileOpen = ease(cl(lf / 45));
      const secondF = W('test', 'second');
      const wrapF = W('test', 'wrapped');
      const tW = ease(cl(lf / 90));
      const tS = ease(cl((lf - secondF) / 70));

      P.push({
        who: 'woman',
        p: [0.15, 0, 5.2],
        ...seq(lf, [
          [0, 'walk', 'happy'],
          [32, 'cheer', 'grin'],
        ]),
        basket: true,
        gaze: [-0.45, 1.1, 6.9],
      });
      P.push({
        who: 'shopper',
        p: [0.75, 0, 6.1],
        ...seq(lf, [
          [0, 'idle', 'happy'],
          [secondF, 'present', 'grin'],
        ]),
        basket: true,
        gaze: [-0.25, 1.1, 7.6],
      });
      P.push({
        who: 'grandma',
        p: [1.35, 0, 6.35],
        ...seq(lf, [
          [0, 'idle', 'happy'],
          [wrapF, 'cheer', 'grin'],
        ]),
        basket: true,
        gaze: [0.1, 1.1, 7.8],
      });
      P.push({
        who: 'paperboy',
        p: [-1.2, 0, 6.2],
        ...seq(lf, [
          [0, 'wave', 'happy'],
          [wrapF, 'cheer', 'grin'],
        ]),
        gaze: 'cam',
      });
      P.push({
        who: 'goldman',
        p: [-0.55, 0, 5.4],
        ...seq(lf, [
          [0, 'proud', 'happy'],
          [secondF, 'cheer', 'grin'],
        ]),
        gaze: [0.1, 1.1, 7.4],
      });
      break;
    }

    case 'boom': {
      extra.push('coins', 'cal3');
      const u = ease(cl(lf / Math.max(120, s.len)));
      P.push({
        who: 'woman',
        p: [-0.48, 0, -9.0 + u * 1.9],
        act: 'walk',
        expr: 'happy',
        basket: true,
        gaze: [-1.15, 1.2, -7.8 + u * 1.9],
      });
      P.push({
        who: 'shopper',
        p: [0.52, 0, -8.5 + u * 1.8],
        act: 'walk',
        expr: 'grin',
        basket: true,
        gaze: [1.15, 1.2, -7.4 + u * 1.8],
      });
      P.push({
        who: 'youngman',
        p: [2.65, 0, -7.2],
        act: 'present',
        expr: 'happy',
        basket: true,
        gaze: [1.8, 1.2, -7.2],
      });
      P.push({
        who: 'grandma',
        p: [-2.65, 0, -7.6],
        act: 'idle',
        expr: 'proud',
        basket: true,
        gaze: [-1.8, 1.2, -7.6],
      });
      break;
    }

    case 'karma': {
      const shopF = W('karma', 'shop');
      cars.push(carOn([[0, 18, 14.4], [220, -14, 14.4]], lf, '#a8443a', Math.PI, 'rancher'));
      P.push({
        who: 'goldman',
        p: [0.0, 0, 6.2],
        ...seq(lf, [
          [0, 'proud', 'happy'],
          [Math.max(10, shopF - 14), 'present', 'proud'],
          [shopF, 'wink', 'grin'],
        ]),
        gaze: 'cam',
      });
      P.push({
        who: 'banker',
        p: [0.85, 0, 6.5],
        ...seq(lf, [
          [0, 'slump', 'sad'],
          [shopF, 'tired', 'worried'],
        ]),
        basket: true,
        gaze: [0.0, 1.1, 6.2],
      });
      P.push({
        who: 'man',
        p: [-0.85, 0, 6.5],
        ...seq(lf, [
          [0, 'lookSide', 'worried'],
          [shopF, 'shrug', 'sad'],
        ]),
        basket: true,
        gaze: [0.0, 1.1, 6.2],
      });
      break;
    }
  }

  autoGaze(P, Mt);
  return {
    people: P,
    carts: [],
    extra,
    cars,
    meters: Mt,
    things,
    clock: 9 + f / 30 / 120,
    nStoryCars: parkedCars.length,
    turnstile,
    turnstileOpen,
  };
}
