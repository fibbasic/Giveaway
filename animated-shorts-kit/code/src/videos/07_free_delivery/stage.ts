// Deterministic per-frame staging for 07_free_delivery (Why "Free Delivery" Costs You More).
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
  barK: number;
  gapPulse: number;
  bagScale: number;
};

// Keep parked cars away from center storefront x=[-4.1..4.1] so sidewalk sightlines stay open.
const parkedCars: CarP[] = [
  {p: [-13.5, 0, 9.45], ry: Math.PI, col: '#2f566e'},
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
  let barK = 0;
  let gapPulse = 0;
  let bagScale = 1;

  switch (s.name) {
    case 'hook': {
      // Frame-1 shock: recurring fedora/glasses character front-and-center pointing straight at the FREE DELIVERY ROBBED YOU board.
      const robbedF = W('hook', 'robbed');
      cars.push(carOn([[0, 18, 14.4], [120, -18, 14.4]], lf, '#5a3a4a', Math.PI, 'youngman'));
      P.push({
        who: 'goldman',
        p: [-0.74, 0, 6.24],
        ...seq(lf, [
          [0, 'point', 'surprised'],
          [robbedF, 'wave', 'shock'],
        ]),
        gaze: 'cam',
      });
      P.push({
        who: 'woman',
        p: [0.74, 0, 6.26],
        ...seq(lf, [
          [0, 'lookSide', 'shock'],
          [robbedF, 'slump', 'worried'],
        ]),
        sweat: lf >= robbedF,
        gaze: [0.0, 1.5, 5.0],
      });
      break;
    }

    case 'math': {
      // Simple checkout breakdown: $10 order + $3 delivery = $13 total.
      const orderF = W('math', 'order');
      const delivF = W('math', 'Delivery');
      cars.push(carOn([[0, -18, 14.4], [160, 18, 14.4]], lf, '#3d5c48', Math.PI, 'rancher'));
      P.push({
        who: 'goldman',
        p: [-0.78, 0, 6.26],
        ...seq(lf, [
          [0, 'present', 'neutral'],
          [orderF, 'point', 'surprised'],
          [delivF, 'shrug', 'smug'],
        ]),
        gaze: 'cam',
      });
      P.push({
        who: 'woman',
        p: [0.78, 0, 6.26],
        ...seq(lf, [
          [0, 'think', 'neutral'],
          [orderF, 'lookSide', 'neutral'],
          [delivF, 'idle', 'happy'],
        ]),
        gaze: [0.0, 1.6, 5.0],
      });
      break;
    }

    case 'trap': {
      // Inside aisle: yellow threshold bar flashing SPEND $15 -> FREE DELIVERY ($10 / $15).
      const spendF = W('trap', 'Spend');
      const freeF = W('trap', 'free');
      barK = lf < spendF ? 0.67 : 0.67 + 0.08 * Math.sin((lf - spendF) * 0.35);
      carts.push({
        p: [0.06, 0, -1.06],
        ry: Math.PI * 0.85,
        fill: 0.45,
        sc: 1.05,
      });
      P.push({
        who: 'goldman',
        p: [-0.76, 0, -1.16],
        ...seq(lf, [
          [0, 'point', 'smirk'],
          [spendF, 'present', 'smug'],
          [freeF, 'wink', 'grin'],
        ]),
        gaze: 'cam',
      });
      P.push({
        who: 'woman',
        p: [0.76, 0, -1.18],
        ...seq(lf, [
          [0, 'lookSide', 'surprised'],
          [spendF, 'think', 'worried'],
          [freeF, 'wave', 'surprised'],
        ]),
        gaze: [0.0, 1.72, -1.82],
      });
      break;
    }

    case 'tempt': {
      // Shopper thinks she saves $3 and adds an extra $6 snack.
      const saveF = W('tempt', 'save');
      const addF = W('tempt', 'add');
      carts.push({
        p: [0.06, 0, -1.06],
        ry: Math.PI * 0.85,
        fill: lf >= addF ? 0.85 : 0.45,
        sc: 1.05,
      });
      P.push({
        who: 'woman',
        p: [-0.76, 0, -1.16],
        ...seq(lf, [
          [0, 'think', 'happy'],
          [saveF, 'cheer', 'grin'],
          [addF, 'push', 'happy'],
        ]),
        gaze: [0.0, 1.72, -1.82],
      });
      P.push({
        who: 'man',
        p: [0.76, 0, -1.18],
        ...seq(lf, [
          [0, 'cross', 'neutral'],
          [saveF, 'lookSide', 'surprised'],
          [addF, 'shrug', 'worried'],
        ]),
        gaze: [-0.45, 1.65, -1.82],
      });
      break;
    }

    case 'snack': {
      // Receipt unrolls: $10 order + $6 snack = $16 paid instead of $13.
      const totalF = W('snack', 'Total');
      const sixteenF = W('snack', 'sixteen');
      receiptK = lf < 4 ? 0.88 : ease(cl((lf - 4) / Math.max(18, totalF + 14)));
      carts.push({
        p: [-0.52, 0, 5.66],
        ry: -0.22,
        fill: 0.9,
        sc: 1.04,
      });
      P.push({
        who: 'woman',
        p: [-0.94, 0, 6.26],
        ...seq(lf, [
          [0, 'lookSide', 'surprised'],
          [totalF, 'wave', 'shock'],
          [sixteenF, 'slump', 'shock'],
        ]),
        sweat: lf >= totalF,
        gaze: [0.15, 1.5, 5.0],
      });
      P.push({
        who: 'goldman',
        p: [0.92, 0, 6.26],
        ...seq(lf, [
          [0, 'point', 'surprised'],
          [totalF, 'present', 'worried'],
          [sixteenF, 'shrug', 'angry'],
        ]),
        gaze: 'cam',
      });
      break;
    }

    case 'profit': {
      // Shopkeeper payoff: crossed-out -$3 fee vs giant green +$6 extra profit.
      const loseF = W('profit', 'lose');
      const madeF = W('profit', 'made');
      cars.push(carOn([[0, 18, 14.4], [140, -18, 14.4]], lf, '#46586e', Math.PI, 'youngman'));
      P.push({
        who: 'woman',
        p: [-0.9, 0, 6.3],
        ...seq(lf, [
          [0, 'cross', 'angry'],
          [loseF, 'lookSide', 'surprised'],
          [madeF, 'tired', 'shock'],
        ]),
        gaze: [0.55, 1.75, 4.94],
      });
      P.push({
        who: 'goldman',
        p: [0.02, 0, 6.34],
        ...seq(lf, [
          [0, 'idle', 'smug'],
          [loseF, 'shrug', 'smirk'],
          [madeF, 'cheer', 'grin'],
        ]),
        gaze: 'cam',
      });
      P.push({
        who: 'man',
        p: [0.92, 0, 6.28],
        ...seq(lf, [
          [0, 'think', 'neutral'],
          [loseF, 'point', 'surprised'],
          [madeF, 'wave', 'angry'],
        ]),
        gaze: [0.02, 1.4, 6.2],
      });
      break;
    }

    case 'gap': {
      // Inside aisle: $14.00 popular item right next to $15.00 threshold = $1.00 SHORT on purpose.
      const pricedF = W('gap', 'priced');
      const belowF = W('gap', 'below');
      gapPulse = lf >= pricedF ? ease(cl((lf - pricedF) / 14)) : 0.2;
      P.push({
        who: 'goldman',
        p: [-0.74, 0, -1.14],
        ...seq(lf, [
          [0, 'present', 'smug'],
          [pricedF, 'point', 'surprised'],
          [belowF, 'shrug', 'smirk'],
        ]),
        gaze: 'cam',
      });
      P.push({
        who: 'shopper',
        p: [0.74, 0, -1.16],
        ...seq(lf, [
          [0, 'think', 'neutral'],
          [pricedF, 'lookSide', 'worried'],
          [belowF, 'wave', 'angry'],
        ]),
        gaze: [-0.45, 1.75, -1.82],
      });
      break;
    }

    case 'pile': {
      // Overflowing cart next to shaky "YOU SAVED $3" badge while total hits $28.
      const fillingF = W('pile', 'filling');
      const wonF = W('pile', 'won');
      bagScale = 1 + 0.18 * ease(cl(lf / Math.max(20, wonF)));
      carts.push({
        p: [0.06, 0, -1.04],
        ry: Math.PI * 0.85,
        fill: 1,
        sc: 1.15,
      });
      P.push({
        who: 'woman',
        p: [-0.76, 0, -1.16],
        ...seq(lf, [
          [0, 'push', 'worried'],
          [fillingF, 'wave', 'shock'],
          [wonF, 'slump', 'shock'],
        ]),
        sweat: true,
        gaze: [0.0, 1.75, -1.82],
      });
      P.push({
        who: 'goldman',
        p: [0.78, 0, -1.18],
        ...seq(lf, [
          [0, 'idle', 'smirk'],
          [fillingF, 'present', 'smug'],
          [wonF, 'wink', 'grin'],
        ]),
        gaze: 'cam',
      });
      break;
    }

    case 'loop': {
      // Golden-hour seamless loop callback matching Frame 1 framing with $13 vs $16 final receipts.
      const checkF = W('loop', 'check');
      const becauseF = W('loop', 'Because');
      cars.push(carOn([[0, 18, 14.4], [150, -18, 14.4]], lf, '#9d4c32', Math.PI, 'youngman'));
      P.push({
        who: 'goldman',
        p: [-0.74, 0, 6.24],
        ...seq(lf, [
          [0, 'present', 'neutral'],
          [checkF, 'point', 'angry'],
          [becauseF, 'wave', 'shock'],
        ]),
        gaze: 'cam',
      });
      P.push({
        who: 'woman',
        p: [0.74, 0, 6.26],
        ...seq(lf, [
          [0, 'cross', 'angry'],
          [checkF, 'point', 'surprised'],
          [becauseF, 'lookSide', 'shock'],
        ]),
        gaze: [0.0, 1.7, 4.94],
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
    clock: 14 + f / 30 / 120,
    nStoryCars: parkedCars.length,
    receiptK,
    barK,
    gapPulse,
    bagScale,
  };
}
