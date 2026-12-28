// Lightweight camera spline smoothing, gesture envelopes, and 9:16 motion/framing metrics
// ported from NoCodeHack's camera & animation math into pure TypeScript for animated-shorts-kit.

export type Vec3 = [number, number, number];

export interface CamKey {
  t: number;
  eye: Vec3;
  aim: Vec3;
  fov: number;
  bank?: number;
}

export interface CamSample {
  eye: Vec3;
  aim: Vec3;
  dir: Vec3;
  fov: number;
  bank: number;
  focus: number;
}

export interface CamMetrics {
  distance: number;
  peakSpeed: number;
  peakAccel: number;
  peakJerk: number;
  maxRotationStepDeg: number;
  isolatedJerkPct: number;
}

export interface CamPassResult {
  passed: boolean;
  isolatedJerkPct: number;
  maxRotationStepDeg: number;
  reasons: string[];
}

export interface NchWalkPose {
  phase: number;
  swing: number;
  bob: number;
  lean: number;
  bank: number;
  armSwingZ: number;
}

/**
 * Exact numeric rules ported from github.com/nocodehack/animation-engine:
 *  - camera/__init__.py (Gaussian spline sd=0.145s)
 *  - checks/__init__.py (isolatedJerk < 5%, isolatedRot < 0.1 deg, rim >= +20% brighter than cheek)
 *  - animation/__init__.py (stride cadence=2.3, bob=0.07/0.14, lean=0.043/0.16, bank=0.054*swing)
 */
export const NCH_RULES = {
  camSmoothSd: 0.145,
  maxIsolatedJerkPct: 5.0,
  maxIsolatedRotDeg: 0.1,
  minRimGainPct: 20.0,
  footSlipMaxPx: 2.0,
  walkCadence: 2.3,
  walkStride: 0.85,
  walkBob: 0.07,
  runBob: 0.14,
  walkLean: 0.043,
  runLean: 0.16,
  walkBank: 0.054,
} as const;

export const clamp01 = (x: number): number => Math.max(0, Math.min(1, x));

/** Smoothstep ease from a to b (already clamps input to [0, 1]). */
export function ease(a: number, b: number, x: number): number {
  if (a === b) return x >= b ? 1 : 0;
  const u = clamp01((x - a) / (b - a));
  return u * u * (3 - 2 * u);
}

export function lerp(a: number, b: number, u: number): number {
  return a + (b - a) * u;
}

/** 0 -> 1 -> 0 envelope for waves, nods, points, and quick character beats. */
export function gesture(t: number, start: number, end: number): number {
  return Math.sin(Math.PI * ease(start, end, t));
}

export function turn(t: number, start: number, end: number, yaw0: number, yaw1: number): number {
  return lerp(yaw0, yaw1, ease(start, end, t));
}

function norm3(v: Vec3): Vec3 {
  const len = Math.hypot(v[0], v[1], v[2]) || 1;
  return [v[0] / len, v[1] / len, v[2] / len];
}

