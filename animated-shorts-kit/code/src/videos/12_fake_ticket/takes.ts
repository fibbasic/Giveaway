// Smooth, crisp camera choreography for 12_fake_ticket matching the reference video's cinematic drift:
//   - Establishing pull-back down the golden-hour cobblestone street & boxy 1984 sedan row
//   - Extreme crisp macro push onto the faded orange JUNE 1983 ticket under the wiper
//   - Lateral pan tracking the brand-new rookie meter maid to the bumper
//   - Low moody push-in under the APOTHECARY awning shadow pool revealing FAKE!
//   - Clean 5 PM cut and dramatic low reveal onto the chunky yellow/red $500 steel wheel boot!
//   - ZERO whip blur, ZERO harsh camera shake kicks -> razor-sharp visuals!
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';

export const PROPS: Props = {
  herocar: [[0.45, 0.85, 9.15], [1.10, 0.58, 0.45]],
  rookiecar: [[0.90, 0.90, 9.05], [0.60, 0.45, 0.45]],
  ticket: [[0.63, 1.07, 9.22], [0.24, 0.22, 0.20]],
  awningSlip: [[0.40, 1.16, 6.20], [0.24, 0.28, 0.16]],
  boot: [[1.28, 0.35, 8.53], [0.38, 0.34, 0.26]],
  verdict: [[0.60, 1.88, 7.22], [0.75, 0.24, 0.10]],
};

export const TAKES: Take[] = [
  // 0.00 - 6.00: Golden-hour sidewalk-diagonal WS down the cobblestone street & 1984 car row -> dolly onto wiper ticket
  {
    name: 'hook',
    why: 'golden-hour cobblestone street WS hook revealing hero youngman beside his sage-beige 1984 sedan',
    keys: [
      K(R.hook, ['youngman', 'prop:herocar'], 'WS', 108, 7, 50, {push: 1.06, settle: [0.05, 0.30]}),
      K(T('hook', 'fake'), 'prop:ticket', 'MS', 148, 16, 36, {move: 'dolly', lead: 0.22, dur: 0.78, push: 1.08}),
    ],
  },

  // 6.00 - 10.65: Hero MCU smugly on sidewalk beside car -> gentle pan onto orange slip
  {
    name: 'dash',
    why: 'calm hero MCU on the flagstone sidewalk transitioning smoothly onto the orange slip',
    keys: [
      K(R.dash, 'youngman', 'MCU', 104, 4, 38, {push: 1.06, settle: [0.04, 0.24]}),
      K(T('dash', 'coffee'), 'prop:ticket', 'CU', 146, 16, 36, {move: 'pan', lead: 0.20, dur: 0.65, push: 1.07}),
    ],
  },

  // 10.65 - 14.10: Crisp macro push-in directly onto the faded orange JUNE 1983 slip!
  {
    name: 'june83',
    why: 'macro close-up directly onto the weathered orange JUNE 1983 ticket tucked under the sidewalk-side wiper',
    keys: [
      K(R.june83, 'prop:ticket', 'CU', 152, 18, 34, {ecu: true, push: 1.12, settle: [0.04, 0.25]}),
    ],
  },

  // 14.10 - 19.90: Wide sidewalk golden-hour drift showing meter maid walking past the decoy car row
  {
    name: 'years',
    why: 'golden-hour wide shot along the sidewalk showing meter maid walking right past the boxy 1984 car row',
    keys: [
      K(R.years, 'shopper', 'WS', 106, 8, 48, {occOK: true, push: 1.05, settle: [0.05, 0.28]}),
      K(T('years', 'zero'), 'shopper', 'MS', 102, 5, 40, {move: 'pan', lead: 0.22, dur: 0.72, push: 1.06}),
    ],
  },

  // 19.90 - 24.90: Lateral tracking pan following the brand-new rookie down the sidewalk -> dolly to bumper & car
  {
    name: 'rookie',
    why: 'smooth tracking shot following the brand-new rookie walking down the sidewalk to his bumper',
    keys: [
      K(R.rookie, 'youngwoman', 'MS', 98, 5, 40, {push: 1.06, settle: [0.04, 0.24]}),
      K(T('rookie', 'stopped'), ['youngwoman', 'prop:rookiecar'], 'MS', 106, 8, 46, {move: 'dolly', lead: 0.22, dur: 0.76, push: 1.08}),
    ],
  },

  // 24.90 - 30.20: Moody APOTHECARY awning shadow pool (camera on open sidewalk z=7.63..7.68!)
  {
    name: 'awning',
    why: 'low tense push-in under the APOTHECARY awning shadow as rookie flips the orange ticket over to reveal FAKE!',
    keys: [
      K(R.awning, 'youngwoman', 'MCU', 12, 2, 42, {push: 1.07, settle: [0.04, 0.24]}),
      K(T('awning', 'flipped'), 'prop:awningSlip', 'CU', 6, 3, 38, {move: 'dolly', lead: 0.16, dur: 0.56, push: 1.12}),
    ],
  },

  // 30.20 - 34.00: Crisp 5 PM golden-hour cut — hero strolls back down sidewalk humming and freezes!
  {
    name: 'fivepm',
    why: 'crisp 5 PM return shot tracking the hero whistling back until he freezes at the boot',
    keys: [
      K(R.fivepm, 'youngman', 'MS', 100, 5, 42, {push: 1.05, settle: [0.04, 0.24]}),
      K(T('fivepm', 'froze'), ['youngman', 'cop'], 'WS', 104, 6, 52, {move: 'pan', lead: 0.18, dur: 0.55, push: 1.07}),
    ],
  },

  // 34.00 - 42.27: Dramatic low reveal onto chunky yellow/red $500 steel boot + final WS verdict arc!
  {
    name: 'boot',
    why: 'low dramatic push onto the chunky $500 steel wheel boot then pulling back for the final viewer question',
    keys: [
      K(R.boot, 'prop:ticket', 'MS', 148, 16, 36, {push: 1.06, settle: [0.04, 0.24]}),
      K(T('boot', 'next'), 'prop:boot', 'CU', 152, 8, 34, {move: 'dolly', lead: 0.18, dur: 0.62, push: 1.12}),
      K(T('boot', 'Smart'), ['youngman', 'cop', 'prop:verdict'], 'WS', 106, 7, 52, {move: 'arc', lead: 0.20, dur: 0.68, push: 1.04}),
    ],
  },
];

export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
