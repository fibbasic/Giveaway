// Continuous camera takes for 05_streetcar_scandal (43s American streetcar conspiracy plot twist).
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';

export const PROPS: Props = {
  tramHero: [[22.0, 1.45, 9.75], [2.6, 1.1, 1.0]],
  soldSign: [[22.0, 2.32, 5.1], [1.1, 0.55, 0.2]],
  twistSign: [[22.0, 2.34, 5.1], [1.28, 0.58, 0.2]],
  dieselBus: [[22.1, 1.5, 9.55], [2.8, 1.1, 0.9]],
  guiltySign: [[22.0, 2.35, 5.1], [1.22, 0.6, 0.2]],
  fineCorp: [[20.95, 2.28, 5.15], [0.85, 0.46, 0.2]],
  fineOne: [[23.05, 2.28, 5.15], [0.74, 0.46, 0.2]],
};

export const TAKES: Take[] = [
  {
    name: 'hook',
    why: 'Red-and-cream electric streetcar gleaming on snowy American downtown rails',
    keys: [
      K(R.hook, ['mary', 'youngman'], 'FS', 0, 5, 62, {settle: [0.08, 0.36], push: 1.06}),
      K(T('hook', 'wrong'), ['mary', 'youngman'], 'MS', -4, 4, 58, {move: 'arc', lead: 0.2, dur: 0.65, push: 1.06}),
    ],
  },
  {
    name: 'golden',
    why: 'Cutaway INSIDE warm glowing electric streetcar with snow falling outside',
    keys: [
      K(R.golden, ['grandma', 'woman', 'paperboy'], 'FS', 0, 4, 62, {settle: [0.08, 0.38], push: 1.05}),
      K(T('golden', 'los'), ['grandma', 'woman', 'paperboy'], 'MS', 3, 4, 58, {move: 'dolly', lead: 0.22, dur: 0.85, push: 1.06}),
    ],
  },
  {
    name: 'plot',
    why: 'Secret buyout of 45 U.S. cities outside First National Bank',
    keys: [
      K(R.plot, ['prop:soldSign', 'banker', 'shopper2'], 'FS', 4, 5, 58, {settle: [0.08, 0.38], push: 1.05}),
      K(T('plot', 'buying'), ['prop:soldSign', 'banker', 'shopper2'], 'FS', -2, 5, 56, {move: 'pullpush', lead: 0.22, dur: 0.78, push: 1.06}),
    ],
  },
  {
    name: 'twist',
    why: 'Plot twist reveal: GM, Firestone Tire & Standard Oil behind the shell company',
    keys: [
      K(R.twist, ['prop:twistSign', 'preacher', 'banker', 'shopper2'], 'FS', 0, 5, 58, {settle: [0.08, 0.36], push: 1.05}),
      K(T('twist', 'general'), ['prop:twistSign', 'preacher', 'banker', 'shopper2'], 'FS', -3, 5, 56, {move: 'dolly', lead: 0.2, dur: 0.75, push: 1.07}),
    ],
  },
  {
    name: 'rip',
    why: 'Red streetcar gone; diesel bus puffs smoke behind angry citizens and ripped tracks',
    keys: [
      K(R.rip, ['woman', 'man', 'paperboy'], 'FS', 0, 5, 62, {settle: [0.08, 0.38], push: 1.05}),
      K(T('rip', 'diesel'), ['woman', 'man', 'paperboy'], 'FS', 0, 5, 62, {move: 'dolly', lead: 0.22, dur: 0.75, push: 1.07}),
    ],
  },
  {
    name: 'court',
    why: '1949 federal court conviction beneath GUILTY 1949 banner',
    keys: [
      K(R.court, ['prop:guiltySign', 'cop', 'banker', 'preacher'], 'FS', 2, 5, 58, {settle: [0.08, 0.36], push: 1.05}),
      K(T('court', 'convicted'), ['prop:guiltySign', 'cop', 'banker', 'preacher'], 'FS', -2, 5, 56, {move: 'arc', lead: 0.2, dur: 0.75, push: 1.06}),
    ],
  },
  {
    name: 'fine',
    why: 'Jaw-dropping $5,000 per company vs $1 executive fine punchline',
    keys: [
      K(R.fine, ['prop:fineCorp', 'prop:fineOne', 'woman', 'banker', 'man'], 'FS', 0, 5, 60, {settle: [0.08, 0.38], push: 1.04}),
      K(T('fine', 'one'), ['prop:fineCorp', 'prop:fineOne', 'woman', 'banker', 'man'], 'FS', 2, 5, 58, {move: 'dolly', lead: 0.2, dur: 0.75, push: 1.06}),
    ],
  },
  {
    name: 'outro',
    why: 'Golden-hour US comment-hook callback beside lone gleaming red streetcar',
    keys: [
      K(R.outro, ['mary', 'mechanic'], 'FS', 0, 5, 62, {settle: [0.08, 0.36], push: 1.07}),
    ],
  },
];

export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
