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
  herocar: [[0.45, 0.85, 9.65], [0.95, 0.55, 0.55]],
  rookiecar: [[0.75, 0.88, 9.65], [0.95, 0.55, 0.60]],
  ticket: [[0.63, 1.07, 9.68], [0.24, 0.22, 0.18]],
  awningSlip: [[0.38, 1.15, 6.22], [0.24, 0.28, 0.16]],
  boot: [[1.28, 0.35, 10.37], [0.40, 0.36, 0.26]],
  verdict: [[0.82, 1.92, 10.68], [0.78, 0.24, 0.10]],
};

export const TAKES: Take[] = [
  // 0.00 - 6.00: Clear street-side establishing two-shot (youngman + beige 1984 sedan) -> smooth dolly onto wiper ticket
  {
    name: 'hook',
    why: 'unobstructed golden-hour cobblestone street hook with hero standing street-side beside his beige 1984 sedan',
    keys: [
      K(R.hook, ['youngman', 'prop:herocar'], 'FS', 20, 8, 52, {push: 1.05, settle: [0.04, 0.28]}),
      K(T('hook', 'fake'), 'prop:ticket', 'MS', 34, 10, 36, {move: 'dolly', lead: 0.22, dur: 0.78, push: 1.07}),
    ],
  },

  // 6.00 - 10.65: Unobstructed hero MCU right beside car -> gentle pan onto faded orange slip
  {
    name: 'dash',
    why: 'clear hero close-up standing street-side next to the beige sedan transitioning onto the orange slip',
    keys: [
      K(R.dash, 'youngman', 'MCU', 14, 4, 40, {push: 1.06, settle: [0.04, 0.24]}),
      K(T('dash', 'coffee'), 'prop:ticket', 'CU', 32, 10, 36, {move: 'pan', lead: 0.20, dur: 0.65, push: 1.07}),
    ],
  },

  // 10.65 - 14.10: Crisp macro push-in directly onto the faded orange JUNE 1983 slip!
  {
    name: 'june83',
    why: 'unobstructed macro close-up onto the weathered orange JUNE 1983 ticket tucked under the wiper',
    keys: [
      K(R.june83, 'prop:ticket', 'CU', 38, 12, 34, {ecu: true, push: 1.10, settle: [0.04, 0.24]}),
    ],
  },

  // 14.10 - 19.90: Clear street-side tracking shot following meter maid past the beige sedan -> hero waving
  {
    name: 'years',
    why: 'unobstructed cobblestone lane tracking shot following meter maid walking right past the decoy sedan',
    keys: [
      K(R.years, 'shopper', 'MS', 18, 5, 42, {push: 1.05, settle: [0.04, 0.24]}),
      K(T('years', 'zero'), 'youngman', 'MCU', 14, 4, 40, {move: 'pan', lead: 0.20, dur: 0.68, push: 1.06}),
    ],
  },

  // 19.90 - 24.90: Lateral tracking pan following the brand-new rookie down the open street side to his bumper
  {
    name: 'rookie',
    why: 'clear tracking shot following the brand-new rookie straight to the hero sedan bumper',
    keys: [
      K(R.rookie, 'youngwoman', 'MS', -16, 5, 42, {push: 1.06, settle: [0.04, 0.24]}),
      K(T('rookie', 'stopped'), ['youngwoman', 'prop:rookiecar'], 'FS', 20, 8, 48, {move: 'dolly', lead: 0.22, dur: 0.76, push: 1.06}),
    ],
  },

  // 24.90 - 30.20: Clear sidewalk camera (z=7.65..7.70, ZERO cars between lens and rookie!) under APOTHECARY awning
  {
    name: 'awning',
    why: 'unobstructed sidewalk camera under the APOTHECARY awning shadow revealing the flipped FAKE! slip',
    keys: [
      K(R.awning, 'youngwoman', 'MCU', 10, 2, 42, {push: 1.06, settle: [0.04, 0.24]}),
      K(T('awning', 'flipped'), 'prop:awningSlip', 'CU', 6, 3, 38, {move: 'dolly', lead: 0.16, dur: 0.56, push: 1.10}),
    ],
  },

  // 30.20 - 34.00: Crisp 5 PM golden-hour cut — hero strolls back clear in street lane and freezes facing cop!
  {
    name: 'fivepm',
    why: 'unobstructed 5 PM return shot tracking the hero whistling back until he freezes at the boot',
    keys: [
      K(R.fivepm, 'youngman', 'MS', -10, 5, 42, {push: 1.05, settle: [0.04, 0.24]}),
      K(T('fivepm', 'froze'), ['youngman', 'cop'], 'FS', 8, 6, 54, {move: 'pan', lead: 0.18, dur: 0.55, push: 1.06}),
    ],
  },

  // 34.00 - 42.27: Dramatic low reveal onto chunky yellow/red $500 steel boot + clear final question badge
  {
    name: 'boot',
    why: 'unobstructed low push onto the chunky $500 steel wheel boot then clear pull-back for the final verdict badge',
    keys: [
      K(R.boot, 'prop:ticket', 'MS', 34, 10, 36, {push: 1.06, settle: [0.04, 0.24]}),
      K(T('boot', 'next'), 'prop:boot', 'CU', 12, 6, 34, {move: 'dolly', lead: 0.18, dur: 0.62, push: 1.10}),
      K(T('boot', 'Smart'), ['youngman', 'cop', 'prop:verdict'], 'FS', 8, 6, 54, {move: 'arc', lead: 0.20, dur: 0.68, push: 1.04}),
    ],
  },
];

export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
