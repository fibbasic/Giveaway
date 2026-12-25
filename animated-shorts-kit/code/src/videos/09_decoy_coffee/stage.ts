// Staging for 09_decoy_coffee — barista (baker) behind espresso bar, customer (youngman) on sidewalk front-right,
// passersby on street edges, and parked cars outside the clear x=-8..+8 hero zone.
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

// World anchors matching set.tsx + solids.ts:
//   Counter solid: x -1.75..+1.75, y 0..1.0, z 6.32..7.18
//   Menu board:    x -1.95..+1.95, y 1.95..3.15, z 5.52..5.78
//   Hero cups:     Small (-0.95, 1.0, 6.72), Medium (0, 1.0, 6.72), Large (+0.95, 1.0, 6.72)
const BARISTA_P: [number, number, number] = [-1.25, 0, 5.82];   // clear behind counter (0.50m gap)
const CUST_P: [number, number, number] = [1.45, 0, 7.72];       // clear in front-right (0.54m gap)
const CUST_LOOK_SMALL: [number, number, number] = [-0.65, 0, 7.82];
const CUST_CENTER: [number, number, number] = [0.65, 0, 7.88];

const CUP_SMALL: [number, number, number] = [-0.95, 1.22, 6.72];
const CUP_MED: [number, number, number] = [0, 1.26, 6.72];
const CUP_LARGE: [number, number, number] = [0.95, 1.32, 6.72];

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
  const Mt: MeterP[] = [];
  const extra: string[] = [];

  // Parked cars cleanly outside the hero frame (x = -11.25, +11.25) so camera/sightlines are 100% open
  K.push(
    {p: [-11.25, 0, 9.45], ry: Math.PI, col: '#2f5a73'},
    {p: [11.25, 0, 9.45], ry: Math.PI, col: '#b24b3a'},
  );

  // Subtle passing background car on far lane (z = 13.8, moving slowly past — never blocks camera on +Z=10..12)
  const carX = -22 + ((t * 4.2) % 48);
  K.push({p: [carX, 0, 14.4], ry: 0, col: '#d4a63a', spin: t * 9});

  // Far background passersby kept well outside hero x=-5..+5
  const bx1 = -16 + t * 0.42;
  const bx2 = 15 - t * 0.35;
  P.push(
    {who: 'shopper2', p: [bx1, 0, 5.2], act: 'walk', expr: 'neutral', bg: true, pace: 0.75},
    {who: 'youngwoman', p: [bx2, 0, 5.3], act: 'walk', expr: 'happy', dir: -1, bg: true, pace: 0.7},
  );

  // Hero story action by shot
  switch (s.name) {
    case 'hook': {
      // Frame-1 visual hook: barista presents the decoy cup with a sly wink; customer confusedly leans toward Medium
      P.push({
        who: 'baker',
        p: BARISTA_P,
        ...seq(lf, [
          [0, 'point', 'smirk'],
          [W('hook', 'medium') - 4, 'shrug', 'wink'],
        ]),
        gaze: 'cam',
        talk: lf < 72,
      });
      P.push({
        who: 'youngman',
        p: CUST_P,
        ...seq(lf, [
          [0, 'lookSide', 'surprised'],
          [W('hook', 'buy') - 2, 'think', 'worried'],
        ]),
        gaze: CUP_MED,
      });
      break;
    }

    case 'menu': {
      // "Look at this menu. Small is two dollars."
      const wSmall = W('menu', 'Small');
      P.push({
        who: 'baker',
        p: BARISTA_P,
        ...seq(lf, [
          [0, 'point', 'happy'],
          [wSmall, 'present', 'grin'],
        ]),
        pointUp: lf < wSmall,
        gaze: lf < wSmall ? [0, 2.55, 5.65] : CUP_SMALL,
        talk: true,
      });
      P.push({
        who: 'youngman',
        p: CUST_P,
        ...seq(lf, [
          [0, 'lookSide', 'neutral'],
          [wSmall, 'think', 'happy'],
        ]),
        gaze: lf < wSmall ? [0, 2.55, 5.65] : CUP_SMALL,
      });
      break;
    }

    case 'prices': {
      // "Medium is four fifty. Large is five dollars."
      const wLarge = W('prices', 'Large');
      P.push({
        who: 'baker',
        p: BARISTA_P,
        ...seq(lf, [
          [0, 'present', 'smirk'],
          [wLarge, 'point', 'grin'],
        ]),
        gaze: lf < wLarge ? CUP_MED : CUP_LARGE,
        talk: true,
      });
      P.push({
        who: 'youngman',
        p: CUST_P,
        ...seq(lf, [
          [0, 'think', 'worried'],
          [wLarge, 'bounce', 'surprised'],
        ]),
        gaze: lf < wLarge ? CUP_MED : CUP_LARGE,
      });
      break;
    }

    case 'wait': {
      // "Wait, fifty cents more for the giant cup?"
      P.push({
        who: 'baker',
        p: BARISTA_P,
        act: 'idle',
        expr: 'smug',
        gaze: CUST_P,
      });
      P.push({
        who: 'youngman',
        p: CUST_P,
        ...seq(lf, [
          [0, 'eureka', 'shock'],
          [W('wait', 'giant'), 'point', 'grin'],
        ]),
        gaze: CUP_LARGE,
        talk: true,
      });
      break;
    }

    case 'genius': {
      // "You feel like a genius grabbing the large."
      P.push({
        who: 'baker',
        p: BARISTA_P,
        ...seq(lf, [
          [0, 'cross', 'smirk'],
          [W('genius', 'large'), 'wink', 'smug'],
        ]),
        gaze: CUST_P,
      });
      P.push({
        who: 'youngman',
        p: [lerp(CUST_P[0], 1.15, sm(lf / 24)), 0, lerp(CUST_P[2], 7.62, sm(lf / 24))],
        ...seq(lf, [
          [0, 'proud', 'proud'],
          [W('genius', 'grabbing'), 'cheer', 'grin'],
        ]),
        gaze: 'cam',
      });
      break;
    }

    case 'smile': {
      // Golden-hour turn: "Until the barista smiles."
      P.push({
        who: 'baker',
        p: BARISTA_P,
        ...seq(lf, [
          [0, 'cross', 'smirk'],
          [W('smile', 'smiles') - 4, 'wink', 'smug'],
        ]),
        gaze: 'cam',
      });
      P.push({
        who: 'youngman',
        p: [1.15, 0, 7.62],
        ...seq(lf, [
          [0, 'proud', 'happy'],
          [W('smile', 'smiles') - 2, 'lookSide', 'worried'],
        ]),
        gaze: BARISTA_P,
      });
      break;
    }

    case 'turn': {
      // Blue-night drop begins: "You see, that four fifty medium was never there to sell."
      P.push({
        who: 'baker',
        p: BARISTA_P,
        ...seq(lf, [
          [0, 'present', 'smug'],
          [W('turn', 'never'), 'point', 'smirk'],
        ]),
        gaze: CUP_MED,
        talk: true,
      });
      P.push({
        who: 'youngman',
        p: [1.22, 0, 7.66],
        ...seq(lf, [
          [0, 'think', 'worried'],
          [W('turn', 'never'), 'shrug', 'surprised'],
        ]),
        gaze: CUP_MED,
      });
      break;
    }

    case 'decoy': {
      // Peak blue-night spotlight on Medium cup: "It is a decoy."
      P.push({
        who: 'baker',
        p: BARISTA_P,
        ...seq(lf, [
          [0, 'point', 'smug'],
          [W('decoy', 'decoy'), 'proud', 'grin'],
        ]),
        gaze: 'cam',
        talk: true,
      });
      P.push({
        who: 'youngman',
        p: [1.28, 0, 7.68],
        act: 'slump',
        expr: 'shock',
        gaze: CUP_MED,
      });
      break;
    }

    case 'compare': {
      // Medium cup vanishes! Customer compares $2 Small to $5 Large, walks over to Small!
      const wPick = W('compare', 'pick');
      const walkK = sm((lf - wPick + 26) / 30);
      const cx = lerp(1.28, CUST_LOOK_SMALL[0], walkK);
      const cz = lerp(7.68, CUST_LOOK_SMALL[2], walkK);
      P.push({
        who: 'baker',
        p: BARISTA_P,
        ...seq(lf, [
          [0, 'shrug', 'neutral'],
          [W('compare', 'large'), 'point', 'smirk'],
        ]),
        gaze: lf < wPick ? CUP_LARGE : CUP_SMALL,
      });
      P.push({
        who: 'youngman',
        p: [cx, 0, cz],
        ...seq(lf, [
          [0, 'lookSide', 'worried'],
          [W('compare', 'small'), 'think', 'happy'],
          [wPick - 18, 'walk', 'happy'],
          [wPick + 2, 'point', 'grin'],
        ]),
        dir: cx > CUST_LOOK_SMALL[0] + 0.05 ? -1 : 1,
        gaze: lf < wPick ? CUP_LARGE : CUP_SMALL,
      });
      break;
    }

    case 'bargain': {
      // Golden hour returns! Medium slams back onto the counter -> $5 Large feels like a bargain!
      const wFive = W('bargain', 'five');
      const walkK = sm((lf - 18) / 28);
      const cx = lerp(CUST_LOOK_SMALL[0], CUST_CENTER[0], walkK);
      const cz = lerp(CUST_LOOK_SMALL[2], CUST_CENTER[2], walkK);
      P.push({
        who: 'baker',
        p: BARISTA_P,
        ...seq(lf, [
          [0, 'present', 'happy'],
          [wFive, 'cheer', 'grin'],
        ]),
        gaze: CUP_MED,
        talk: true,
      });
      P.push({
        who: 'youngman',
        p: [cx, 0, cz],
        ...seq(lf, [
          [0, 'eureka', 'surprised'],
          [18, 'walk', 'happy'],
          [wFive, 'flex', 'proud'],
          [W('bargain', 'bargain'), 'cheer', 'grin'],
        ]),
        gaze: lf < wFive ? CUP_MED : CUP_LARGE,
      });
      break;
    }

    case 'ask': {
      // Daylight loop ending: "Be honest, would you grab the large too? Yes or no. Because..."
      const wYes = W('ask', 'Yes');
      const wBecause = W('ask', 'Because');
      P.push({
        who: 'baker',
        p: BARISTA_P,
        ...seq(lf, [
          [0, 'wink', 'smug'],
          [wYes, 'point', 'happy'],
          [wBecause, 'point', 'smirk'],
        ]),
        gaze: 'cam',
        talk: lf >= wYes,
      });
      P.push({
        who: 'youngman',
        p: CUST_CENTER,
        ...seq(lf, [
          [0, 'shrug', 'happy'],
          [wYes, 'wave', 'grin'],
          [wBecause, 'lookSide', 'surprised'],
        ]),
        gaze: lf < wBecause ? 'cam' : CUP_MED,
        talk: lf < wYes,
      });
      break;
    }
  }

  autoGaze(P, Mt);
  return {
    people: P,
    carts: [],
    extra,
    cars: K,
    meters: Mt,
    things: {},
    clock: 9.25 + f / 30 / 120,
    nStoryCars: K.length,
  };
}
