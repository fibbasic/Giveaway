// Deterministic per-frame staging for 04_traffic_light (33s high-conflict loop experiment).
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
  oldStop: boolean;
  signalColor: 'red' | 'yellow' | 'green';
};

// Keep crash/traffic cars flanking the downtown intersection cleanly (clear of sidewalk cast at z=6.4..7.2).
const crashCars: CarP[] = [
  {p: [-3.95, 0, 9.6], ry: 0.24, col: '#b2391f'},
  {p: [3.95, 0, 9.6], ry: Math.PI - 0.24, col: '#2f4f6a'},
];

const calmCars: CarP[] = [
  {p: [-6.75, 0, 9.45], ry: Math.PI, col: '#3f6a4a'},
  {p: [6.75, 0, 9.45], ry: Math.PI, col: '#c9a24a'},
];

export function stage(f: number): Stage {
  const s = shotAt(f);
  const lf = s.lf;
  const P: PersonP[] = [];
  const extra: string[] = [];
  let cars: CarP[] = [...calmCars];
  const Mt: MeterP[] = [];
  const things: Things = {};
  let oldStop = true;
  let signalColor: 'red' | 'yellow' | 'green' = 'yellow';

  switch (s.name) {
    case 'hook': {
      cars = [...crashCars];
      oldStop = true;
      const stopF = W('hook', 'stop');
      P.push({
        who: 'cop',
        p: [0.0, 0, 6.6],
        ...seq(lf, [
          [0, 'wave', 'shock'],
          [stopF, 'flex', 'angry'],
        ]),
        sweat: true,
        gaze: 'cam',
      });
      P.push({
        who: 'banker',
        p: [-1.05, 0, 6.5],
        ...seq(lf, [
          [0, 'lookSide', 'surprised'],
          [stopF, 'shrug', 'worried'],
        ]),
        gaze: [0.0, 1.1, 6.6],
      });
      P.push({
        who: 'woman',
        p: [1.05, 0, 6.55],
        ...seq(lf, [
          [0, 'bounce', 'shock'],
          [stopF, 'tired', 'worried'],
        ]),
        gaze: [0.0, 1.1, 6.6],
      });
      break;
    }

    case 'chaos': {
      cars = [...crashCars];
      // Instant violent flip between GO and STOP with zero warning!
      oldStop = Math.floor(lf / 22) % 2 === 1;
      const goF = W('chaos', 'go');
      const stopF = W('chaos', 'stop');
      P.push({
        who: 'cop',
        p: [0.45, 0, 6.58],
        ...seq(lf, [
          [0, 'point', 'angry'],
          [goF, 'wave', 'surprised'],
          [stopF, 'point', 'rage'],
        ]),
        pointUp: true,
        sweat: true,
        gaze: [2.0, 2.5, 7.1],
      });
      P.push({
        who: 'man',
        p: [-0.88, 0, 6.6],
        ...seq(lf, [
          [0, 'shrug', 'worried'],
          [stopF, 'cross', 'angry'],
        ]),
        gaze: [2.0, 2.5, 7.1],
      });
      break;
    }

    case 'panic': {
      cars = [...crashCars];
      oldStop = Math.floor(lf / 14) % 2 === 0;
      const hornF = W('panic', 'horns');
      P.push({
        who: 'woman',
        p: [-0.92, 0, 6.52],
        ...seq(lf, [
          [0, 'bounce', 'shock'],
          [hornF, 'wave', 'worried'],
        ]),
        gaze: 'cam',
      });
      P.push({
        who: 'paperboy',
        p: [0.05, 0, 6.68],
        ...seq(lf, [
          [0, 'wave', 'surprised'],
          [hornF, 'bounce', 'shock'],
        ]),
        gaze: 'cam',
      });
      P.push({
        who: 'cop',
        p: [1.05, 0, 6.55],
        ...seq(lf, [
          [0, 'slump', 'tired'],
          [hornF, 'wave', 'angry'],
        ]),
        sweat: true,
        gaze: [0.05, 1.1, 6.68],
      });
      break;
    }

    case 'build': {
      signalColor = 'yellow';
      const glowF = W('build', 'glowing');
      P.push({
        who: 'mechanic',
        p: [12.06, 0, -0.32],
        ...seq(lf, [
          [0, 'think', 'neutral'],
          [Math.max(10, glowF - 14), 'eureka', 'happy'],
          [glowF, 'present', 'grin'],
        ]),
        gaze: 'cam',
      });
      break;
    }

    case 'turn': {
      const greenF = W('turn', 'green');
      const yellowF = W('turn', 'yellow');
      signalColor = lf < greenF ? 'red' : lf < yellowF ? 'green' : 'yellow';
      P.push({
        who: 'mechanic',
        p: [12.06, 0, -0.32],
        ...seq(lf, [
          [0, 'point', 'proud'],
          [greenF, 'present', 'happy'],
          [yellowF, 'eureka', 'grin'],
        ]),
        gaze: 'cam',
      });
      break;
    }

    case 'boom': {
      cars = [...calmCars];
      signalColor = lf < 55 ? 'green' : lf < 105 ? 'yellow' : 'red';
      const paidF = W('boom', 'paid');
      P.push({
        who: 'mechanic',
        p: [0.0, 0, 6.55],
        ...seq(lf, [
          [0, 'proud', 'happy'],
          [paidF, 'cheer', 'grin'],
        ]),
        gaze: 'cam',
      });
      P.push({
        who: 'banker',
        p: [-1.05, 0, 6.55],
        ...seq(lf, [
          [0, 'present', 'happy'],
          [paidF, 'cheer', 'grin'],
        ]),
        gaze: [0.0, 1.1, 6.55],
      });
      P.push({
        who: 'cop',
        p: [1.0, 0, 6.62],
        ...seq(lf, [
          [0, 'proud', 'happy'],
          [paidF, 'wave', 'grin'],
        ]),
        gaze: 'cam',
      });
      break;
    }

    case 'loop': {
      cars = [...calmCars];
      signalColor = 'yellow';
      P.push({
        who: 'mechanic',
        p: [0.1, 0, 6.58],
        ...seq(lf, [
          [0, 'present', 'proud'],
          [32, 'wink', 'grin'],
        ]),
        gaze: 'cam',
      });
      P.push({
        who: 'cop',
        p: [-0.95, 0, 6.58],
        act: 'proud',
        expr: 'happy',
        gaze: 'cam',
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
    clock: 14 + f / 30 / 120,
    nStoryCars: s.name === 'hook' || s.name === 'chaos' || s.name === 'panic' ? crashCars.length : calmCars.length,
    oldStop,
    signalColor,
  };
}
