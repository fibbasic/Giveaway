// Deterministic per-frame staging for 05_streetcar_scandal (1949 GM / National City Lines plot twist).
import {TOTAL, shotAt, W} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import {TRAM_FLOOR, type TramP, type WeatherP} from '../../engine/kits/streetcar/streetcar';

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
  tram: TramP | null;
  weather: WeatherP | null;
  snowGround: number;
  rippedTracks: boolean;
  showBus: boolean;
};

const BANK_X = 22.0;

export function stage(f: number): Stage {
  const s = shotAt(f);
  const lf = s.lf;
  const P: PersonP[] = [];
  const cars: CarP[] = [];
  const Mt: MeterP[] = [];
  const things: Things = {};
  let tram: TramP | null = null;
  let weather: WeatherP | null = null;
  let snowGround = 0;
  let rippedTracks = false;
  let showBus = false;

  switch (s.name) {
    case 'hook': {
      // Hero red-and-cream electric streetcar gleaming right on rails in front of First National Bank
      tram = {p: [BANK_X, 0, 9.75], ry: 0, spin: f * 0.04, cut: 0};
      weather = {kind: 'snow', amt: 0.45, c: [BANK_X, 3.0, 9.75], skip: [[BANK_X - 4.6, BANK_X + 4.6, 8.45, 11.05, 2.7]]};
      snowGround = 0.25;
      const wrongF = W('hook', 'wrong');
      P.push({
        who: 'mary',
        p: [21.32, 0, 11.35],
        ...seq(lf, [
          [0, 'point', 'surprised'],
          [wrongF, 'wave', 'shock'],
        ]),
        gaze: 'cam',
      });
      P.push({
        who: 'youngman',
        p: [22.68, 0, 11.38],
        ...seq(lf, [
          [0, 'shrug', 'neutral'],
          [wrongF, 'bounce', 'surprised'],
        ]),
        gaze: 'cam',
      });
      break;
    }

    case 'golden': {
      // Cutaway INSIDE the warm glowing streetcar (cut: 1 removes the camera-facing side wall!)
      tram = {p: [BANK_X, 0, 9.75], ry: 0, spin: f * 0.06, cut: 1};
      weather = {kind: 'snow', amt: 0.65, c: [BANK_X, 3.0, 9.75], skip: [[BANK_X - 4.6, BANK_X + 4.6, 8.45, 11.05, 2.7]]};
      snowGround = 0.35;
      const laF = W('golden', 'los');
      P.push({
        who: 'grandma',
        p: [21.15, TRAM_FLOOR, 9.52],
        inCar: true,
        ...seq(lf, [
          [0, 'proud', 'happy'],
          [laF, 'cheer', 'grin'],
        ]),
        gaze: 'cam',
      });
      P.push({
        who: 'woman',
        p: [22.0, TRAM_FLOOR, 9.48],
        inCar: true,
        ...seq(lf, [
          [0, 'present', 'happy'],
          [laF, 'wave', 'grin'],
        ]),
        gaze: 'cam',
      });
      P.push({
        who: 'paperboy',
        p: [22.85, TRAM_FLOOR, 9.52],
        inCar: true,
        ...seq(lf, [
          [0, 'bounce', 'grin'],
          [laF, 'cheer', 'happy'],
        ]),
        gaze: 'cam',
      });
      break;
    }

    case 'plot': {
      // Quietly buying up 45 American city transit lines outside First National Bank
      tram = {p: [28.6, 0, 9.75], ry: 0, spin: 0, cut: 0};
      const buyF = W('plot', 'buying');
      P.push({
        who: 'banker',
        p: [21.45, 0, 6.25],
        ...seq(lf, [
          [0, 'think', 'smug'],
          [buyF, 'present', 'grin'],
        ]),
        gaze: 'cam',
      });
      P.push({
        who: 'shopper2',
        p: [22.65, 0, 6.32],
        ...seq(lf, [
          [0, 'talk', 'neutral'],
          [buyF, 'present', 'happy'],
        ]),
        gaze: [21.45, 1.1, 6.25],
      });
      break;
    }

    case 'twist': {
      // Reveal: GM, Firestone Tire & Standard Oil standing behind the shell company
      cars.push({p: [18.5, 0, 9.45], ry: 0.08, col: '#24262e'});
      const gmF = W('twist', 'general');
      P.push({
        who: 'banker',
        p: [22.0, 0, 6.25],
        ...seq(lf, [
          [0, 'cross', 'smug'],
          [gmF, 'cheer', 'grin'],
        ]),
        gaze: 'cam',
      });
      P.push({
        who: 'preacher',
        p: [20.85, 0, 6.35],
        ...seq(lf, [
          [0, 'proud', 'smug'],
          [gmF, 'present', 'grin'],
        ]),
        gaze: 'cam',
      });
      P.push({
        who: 'shopper2',
        p: [23.15, 0, 6.35],
        ...seq(lf, [
          [0, 'think', 'happy'],
          [gmF, 'flex', 'grin'],
        ]),
        gaze: 'cam',
      });
      break;
    }

    case 'rip': {
      // Streetcar gone! Ripped rails + boxy diesel bus rolling behind furious citizens
      rippedTracks = true;
      showBus = true;
      const busF = W('rip', 'diesel');
      P.push({
        who: 'woman',
        p: [21.15, 0, 11.35],
        ...seq(lf, [
          [0, 'wave', 'angry'],
          [busF, 'shrug', 'shock'],
        ]),
        sweat: true,
        gaze: 'cam',
      });
      P.push({
        who: 'man',
        p: [22.0, 0, 11.4],
        ...seq(lf, [
          [0, 'point', 'rage'],
          [busF, 'cross', 'angry'],
        ]),
        pointUp: true,
        gaze: 'cam',
      });
      P.push({
        who: 'paperboy',
        p: [22.85, 0, 11.35],
        ...seq(lf, [
          [0, 'slump', 'sad'],
          [busF, 'wave', 'worried'],
        ]),
        gaze: 'cam',
      });
      break;
    }

    case 'court': {
      // 1949 federal court verdict: cop confronts nervous corporate executives under GUILTY 1949 sign
      const conF = W('court', 'convicted');
      P.push({
        who: 'cop',
        p: [21.15, 0, 6.3],
        ...seq(lf, [
          [0, 'point', 'angry'],
          [conF, 'flex', 'proud'],
        ]),
        gaze: [22.5, 1.1, 6.3],
      });
      P.push({
        who: 'banker',
        p: [22.25, 0, 6.32],
        ...seq(lf, [
          [0, 'slump', 'worried'],
          [conF, 'wave', 'shock'],
        ]),
        sweat: true,
        gaze: 'cam',
      });
      P.push({
        who: 'preacher',
        p: [23.2, 0, 6.35],
        ...seq(lf, [
          [0, 'lookSide', 'worried'],
          [conF, 'tired', 'sad'],
        ]),
        sweat: true,
        gaze: 'cam',
      });
      break;
    }

    case 'fine': {
      // Punchline: $5,000 per giant corporation... and $1 single dollar for the executive!
      const oneF = W('fine', 'one');
      P.push({
        who: 'banker',
        p: [22.0, 0, 6.28],
        ...seq(lf, [
          [0, 'shrug', 'smug'],
          [oneF, 'wink', 'grin'],
        ]),
        gaze: 'cam',
      });
      P.push({
        who: 'woman',
        p: [20.85, 0, 6.36],
        ...seq(lf, [
          [0, 'tired', 'shock'],
          [oneF, 'wave', 'rage'],
        ]),
        sweat: true,
        gaze: 'cam',
      });
      P.push({
        who: 'man',
        p: [23.15, 0, 6.36],
        ...seq(lf, [
          [0, 'cross', 'angry'],
          [oneF, 'slump', 'shock'],
        ]),
        sweat: true,
        gaze: 'cam',
      });
      break;
    }

    case 'outro': {
      // Golden-hour US comment-hook callback beside lone gleaming red streetcar
      tram = {p: [BANK_X, 0, 9.75], ry: 0, spin: f * 0.015, cut: 0};
      weather = {kind: 'snow', amt: 0.35, c: [BANK_X, 3.0, 9.75], skip: [[BANK_X - 4.6, BANK_X + 4.6, 8.45, 11.05, 2.7]]};
      snowGround = 0.2;
      P.push({
        who: 'mary',
        p: [21.34, 0, 11.35],
        ...seq(lf, [
          [0, 'present', 'happy'],
          [28, 'point', 'grin'],
        ]),
        gaze: 'cam',
      });
      P.push({
        who: 'mechanic',
        p: [22.66, 0, 11.38],
        ...seq(lf, [
          [0, 'think', 'neutral'],
          [24, 'shrug', 'happy'],
        ]),
        gaze: 'cam',
      });
      break;
    }
  }

  autoGaze(P, Mt);
  return {
    people: P,
    carts: [],
    extra: [],
    cars,
    meters: Mt,
    things,
    clock: 16 + f / 30 / 120,
    nStoryCars: cars.length,
    tram,
    weather,
    snowGround,
    rippedTracks,
    showBus,
  };
}
