// Fast-paced dual-location staging for 11_pizza_math (NoCodeHack + animated-shorts-kit hybrid rules):
//   Location A (Pizzeria, x=0): chef (baker, apron) behind 0.62m waist-height counter + customer (youngman)
//   Location B (Math Lab, x=32): midnight-blue blueprint room with live animated 12"x2 vs 18" proof!
import {TOTAL, shotAt, W} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import {nchWalkCycle} from '../../engine/hybrid';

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

// Pizzeria coordinates (0 overlap with 0.62m counter z=1.65..2.55, back wall z=-1.35)
const CHEF_P: [number, number, number] = [1.05, 0, 1.05];
const CUST_P: [number, number, number] = [-0.88, 0, 3.25];
const PIES_12: [number, number, number] = [-0.62, 0.72, 2.08];
const PIE_18: [number, number, number] = [0.62, 0.72, 2.08];

// Math Lab coordinates (center aisle x=29.0..35.0 wide open!)
const CHEF_LAB: [number, number, number] = [30.0, 0, 2.55];
const CUST_LAB: [number, number, number] = [34.0, 0, 2.65];
const LAB_BOARD: [number, number, number] = [32.0, 3.1, -1.25];
const LAB_PROOF: [number, number, number] = [32.0, 0.85, 1.55];

