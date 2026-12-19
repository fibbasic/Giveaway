// Deterministic per-frame staging for 03_sliced_bread (Otto Rohwedder's 1928 sliced-bread invention).
import {TOTAL, shotAt, W, cl, ease} from '../../engine/core/clock';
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
  tossK: number;
  wrapK: number;
  bulbOn: boolean;
  bulbPop: number;
};

// Keep parked cars away from BAKERY [-9.6..-4.1] so sidewalk sightlines stay 100% open.
const parkedCars: CarP[] = [
  {p: [-13.5, 0, 9.45], ry: Math.PI, col: '#2f4f6a'},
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
  let tossK = 0;
  let wrapK = 0;
  let bulbOn = false;
  let bulbPop = 0;

  switch (s.name) {
    case 'hook': {
      const laughF = W('hook', 'laughed');
      cars.push(carOn([[0, 18, 14.4], [240, -18, 14.4]], lf, '#5a3a5a', Math.PI, 'rancher'));
      P.push({
        who: 'magee',
        p: [-5.32, 0, 6.24],
        ...seq(lf, [
          [0, 'present', 'proud'],
          [laughF, 'shrug', 'worried'],
        ]),
        gaze: [-6.05, 1.0, 5.26],
      });
      P.push({
        who: 'baker',
        p: [-6.66, 0, 6.18],
        ...seq(lf, [
          [0, 'cross', 'smug'],
          [laughF, 'point', 'grin'],
        ]),
        gaze: [-5.32, 1.1, 6.24],
      });
      P.push({
        who: 'banker',
        p: [-4.58, 0, 6.32],
        ...seq(lf, [
          [0, 'idle', 'smirk'],
          [laughF, 'flex', 'grin'],
        ]),
        gaze: [-5.32, 1.1, 6.24],
      });
      P.push({
        who: 'shopper2',
        p: [-7.26, 0, 6.32],
        ...seq(lf, [
          [0, 'lookSide', 'smug'],
          [laughF, 'cheer', 'happy'],
        ]),
        gaze: [-5.32, 1.1, 6.24],
      });
      break;
    }

    case 'whole': {
      const sawF = W('whole', 'sawed');
      P.push({
        who: 'woman',
        p: [-0.88, 0, -1.48],
        ...seq(lf, [
          [0, 'lookSide', 'worried'],
          [sawF, 'tired', 'angry'],
        ]),
        gaze: [0.0, 0.9, -1.55],
      });
      P.push({
        who: 'grandma',
        p: [0.85, 0, -2.28],
        ...seq(lf, [
          [0, 'think', 'sad'],
          [sawF, 'shrug', 'tired'],
        ]),
        gaze: [0.0, 0.9, -1.55],
      });
      break;
    }

    case 'mocked': {
      const staleF = W('mocked', 'stale');
      const crumbsF = W('mocked', 'crumbs');
      cars.push(carOn([[0, 18, 14.4], [260, -18, 14.4]], lf, '#2f4f6a', Math.PI, 'youngman'));
      P.push({
        who: 'magee',
        p: [-5.45, 0, 6.32],
        ...seq(lf, [
          [0, 'present', 'happy'],
          [staleF, 'lookSide', 'worried'],
          [crumbsF, 'slump', 'sad'],
        ]),
        gaze: [-6.78, 1.1, 6.18],
      });
      P.push({
        who: 'baker',
        p: [-6.78, 0, 6.18],
        ...seq(lf, [
          [0, 'cross', 'angry'],
          [staleF, 'point', 'rage'],
          [crumbsF, 'wave', 'angry'],
        ]),
        gaze: [-5.45, 1.1, 6.32],
      });
      P.push({
        who: 'man',
        p: [-7.35, 0, 6.25],
        ...seq(lf, [
          [0, 'cross', 'smug'],
          [staleF, 'shrug', 'angry'],
        ]),
        gaze: [-5.48, 1.1, 6.28],
      });
      break;
    }

    case 'fire': {
      const fireF = W('fire', 'fire');
      const goneF = W('fire', 'gone');
      P.push({
        who: 'magee',
        p: [12.05, 0, -0.32],
        ...seq(lf, [
          [0, 'lookSide', 'surprised'],
          [Math.max(8, fireF - 4), 'wave', 'shock'],
          [goneF, 'slump', 'sad'],
        ]),
        sweat: true,
        gaze: [11.35, 1.2, -1.0],
      });
      break;
    }

    case 'pins': {
      const pinF = W('pins', 'hairpins');
      const tossedF = W('pins', 'tossed');
      tossK = lf >= tossedF ? cl((lf - tossedF) / 28) : 0;
      P.push({
        who: 'magee',
        p: [-0.92, 0, -1.28],
        ...seq(lf, [
          [0, 'present', 'proud'],
          [pinF, 'proud', 'happy'],
          [tossedF, 'slump', 'sad'],
        ]),
        gaze: [0.0, 0.95, -1.55],
      });
      P.push({
        who: 'woman',
        p: [0.62, 0, -2.42],
        ...seq(lf, [
          [0, 'think', 'neutral'],
          [pinF, 'lookSide', 'surprised'],
          [tossedF, 'point', 'angry'],
        ]),
        gaze: [1.12, 0.6, -1.55],
      });
      break;
    }

    case 'turn': {
      const sliceF = W('turn', 'slice');
      const wrapF = W('turn', 'waxed');
      wrapK = lf >= wrapF - 12 ? cl((lf - (wrapF - 12)) / 32) : 0;
      bulbOn = lf >= Math.max(12, sliceF - 18);
      bulbPop = cl((lf - Math.max(12, sliceF - 18)) / 10);
      P.push({
        who: 'magee',
        p: [12.16, 0, -0.32],
        ...seq(lf, [
          [0, 'think', 'neutral'],
          [Math.max(12, sliceF - 18), 'eureka', 'happy'],
          [wrapF, 'present', 'grin'],
        ]),
        gaze: 'cam',
      });
      break;
    }

    case 'boom': {
      const soldF = W('boom', 'sold');
      const lineF = W('boom', 'lined');
      const u = ease(cl(lf / Math.max(120, s.len)));
      cars.push(carOn([[0, 18, 14.4], [260, -18, 14.4]], lf, '#3f6a4a', Math.PI, 'youngman'));
      P.push({
        who: 'baker',
        p: [-6.58, 0, 6.18],
        ...seq(lf, [
          [0, 'present', 'happy'],
          [soldF, 'cheer', 'grin'],
        ]),
        gaze: 'cam',
      });
      P.push({
        who: 'woman',
        p: [-5.62, 0, 6.26 - u * 0.14],
        ...seq(lf, [
          [0, 'idle', 'happy'],
          [soldF, 'cheer', 'grin'],
        ]),
        basket: true,
        gaze: [-6.05, 1.0, 5.26],
      });
      P.push({
        who: 'shopper',
        p: [-4.86, 0, 6.52],
        ...seq(lf, [
          [0, 'lookSide', 'happy'],
          [lineF, 'wave', 'grin'],
        ]),
        basket: true,
        gaze: [-5.62, 1.1, 6.26],
      });
      P.push({
        who: 'youngman',
        p: [-4.08, 0, 6.72],
        ...seq(lf, [
          [0, 'idle', 'happy'],
          [lineF, 'bounce', 'grin'],
        ]),
        basket: true,
        gaze: [-4.86, 1.1, 6.52],
      });
      P.push({
        who: 'paperboy',
        p: [-7.18, 0, 6.32],
        ...seq(lf, [
          [0, 'wave', 'happy'],
          [soldF, 'cheer', 'grin'],
        ]),
        gaze: 'cam',
      });
      break;
    }

    case 'karma': {
      const begF = W('karma', 'beg');
      const bestF = W('karma', 'best');
      cars.push(carOn([[0, 18, 14.4], [220, -14, 14.4]], lf, '#a8443a', Math.PI, 'rancher'));
      P.push({
        who: 'magee',
        p: [-5.96, 0, 6.26],
        ...seq(lf, [
          [0, 'proud', 'happy'],
          [begF, 'present', 'proud'],
          [bestF, 'wink', 'grin'],
        ]),
        gaze: 'cam',
      });
      P.push({
        who: 'baker',
        p: [-6.84, 0, 6.18],
        ...seq(lf, [
          [0, 'slump', 'worried'],
          [begF, 'present', 'happy'],
          [bestF, 'cheer', 'grin'],
        ]),
        basket: true,
        gaze: [-5.96, 1.1, 6.26],
      });
      P.push({
        who: 'banker',
        p: [-5.18, 0, 6.32],
        ...seq(lf, [
          [0, 'shrug', 'worried'],
          [bestF, 'cheer', 'grin'],
        ]),
        basket: true,
        gaze: [-5.96, 1.1, 6.26],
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
    tossK,
    wrapK,
    bulbOn,
    bulbPop,
  };
}
