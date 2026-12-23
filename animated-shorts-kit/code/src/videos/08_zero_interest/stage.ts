// Deterministic per-frame staging for 08_zero_interest (Why the "0% Interest" Deal Costs Double).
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
  calMonth: number;
  billK: number;
  coinK: number;
  phonePop: number;
};

// Keep parked cars completely clear of FIRST NATIONAL BANK frontage (x = 19.4..25.4).
const parkedCars: CarP[] = [
  {p: [12.2, 0, 9.45], ry: Math.PI, col: '#2f566e'},
  {p: [30.8, 0, 9.45], ry: Math.PI, col: '#8d3328'},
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
  let calMonth = 1;
  let billK = 0;
  let coinK = 0;
  let phonePop = 0;

  switch (s.name) {
    case 'hook': {
      // Tight Frame-1 conflict outside FIRST NATIONAL BANK: recurring fedora/glasses hero right beside 0% INTEREST TRAP sign.
      const trappedF = W('hook', 'trapped');
      const lookF = W('hook', 'Look');
      phonePop = ease(cl(lf / 18));
      cars.push(carOn([[0, 40, 14.4], [140, 8, 14.4]], lf, '#5a3a4a', Math.PI, 'youngman'));
      P.push({
        who: 'goldman',
        p: [21.74, 0, 6.26],
        ...seq(lf, [
          [0, 'point', 'shock'],
          [trappedF, 'wave', 'angry'],
          [lookF, 'present', 'surprised'],
        ]),
        sweat: lf >= trappedF,
        gaze: 'cam',
      });
      break;
    }

    case 'bait': {
      // $100 phone, $0 down today — banker tempts shopper with bright friendly deal.
      const phoneF = W('bait', 'phone');
      const zeroF = W('bait', 'Zero');
      phonePop = 1;
      cars.push(carOn([[0, 8, 14.4], [150, 40, 14.4]], lf, '#3d5c48', Math.PI, 'rancher'));
      P.push({
        who: 'goldman',
        p: [21.72, 0, 6.26],
        ...seq(lf, [
          [0, 'think', 'happy'],
          [phoneF, 'present', 'grin'],
          [zeroF, 'cheer', 'happy'],
        ]),
        gaze: 'cam',
      });
      P.push({
        who: 'banker',
        p: [23.12, 0, 6.26],
        ...seq(lf, [
          [0, 'present', 'happy'],
          [zeroF, 'wink', 'smug'],
        ]),
        gaze: [22.4, 1.6, 5.4],
      });
      break;
    }

    case 'clock': {
      // Eleven months paid on time — calendar flips briskly 1 -> 11.
      const elevenF = W('clock', 'Eleven');
      const extraF = W('clock', 'extra');
      calMonth = Math.min(11, 1 + Math.floor(ease(cl((lf - Math.max(0, elevenF - 4)) / 68)) * 10.99));
      P.push({
        who: 'goldman',
        p: [21.74, 0, 6.26],
        ...seq(lf, [
          [0, 'present', 'happy'],
          [extraF, 'cheer', 'grin'],
        ]),
        gaze: 'cam',
      });
      P.push({
        who: 'woman',
        p: [23.1, 0, 6.26],
        ...seq(lf, [
          [0, 'idle', 'happy'],
          [extraF, 'think', 'neutral'],
        ]),
        gaze: [22.4, 1.75, 4.92],
      });
      break;
    }

    case 'miss': {
      // Month 12 hits — ONE DAY LATE! Blue-night MOOD(f) drops in look.ts while goldman snaps into shock.
      const hitsF = W('miss', 'hits');
      const lateF = W('miss', 'late');
      calMonth = 12;
      P.push({
        who: 'goldman',
        p: [21.82, 0, 6.26],
        ...seq(lf, [
          [0, 'lookSide', 'worried'],
          [hitsF, 'wave', 'shock'],
          [lateF, 'slump', 'shock'],
        ]),
        sweat: true,
        gaze: 'cam',
      });
      break;
    }

    case 'clause': {
      // Workshop INTERIOR spotlight: Boom. Tiny fine print wakes up. Backdated interest!
      const tinyF = W('clause', 'Tiny');
      const backF = W('clause', 'Backdated');
      P.push({
        who: 'goldman',
        p: [12.04, 0, -0.36],
        ...seq(lf, [
          [0, 'wave', 'shock'],
          [tinyF, 'point', 'surprised'],
          [backF, 'slump', 'angry'],
        ]),
        sweat: true,
        gaze: [11.48, 1.68, -1.32],
      });
      P.push({
        who: 'banker',
        p: [10.92, 0, -0.36],
        ...seq(lf, [
          [0, 'present', 'smug'],
          [backF, 'wink', 'grin'],
        ]),
        gaze: 'cam',
      });
      break;
    }

    case 'shock': {
      // Workshop INTERIOR Dutch tilt: giant retroactive bill unrolls charging 29% across ALL 12 months.
      const chargeF = W('shock', 'twenty-nine');
      const fromF = W('shock', 'From');
      billK = ease(cl((lf - 2) / Math.max(24, fromF + 14)));
      P.push({
        who: 'goldman',
        p: [12.06, 0, -0.36],
        ...seq(lf, [
          [0, 'lookSide', 'shock'],
          [chargeF, 'wave', 'shock'],
          [fromF, 'tired', 'angry'],
        ]),
        sweat: true,
        gaze: 'cam',
      });
      P.push({
        who: 'banker',
        p: [10.9, 0, -0.36],
        ...seq(lf, [
          [0, 'cross', 'smug'],
          [chargeF, 'point', 'grin'],
        ]),
        gaze: [11.48, 1.55, -1.2],
      });
      break;
    }

    case 'math': {
      // Back outside bank: $100 phone just jumped to $129 (+$29 penalty).
      const jumpedF = W('math', 'jumped');
      phonePop = 1;
      cars.push(carOn([[0, 38, 14.4], [150, 10, 14.4]], lf, '#46586e', Math.PI, 'youngman'));
      P.push({
        who: 'goldman',
        p: [21.74, 0, 6.26],
        ...seq(lf, [
          [0, 'present', 'worried'],
          [jumpedF, 'point', 'angry'],
        ]),
        gaze: 'cam',
      });
      P.push({
        who: 'woman',
        p: [23.1, 0, 6.26],
        ...seq(lf, [
          [0, 'think', 'surprised'],
          [jumpedF, 'wave', 'shock'],
        ]),
        sweat: lf >= jumpedF,
        gaze: [22.4, 1.75, 4.92],
      });
      break;
    }

    case 'trap': {
      // Solo villain punchline: whip snap onto banker grinning beside rising gold coin stacks.
      const missF = W('trap', 'miss');
      const wholeF = W('trap', 'whole');
      coinK = ease(cl(lf / Math.max(24, wholeF + 10)));
      P.push({
        who: 'banker',
        p: [22.92, 0, 6.26],
        ...seq(lf, [
          [0, 'idle', 'smirk'],
          [missF, 'shrug', 'smug'],
          [wholeF, 'cheer', 'grin'],
        ]),
        gaze: 'cam',
      });
      break;
    }

    case 'loop': {
      // Golden-hour loop callback matching Frame 1 framing + YES/NO comment prompt board.
      const commentF = W('loop', 'Comment');
      const becauseF = W('loop', 'Because');
      cars.push(carOn([[0, 8, 14.4], [150, 40, 14.4]], lf, '#9d4c32', Math.PI, 'youngman'));
      P.push({
        who: 'goldman',
        p: [21.74, 0, 6.26],
        ...seq(lf, [
          [0, 'present', 'neutral'],
          [commentF, 'point', 'happy'],
          [becauseF, 'wave', 'shock'],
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
    clock: 17 + f / 30 / 120,
    nStoryCars: parkedCars.length,
    calMonth,
    billK,
    coinK,
    phonePop,
  };
}
