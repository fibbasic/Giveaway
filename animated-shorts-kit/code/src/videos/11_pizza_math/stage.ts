// Natural, grounded human staging for 11_pizza_math — reusing the kit's 1930s downtown street world!
//   - Chef (baker, apron) stands naturally behind-left of the 0.68m sidewalk pizza counter
//   - Customer (youngman) stands naturally front-right, walks smoothly when inspecting the pizza proof
//   - ZERO sideways sliding oscillators, ZERO manic jumping gestures — calm believable human acting!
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

// Proven clear sightline anchors matching 09_decoy_coffee + set.tsx + solids.ts:
//   Counter solid: x -1.80..+1.80, y 0..0.68, z 6.30..7.20
//   Menu board:    x -1.95..+1.95, y 2.00..3.30, z 5.52..5.78
const CHEF_P: [number, number, number] = [-1.25, 0, 5.82];      // clear behind counter (0.48m gap)
const CUST_P: [number, number, number] = [1.35, 0, 7.72];       // clear in front-right (0.52m gap)
const CUST_CLOSE: [number, number, number] = [0.62, 0, 7.76];   // natural step closer to inspect the 18" overlap

const PIES_12: [number, number, number] = [-0.66, 0.78, 6.75];
const PIE_18: [number, number, number] = [0.68, 0.78, 6.75];
const PROOF_CENTER: [number, number, number] = [0.0, 0.84, 6.75];
const MENU_BOARD: [number, number, number] = [0.0, 2.65, 5.65];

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

  // Parked cars cleanly outside the hero frame (x = +-11.25) so street feels alive & authentic
  K.push(
    {p: [-11.25, 0, 9.45], ry: Math.PI, col: '#2f5a73'},
    {p: [11.25, 0, 9.45], ry: Math.PI, col: '#b24b3a'},
  );
  // Subtle slow passing car on far lane (never blocks camera)
  K.push({p: [-22 + ((t * 3.8) % 48), 0, 14.4], ry: 0, col: '#d4a63a', spin: t * 8});

  // Calm distant sidewalk pedestrians well outside hero x=-5..+5
  P.push(
    {who: 'shopper2', p: [-16 + t * 0.45, 0, 5.2], act: 'walk', expr: 'neutral', bg: true, pace: 0.72},
    {who: 'youngwoman', p: [15 - t * 0.38, 0, 5.3], act: 'walk', expr: 'happy', dir: -1, bg: true, pace: 0.68},
  );

  switch (s.name) {
    case 'hook': {
      // "Never buy two twelve-inch pizzas over one eighteen-inch."
      const wOver = W('hook', 'over');
      P.push({
        who: 'baker',
        p: CHEF_P,
        ...seq(lf, [
          [0, 'point', 'smirk'],
          [wOver, 'present', 'happy'],
        ]),
        gaze: lf < wOver ? 'cam' : PIE_18,
        talk: true,
      });
      P.push({
        who: 'youngman',
        p: CUST_P,
        ...seq(lf, [
          [0, 'lookSide', 'surprised'],
          [wOver, 'think', 'neutral'],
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
          [0, 'idle', 'smirk'],
          [wTwo, 'shrug', 'smug'],
        ]),
        gaze: CUST_P,
      });
      P.push({
        who: 'youngman',
        p: CUST_P,
        ...seq(lf, [
          [0, 'idle', 'happy'],
          [wTwo, 'point', 'happy'],
        ]),
        gaze: PIES_12,
        talk: true,
      });
      break;
    }

    case 'smirk': {
      // "Until the chef smirks." — calm, confident golden-hour close-up!
      const wSmirks = W('smirk', 'smirks');
      P.push({
        who: 'baker',
        p: CHEF_P,
        ...seq(lf, [
          [0, 'cross', 'smirk'],
          [wSmirks, 'wink', 'smug'],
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
      // "Because pizza grows by area, not width."
      const wNot = W('area', 'not');
      P.push({
        who: 'baker',
        p: CHEF_P,
        ...seq(lf, [
          [0, 'point', 'happy'],
          [wNot, 'present', 'smirk'],
        ]),
        pointUp: lf < wNot,
        gaze: lf < wNot ? MENU_BOARD : 'cam',
        talk: true,
      });
      P.push({
        who: 'youngman',
        p: CUST_P,
        ...seq(lf, [
          [0, 'lookSide', 'neutral'],
          [wNot, 'think', 'surprised'],
        ]),
        gaze: MENU_BOARD,
      });
      break;
    }

    case 'two12': {
      // "Two twelves give you two hundred twenty-six square inches."
      const w226 = W('two12', 'twenty-six');
      P.push({
        who: 'baker',
        p: CHEF_P,
        ...seq(lf, [
          [0, 'present', 'happy'],
          [w226, 'point', 'neutral'],
        ]),
        gaze: PIES_12,
        talk: true,
      });
      P.push({
        who: 'youngman',
        p: CUST_P,
        ...seq(lf, [
          [0, 'think', 'neutral'],
          [w226, 'lookSide', 'happy'],
        ]),
        gaze: PIES_12,
      });
      break;
    }

    case 'one18': {
      // "One eighteen gives you two hundred fifty-four!"
      const w254 = W('one18', 'fifty-four');
      P.push({
        who: 'baker',
        p: CHEF_P,
        ...seq(lf, [
          [0, 'point', 'happy'],
          [w254, 'present', 'proud'],
        ]),
        gaze: PIE_18,
        talk: true,
      });
      P.push({
        who: 'youngman',
        p: CUST_P,
        ...seq(lf, [
          [0, 'lookSide', 'surprised'],
          [w254, 'shrug', 'surprised'],
        ]),
        gaze: PIE_18,
      });
      break;
    }

    case 'diff': {
      // "That's twenty-eight extra square inches —" (customer naturally walks 0.7m closer to see the overlap!)
      const wk = sm(lf / 28);
      const cx = lerp(CUST_P[0], CUST_CLOSE[0], wk);
      const cz = lerp(CUST_P[2], CUST_CLOSE[2], wk);
      P.push({
        who: 'baker',
        p: CHEF_P,
        ...seq(lf, [
          [0, 'present', 'proud'],
          [W('diff', 'extra'), 'point', 'smirk'],
        ]),
        gaze: PROOF_CENTER,
        talk: true,
      });
      P.push({
        who: 'youngman',
        p: [cx, 0, cz],
        ...seq(lf, [
          [0, 'walk', 'surprised'],
          [28, 'think', 'surprised'],
        ]),
        dir: -1,
        gaze: PROOF_CENTER,
      });
      break;
    }

    case 'slices': {
      // "basically two free slices in one box."
      const wBox = W('slices', 'box');
      P.push({
        who: 'baker',
        p: CHEF_P,
        ...seq(lf, [
          [0, 'present', 'happy'],
          [wBox, 'wink', 'smug'],
        ]),
        gaze: 'cam',
        talk: true,
      });
      P.push({
        who: 'youngman',
        p: CUST_CLOSE,
        ...seq(lf, [
          [0, 'idle', 'happy'],
          [W('slices', 'free'), 'proud', 'happy'],
        ]),
        gaze: PROOF_CENTER,
      });
      break;
    }

    case 'ask': {
      // "Still grabbing two? Yes or no? Because..." (smooth walk back to Frame-1 spot!)
      const wYes = W('ask', 'Yes');
      const wBecause = W('ask', 'Because');
      const wk = sm(lf / 24);
      const cx = lerp(CUST_CLOSE[0], CUST_P[0], wk);
      const cz = lerp(CUST_CLOSE[2], CUST_P[2], wk);
      P.push({
        who: 'baker',
        p: CHEF_P,
        ...seq(lf, [
          [0, 'idle', 'smirk'],
          [wYes, 'point', 'happy'],
          [wBecause, 'present', 'smirk'],
        ]),
        gaze: 'cam',
      });
      P.push({
        who: 'youngman',
        p: [cx, 0, cz],
        ...seq(lf, [
          [0, 'walk', 'happy'],
          [24, 'shrug', 'happy'],
          [wYes, 'wave', 'happy'],
          [wBecause, 'lookSide', 'surprised'],
        ]),
        dir: 1,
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
    cars: K,
    meters: [],
    things: {},
    clock: 11.4,
    nStoryCars: K.length,
  };
}
