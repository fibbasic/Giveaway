// Deterministic per-frame staging for 06_ten_for_ten (The Fake "10 for $10" Grocery Store Trap).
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
  receiptK: number;
  canCount: number;
  highlightLeft: number;
};

// Keep parked cars away from center storefront x=[-4.1..4.1] so sidewalk sightlines stay open.
const parkedCars: CarP[] = [
  {p: [-13.5, 0, 9.45], ry: Math.PI, col: '#31546e'},
  {p: [6.75, 0, 9.45], ry: Math.PI, col: '#8d3328'},
];

export function stage(f: number): Stage {
  const s = shotAt(f);
  const lf = s.lf;
  const P: PersonP[] = [];
  const carts: CartP[] = [];
  const extra: string[] = [];
  const cars: CarP[] = [...parkedCars];
  const Mt: MeterP[] = [];
  const things: Things = {};
  let receiptK = 0;
  let canCount = 10;
  let highlightLeft = 0;

  switch (s.name) {
    case 'hook': {
      // Frame-1 shock: shopper reaching excitedly for the giant 10 FOR $10 trap while manager grins.
      const screamsF = W('hook', 'screams');
      cars.push(carOn([[0, 18, 14.4], [120, -18, 14.4]], lf, '#5a3a4a', Math.PI, 'youngman'));
      P.push({
        who: 'woman',
        p: [-0.74, 0, 6.26],
        ...seq(lf, [
          [0, 'point', 'surprised'],
          [screamsF, 'wave', 'shock'],
        ]),
        gaze: [0.0, 1.35, 5.1],
      });
      P.push({
        who: 'goldman',
        p: [0.74, 0, 6.24],
        ...seq(lf, [
          [0, 'idle', 'smug'],
          [screamsF, 'proud', 'grin'],
        ]),
        gaze: 'cam',
      });
      break;
    }

    case 'fake': {
      // Reveal: 10 FOR $10 vs $1.00 EACH — manager shrugs while shoppers realize it's zero discount.
      const chargeF = W('fake', 'charge');
      const oneF = W('fake', 'one');
      canCount = 1;
      cars.push(carOn([[0, -18, 14.4], [160, 18, 14.4]], lf, '#3d5c48', Math.PI, 'rancher'));
      P.push({
        who: 'woman',
        p: [-0.9, 0, 6.3],
        ...seq(lf, [
          [0, 'lookSide', 'surprised'],
          [chargeF, 'shrug', 'worried'],
          [oneF, 'point', 'angry'],
        ]),
        gaze: [0.68, 1.35, 5.05],
      });
      P.push({
        who: 'goldman',
        p: [0.02, 0, 6.36],
        ...seq(lf, [
          [0, 'idle', 'smirk'],
          [chargeF, 'shrug', 'smug'],
          [oneF, 'wink', 'grin'],
        ]),
        gaze: 'cam',
      });
      P.push({
        who: 'man',
        p: [0.92, 0, 6.28],
        ...seq(lf, [
          [0, 'cross', 'neutral'],
          [chargeF, 'think', 'surprised'],
          [oneF, 'tired', 'angry'],
        ]),
        gaze: [-0.02, 1.2, 6.0],
      });
      break;
    }

    case 'anchor': {
      // Inside grocery aisle: giant red LIMIT 10 tag triggers FOMO panic and an overflowing cart.
      const slapF = W('anchor', 'slap');
      const panicF = W('anchor', 'panicking');
      carts.push({
        p: [0.08, 0, -1.08],
        ry: Math.PI * 0.85,
        fill: 1,
        sc: 1.15,
      });
      P.push({
        who: 'woman',
        p: [-0.68, 0, -1.16],
        ...seq(lf, [
          [0, 'lookSide', 'surprised'],
          [slapF, 'wave', 'worried'],
          [panicF, 'push', 'shock'],
        ]),
        sweat: lf >= panicF,
        gaze: [0.0, 1.48, -1.78],
      });
      P.push({
        who: 'shopper',
        p: [0.7, 0, -1.24],
        ...seq(lf, [
          [0, 'think', 'worried'],
          [slapF, 'point', 'surprised'],
          [panicF, 'wave', 'shock'],
        ]),
        gaze: [0.0, 1.48, -1.78],
      });
      break;
    }

    case 'leftdigit': {
      // Inside grocery aisle: $4.99 vs $5.00 side-by-side optical illusion.
      const singleF = W('leftdigit', 'single');
      const feelsF = W('leftdigit', 'feels');
      highlightLeft = lf >= singleF ? ease(cl((lf - singleF) / 14)) : 0.35;
      P.push({
        who: 'goldman',
        p: [-0.74, 0, -1.14],
        ...seq(lf, [
          [0, 'present', 'smug'],
          [singleF, 'point', 'grin'],
          [feelsF, 'wink', 'smug'],
        ]),
        gaze: 'cam',
      });
      P.push({
        who: 'man',
        p: [0.74, 0, -1.14],
        ...seq(lf, [
          [0, 'think', 'neutral'],
          [singleF, 'lookSide', 'surprised'],
          [feelsF, 'shrug', 'worried'],
        ]),
        gaze: [-0.46, 1.4, -1.76],
      });
      break;
    }

    case 'receipt': {
      // Storefront payoff: tall white $4.00 -> $38.00 receipt unrolls unobstructed beside shocked shopper & full cart.
      const holdingF = W('receipt', 'holding');
      receiptK = lf < 4 ? 0.92 : ease(cl((lf - 4) / Math.max(16, holdingF + 10)));
      carts.push({
        p: [-0.52, 0, 5.66],
        ry: -0.22,
        fill: 1,
        sc: 1.08,
      });
      P.push({
        who: 'woman',
        p: [-0.94, 0, 6.26],
        ...seq(lf, [
          [0, 'lookSide', 'surprised'],
          [holdingF, 'slump', 'shock'],
        ]),
        sweat: true,
        gaze: [0.05, 1.45, 5.15],
      });
      P.push({
        who: 'goldman',
        p: [0.92, 0, 6.26],
        ...seq(lf, [
          [0, 'present', 'happy'],
          [holdingF, 'cheer', 'grin'],
        ]),
        gaze: 'cam',
      });
      break;
    }

    case 'loop': {
      // Golden-hour seamless callback echoing Frame 1's 10 FOR $10 composition.
      const trickedF = W('loop', 'tricked');
      const whichF = W('loop', 'which');
      cars.push(carOn([[0, 18, 14.4], [150, -18, 14.4]], lf, '#9d4c32', Math.PI, 'youngman'));
      P.push({
        who: 'woman',
        p: [-0.74, 0, 6.26],
        ...seq(lf, [
          [0, 'cross', 'angry'],
          [trickedF, 'point', 'surprised'],
          [whichF, 'wave', 'shock'],
        ]),
        gaze: 'cam',
      });
      P.push({
        who: 'goldman',
        p: [0.74, 0, 6.24],
        ...seq(lf, [
          [0, 'shrug', 'smug'],
          [trickedF, 'wink', 'grin'],
          [whichF, 'idle', 'smug'],
        ]),
        gaze: 'cam',
      });
      break;
    }
  }

  autoGaze(P, Mt);
  return {
    people: P,
    carts,
    extra,
    cars,
    meters: Mt,
    things,
    clock: 11 + f / 30 / 120,
    nStoryCars: parkedCars.length,
    receiptK,
    canCount,
    highlightLeft,
  };
}
