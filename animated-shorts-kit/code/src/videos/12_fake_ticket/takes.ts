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
  herocar: [[0.0, 0.85, 9.45], [2.05, 0.82, 0.96]],
  streetrow: [[-1.6, 1.1, 9.45], [4.6, 1.4, 2.2]],
  ticket: [[0.64, 1.07, 9.66], [0.24, 0.24, 0.22]],
  awningSlip: [[0.68, 1.38, 7.62], [0.30, 0.34, 0.22]],
  boot: [[1.28, 0.35, 10.37], [0.46, 0.42, 0.32]],
  verdict: [[0.45, 1.60, 8.95], [1.65, 1.25, 0.65]],
};

export const TAKES: Take[] = [
  // 0.00 - 6.00: Golden-hour cobblestone establishing two-subject frame -> smooth dolly onto sedan & wiper ticket
  {
    name: 'hook',
    why: 'golden-hour cobblestone street hook revealing hero youngman beside his sage-beige 1984 sedan',
    keys: [
      K(R.hook, ['youngman', 'prop:herocar'], 'WS', 22, 8, 44, {push: 1.06, settle: [0.05, 0.30]}),
      K(T('hook', 'fake'), 'prop:ticket', 'MS', 32, 16, 36, {move: 'dolly', lead: 0.22, dur: 0.78, push: 1.08}),
    ],
  },

  // 6.00 - 10.65: Hero MCU smugly beside car -> gentle pan onto orange slip
  {
    name: 'dash',
    why: 'calm hero close-up next to the beige sedan transitioning onto the orange slip',
    keys: [
      K(R.dash, 'youngman', 'MCU', 14, 4, 38, {push: 1.06, settle: [0.04, 0.24]}),
      K(T('dash', 'coffee'), 'prop:ticket', 'CU', 28, 14, 34, {move: 'pan', lead: 0.20, dur: 0.65, push: 1.07}),
    ],
  },

  // 10.65 - 14.10: Crisp macro push-in directly onto the faded orange JUNE 1983 slip!
  {
    name: 'june83',
    why: 'macro close-up directly onto the weathered orange JUNE 1983 ticket tucked under the wiper',
    keys: [
      K(R.june83, 'prop:ticket', 'CU', 62, 18, 32, {ecu: true, push: 1.12, settle: [0.04, 0.25]}),
    ],
  },

  // 14.10 - 19.90: Wide street drift showing meter maid walking past the decoy row
  {
    name: 'years',
    why: 'golden-hour wide shot showing meter maid walking right past the boxy 1984 car row',
    keys: [
      K(R.years, 'prop:streetrow', 'WS', 36, 12, 46, {occOK: true, push: 1.05, settle: [0.05, 0.28]}),
      K(T('years', 'zero'), 'shopper', 'MS', 20, 6, 40, {move: 'pan', lead: 0.22, dur: 0.72, push: 1.06}),
    ],
  },

  // 19.90 - 24.90: Lateral tracking pan following the brand-new rookie down the cobblestone block
  {
    name: 'rookie',
    why: 'smooth tracking shot following the brand-new rookie walking down the sidewalk to his bumper',
    keys: [
      K(R.rookie, 'youngwoman', 'MS', -18, 6, 40, {push: 1.06, settle: [0.04, 0.24]}),
      K(T('rookie', 'stopped'), ['youngwoman', 'prop:herocar'], 'MS', 24, 10, 42, {move: 'dolly', lead: 0.22, dur: 0.76, push: 1.08}),
    ],
  },

  // 24.90 - 30.20: Moody APOTHECARY awning shadow pool — rookie flips the orange slip over!
  {
    name: 'awning',
    why: 'low tense push-in under the awning shadow as rookie flips the orange ticket over to reveal FAKE!',
    keys: [
      K(R.awning, 'youngwoman', 'MCU', 12, 2, 36, {push: 1.07, settle: [0.04, 0.24]}),
      K(T('awning', 'flipped'), 'prop:awningSlip', 'CU', 6, 4, 34, {move: 'dolly', lead: 0.16, dur: 0.56, push: 1.12}),
    ],
  },

  // 30.20 - 34.00: Crisp 5 PM golden-hour cut — hero strolls back humming and freezes!
  {
    name: 'fivepm',
    why: 'crisp 5 PM return shot tracking the hero whistling back until he freezes at the boot',
    keys: [
      K(R.fivepm, 'youngman', 'MS', -12, 5, 42, {push: 1.05, settle: [0.04, 0.24]}),
      K(T('fivepm', 'froze'), ['youngman', 'cop'], 'WS', 14, 7, 44, {move: 'pan', lead: 0.18, dur: 0.55, push: 1.07}),
    ],
  },

  // 34.00 - 42.27: Dramatic low reveal onto chunky yellow/red $500 steel boot + final question badge
  {
    name: 'boot',
    why: 'low dramatic push onto the chunky $500 steel wheel boot then pulling back for the final viewer question',
    keys: [
      K(R.boot, 'prop:ticket', 'MS', 40, 14, 36, {push: 1.06, settle: [0.04, 0.24]}),
      K(T('boot', 'next'), 'prop:boot', 'CU', 12, 6, 34, {move: 'dolly', lead: 0.18, dur: 0.62, push: 1.12}),
      K(T('boot', 'Smart'), ['youngman', 'cop', 'prop:verdict'], 'WS', 16, 8, 46, {move: 'arc', lead: 0.20, dur: 0.68, push: 1.04}),
    ],
  },
];

export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