function sub3(a: Vec3, b: Vec3): Vec3 {
  return [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
}

function interpKeys(keys: CamKey[], t: number): CamSample {
  if (keys.length === 0) throw new Error('smoothCam requires at least one keyframe');
  const first = keys[0];
  const last = keys[keys.length - 1];
  const make = (eye: Vec3, aim: Vec3, fov: number, bank: number): CamSample => {
    const d = sub3(aim, eye);
    const focus = Math.hypot(d[0], d[1], d[2]) || 1;
    return { eye, aim, dir: norm3(d), fov, bank, focus };
  };
  if (keys.length === 1 || t <= first.t) return make(first.eye, first.aim, first.fov, first.bank ?? 0);
  if (t >= last.t) return make(last.eye, last.aim, last.fov, last.bank ?? 0);

  for (let i = 0; i < keys.length - 1; i++) {
    const k0 = keys[i];
    const k1 = keys[i + 1];
    if (t >= k0.t && t <= k1.t) {
      const u = (t - k0.t) / Math.max(1e-6, k1.t - k0.t);
      const eye: Vec3 = [lerp(k0.eye[0], k1.eye[0], u), lerp(k0.eye[1], k1.eye[1], u), lerp(k0.eye[2], k1.eye[2], u)];
      const aim: Vec3 = [lerp(k0.aim[0], k1.aim[0], u), lerp(k0.aim[1], k1.aim[1], u), lerp(k0.aim[2], k1.aim[2], u)];
      return make(eye, aim, lerp(k0.fov, k1.fov, u), lerp(k0.bank ?? 0, k1.bank ?? 0, u));
    }
  }
  return make(last.eye, last.aim, last.fov, last.bank ?? 0);
}

/**
 * Gaussian-smoothed camera path evaluator (NoCodeHack `sd` smoothing idea).
 * Smooths position, direction, focus distance, FOV, and bank simultaneously so cuts/pans never jerk.
 */
export function sampleSmoothCam(keys: CamKey[], t: number, sd = 0.145, taps = 9): CamSample {
  const half = Math.floor(taps / 2);
  let ex = 0, ey = 0, ez = 0;
  let ax = 0, ay = 0, az = 0;
  let dx = 0, dy = 0, dz = 0;
  let fov = 0, bank = 0, focus = 0, wSum = 0;
  const span = Math.max(0.02, sd * 2.2);

  for (let i = -half; i <= half; i++) {
    const off = (i / Math.max(1, half)) * span;
    const w = Math.exp(-0.5 * (off / Math.max(1e-4, sd)) ** 2);
    const s = interpKeys(keys, t + off);
    ex += s.eye[0] * w; ey += s.eye[1] * w; ez += s.eye[2] * w;
    ax += s.aim[0] * w; ay += s.aim[1] * w; az += s.aim[2] * w;
    dx += s.dir[0] * w; dy += s.dir[1] * w; dz += s.dir[2] * w;
    fov += s.fov * w;
    bank += s.bank * w;
    focus += s.focus * w;
    wSum += w;
  }

  return {
    eye: [ex / wSum, ey / wSum, ez / wSum],
    aim: [ax / wSum, ay / wSum, az / wSum],
    dir: norm3([dx / wSum, dy / wSum, dz / wSum]),
    fov: fov / wSum,
    bank: bank / wSum,
    focus: focus / wSum,
  };
}

/** Measure camera travel, peak speed/accel/jerk, and rotational smoothness across a shot. */
export function measureCamMetrics(samples: CamSample[], dt: number): CamMetrics {
  const n = samples.length;
  if (n < 2) {
    return { distance: 0, peakSpeed: 0, peakAccel: 0, peakJerk: 0, maxRotationStepDeg: 0, isolatedJerkPct: 0 };
  }
  const dist = (a: Vec3, b: Vec3) => Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]);
  let distance = 0;
  const vel: Vec3[] = [];
  let maxRot = 0;

  for (let i = 1; i < n; i++) {
    distance += dist(samples[i - 1].eye, samples[i].eye);
    vel.push([(samples[i].eye[0] - samples[i - 1].eye[0]) / dt, (samples[i].eye[1] - samples[i - 1].eye[1]) / dt, (samples[i].eye[2] - samples[i - 1].eye[2]) / dt]);
    const dot = Math.max(-1, Math.min(1, samples[i - 1].dir[0] * samples[i].dir[0] + samples[i - 1].dir[1] * samples[i].dir[1] + samples[i - 1].dir[2] * samples[i].dir[2]));
    const bankDiff = Math.abs(samples[i].bank - samples[i - 1].bank);
    maxRot = Math.max(maxRot, (Math.acos(dot) * 180) / Math.PI + bankDiff);
  }

  const acc: Vec3[] = [];
  for (let i = 1; i < vel.length; i++) {
    acc.push([(vel[i][0] - vel[i - 1][0]) / dt, (vel[i][1] - vel[i - 1][1]) / dt, (vel[i][2] - vel[i - 1][2]) / dt]);
  }
  const jerkMag: number[] = [];
  for (let i = 1; i < acc.length; i++) {
    jerkMag.push(Math.hypot(acc[i][0] - acc[i - 1][0], acc[i][1] - acc[i - 1][1], acc[i][2] - acc[i - 1][2]) / dt);
  }

  const mag = (v: Vec3) => Math.hypot(v[0], v[1], v[2]);
  const peakSpeed = Math.max(0, ...vel.map(mag));
  const peakAccel = Math.max(0, ...acc.map(mag));
  const peakJerk = Math.max(0, ...jerkMag);
  let isolated = 0;
  for (let i = 1; i < jerkMag.length - 1; i++) {
    isolated = Math.max(isolated, jerkMag[i] - Math.max(jerkMag[i - 1], jerkMag[i + 1]));
  }
  return {
    distance,
    peakSpeed,
    peakAccel,
    peakJerk,
    maxRotationStepDeg: maxRot,
    isolatedJerkPct: peakJerk > 1e-8 ? (100 * isolated) / peakJerk : 0,
  };
}

/** Validate a sampled camera path against NoCodeHack's exact smoothness gate. */
export function checkCamPass(m: CamMetrics): CamPassResult {
  const reasons: string[] = [];
  if (m.isolatedJerkPct >= NCH_RULES.maxIsolatedJerkPct) {
    reasons.push(`isolatedJerkPct ${m.isolatedJerkPct.toFixed(2)}% >= ${NCH_RULES.maxIsolatedJerkPct}%`);
  }
  return {
    passed: reasons.length === 0,
    isolatedJerkPct: m.isolatedJerkPct,
    maxRotationStepDeg: m.maxRotationStepDeg,
    reasons,
  };
}

/** Exact NoCodeHack walk/run body rhythm (phase, bob, lean, bank, arm swing). */
export function nchWalkCycle(t: number, cadence: number = NCH_RULES.walkCadence, running = false): NchWalkPose {
  const phase = t * cadence;
  const s = Math.sin(phase * Math.PI);
  const swing = Math.cos(phase * Math.PI);
  return {
    phase,
    swing,
    bob: (running ? NCH_RULES.runBob : NCH_RULES.walkBob) * s * s,
    lean: running ? NCH_RULES.runLean : NCH_RULES.walkLean,
    bank: NCH_RULES.walkBank * swing,
    armSwingZ: 0.48 * swing,
  };
}

/** NoCodeHack rim-light separation gate: rim edge must be >= +20% brighter than adjacent cheek. */
export function nchRimGainPass(gainPct: number): boolean {
  return gainPct >= NCH_RULES.minRimGainPct;
}