export function stage(f: number): Stage {
  const s = shotAt(f);
  const lf = s.lf;
  const t = f / 30;
  const P: PersonP[] = [];

  // Sample exact NoCodeHack walk-rhythm oscillator so idle/talk micro-energy feels alive every frame
  const cyc = nchWalkCycle(t, 2.3, false);

  switch (s.name) {
    case 'hook': {
      // Frame-1 proof: chef gestures across BOTH 12" vs 18" pizzas; customer immediately reacts
      const wOver = W('hook', 'over');
      P.push({
        who: 'baker',
        p: CHEF_P,
        ...seq(lf, [
          [0, 'point', 'smirk'],
          [wOver, 'present', 'grin'],
        ]),
        gaze: 'cam',
        talk: true,
      });
      P.push({
        who: 'youngman',
        p: CUST_P,
        ...seq(lf, [
          [0, 'lookSide', 'surprised'],
          [wOver, 'think', 'worried'],
        ]),
        gaze: lf < wOver ? PIES_12 : PIE_18,
      });
      break;
    }

    case 'same': {
      // "Same price, so two sounds way bigger."
      const wTwo = W('same', 'two');
      P.push({
        who: 'baker',
        p: CHEF_P,
        ...seq(lf, [
          [0, 'shrug', 'smirk'],
          [wTwo, 'cross', 'smug'],
        ]),
        gaze: CUST_P,
      });
      P.push({
        who: 'youngman',
        p: [CUST_P[0] + cyc.swing * 0.03, 0, CUST_P[2]],
        ...seq(lf, [
          [0, 'bounce', 'happy'],
          [wTwo, 'point', 'grin'],
        ]),
        gaze: PIES_12,
        talk: true,
      });
      break;
    }

    case 'smirk': {
      // RULE #1 HERO BEAT: Hard unobstructed victory smirk close-up on the chef!
      const wSmirks = W('smirk', 'smirks');
      P.push({
        who: 'baker',
        p: CHEF_P,
        ...seq(lf, [
          [0, 'cross', 'smirk'],
          [Math.max(2, wSmirks - 4), 'proud', 'grin'],
          [wSmirks, 'flex', 'smug'],
        ]),
        gaze: 'cam',
      });
      P.push({
        who: 'youngman',
        p: CUST_P,
        act: 'lookSide',
        expr: 'worried',
        gaze: CHEF_P,
      });
      break;
    }

    case 'area': {
      // Math Lab cut: "Because pizza grows by area, not width."
      const wNot = W('area', 'not');
      P.push({
        who: 'baker',
        p: CHEF_LAB,
        ...seq(lf, [
          [0, 'point', 'grin'],
          [wNot, 'present', 'smug'],
        ]),
        pointUp: true,
        gaze: LAB_BOARD,
        talk: true,
      });
      P.push({
        who: 'youngman',
        p: CUST_LAB,
        ...seq(lf, [
          [0, 'lookSide', 'surprised'],
          [wNot, 'eureka', 'shock'],
        ]),
        gaze: LAB_BOARD,
      });
      break;
    }

    case 'two12': {
      // "Two twelves give you two hundred twenty-six square inches."
      const w226 = W('two12', 'twenty-six');
      P.push({
        who: 'baker',
        p: CHEF_LAB,
        ...seq(lf, [
          [0, 'present', 'happy'],
          [w226, 'point', 'smirk'],
        ]),
        gaze: LAB_PROOF,
        talk: true,
      });
      P.push({
        who: 'youngman',
        p: CUST_LAB,
        ...seq(lf, [
          [0, 'think', 'happy'],
          [w226, 'bounce', 'surprised'],
        ]),
        gaze: LAB_PROOF,
      });
      break;
    }

    case 'one18': {
      // "One eighteen gives you two hundred fifty-four!"
      const w254 = W('one18', 'fifty-four');
      P.push({
        who: 'baker',
        p: CHEF_LAB,
        ...seq(lf, [
          [0, 'point', 'grin'],
          [w254, 'cheer', 'proud'],
        ]),
        gaze: LAB_PROOF,
        talk: true,
      });
      P.push({
        who: 'youngman',
        p: CUST_LAB,
        ...seq(lf, [
          [0, 'lookSide', 'shock'],
          [w254, 'eureka', 'shock'],
        ]),
        gaze: LAB_PROOF,
      });
      break;
    }

    case 'diff': {
      // "That's twenty-eight extra square inches —" (glowing +28 SQ IN ring exposed!)
      P.push({
        who: 'baker',
        p: CHEF_LAB,
        ...seq(lf, [
          [0, 'flex', 'proud'],
          [W('diff', 'extra'), 'present', 'grin'],
        ]),
        gaze: LAB_PROOF,
        talk: true,
      });
      P.push({
        who: 'youngman',
        p: CUST_LAB,
        act: 'bounce',
        expr: 'shock',
        gaze: LAB_PROOF,
      });
      break;
    }

    case 'slices': {
      // "basically two free slices in one box." (two glowing slices pop & spin!)
      P.push({
        who: 'baker',
        p: CHEF_LAB,
        ...seq(lf, [
          [0, 'cheer', 'grin'],
          [W('slices', 'box'), 'wink', 'smug'],
        ]),
        gaze: 'cam',
        talk: true,
      });
      P.push({
        who: 'youngman',
        p: CUST_LAB,
        ...seq(lf, [
          [0, 'cheer', 'grin'],
          [W('slices', 'free'), 'flex', 'proud'],
        ]),
        gaze: LAB_PROOF,
      });
      break;
    }

    case 'ask': {
      // Ultra-tight cliff-killer loop ending: "Still grabbing two? Yes or no? Because..."
      const wYes = W('ask', 'Yes');
      const wBecause = W('ask', 'Because');
      P.push({
        who: 'baker',
        p: CHEF_P,
        ...seq(lf, [
          [0, 'wink', 'smug'],
          [wYes, 'point', 'grin'],
          [wBecause, 'proud', 'smirk'],
        ]),
        gaze: 'cam',
      });
      P.push({
        who: 'youngman',
        p: CUST_P,
        ...seq(lf, [
          [0, 'shrug', 'happy'],
          [wYes, 'wave', 'grin'],
          [wBecause, 'lookSide', 'surprised'],
        ]),
        gaze: lf < wBecause ? 'cam' : PIE_18,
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
    clock: 19.0,
    nStoryCars: 0,
  };
}
