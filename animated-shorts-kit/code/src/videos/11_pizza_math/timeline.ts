// Exact timeline aligned to Lauren's uploaded ElevenLabs v3 MP3 (28.029s, 44.1kHz mono).
// Pauses verified via ffmpeg silencedetect (-32dB, d=0.14s).
export const FPS = 30;
export const END_REAL = 28.03;
export const VOICE_END = 28.03;
export const OLD_TOTAL = 841; // ceil(28.03 * 30)

export const WORDS: [string, number, number][] = [
  // 0.00 - 3.93: "Never buy two twelve-inch pizzas over one eighteen-inch."
  ['Never', 0.02, 0.38],
  ['buy', 0.38, 0.62],
  ['two', 0.62, 0.90],
  ['twelve-inch', 0.90, 1.54],
  ['pizzas', 1.54, 2.02],
  ['over', 2.02, 2.34],
  ['one', 2.34, 2.66],
  ['eighteen-inch.', 2.66, 3.93],

  // 4.31 - 7.28: "Same price, so two sounds way bigger."
  ['Same', 4.31, 4.68],
  ['price,', 4.68, 5.14],
  ['so', 5.20, 5.42],
  ['two', 5.42, 5.76],
  ['sounds', 5.76, 6.18],
  ['way', 6.18, 6.56],
  ['bigger.', 6.56, 7.28],

  // 7.84 - 9.19: "Until the chef smirks."
  ['Until', 7.84, 8.22],
  ['the', 8.22, 8.38],
  ['chef', 8.38, 8.70],
  ['smirks.', 8.70, 9.19],

  // 9.66 - 12.33: "Because pizza grows by area, not width."
  ['Because', 9.66, 10.04],
  ['pizza', 10.04, 10.42],
  ['grows', 10.42, 10.74],
  ['by', 10.74, 10.90],
  ['area,', 10.90, 11.48],
  ['not', 11.66, 11.96],
  ['width.', 11.96, 12.33],

  // 12.69 - 16.02: "Two twelves give you two hundred twenty-six square inches."
  ['Two', 12.95, 13.24],
  ['twelves', 13.24, 13.68],
  ['give', 13.68, 13.92],
  ['you', 13.92, 14.08],
  ['two', 14.08, 14.32],
  ['hundred', 14.32, 14.66],
  ['twenty-six', 14.66, 15.26],
  ['square', 15.26, 15.62],
  ['inches.', 15.62, 16.02],

  // 16.40 - 18.87: "One eighteen gives you two hundred fifty-four!"
  ['One', 16.40, 16.70],
  ['eighteen', 16.70, 17.18],
  ['gives', 17.18, 17.46],
  ['you', 17.46, 17.64],
  ['two', 17.64, 17.88],
  ['hundred', 17.88, 18.22],
  ['fifty-four!', 18.22, 18.87],

  // 19.30 - 21.28: "That's twenty-eight extra square inches —"
  ["That's", 19.30, 19.62],
  ['twenty-eight', 19.62, 20.18],
  ['extra', 20.18, 20.54],
  ['square', 20.54, 20.88],
  ['inches', 20.88, 21.28],

  // 21.68 - 24.00: "basically two free slices in one box."
  ['basically', 21.68, 22.14],
  ['two', 22.14, 22.38],
  ['free', 22.38, 22.68],
  ['slices', 22.68, 23.16],
  ['in', 23.16, 23.32],
  ['one', 23.32, 23.60],
  ['box.', 23.60, 24.00],

  // 24.42 - 25.39: "Still grabbing two?"
  ['Still', 24.42, 24.74],
  ['grabbing', 24.74, 25.08],
  ['two?', 25.08, 25.39],

  // 25.70 - 26.76: "Yes or no?"
  ['Yes', 25.70, 26.02],
  ['or', 26.02, 26.26],
  ['no?', 26.26, 26.76],

  // 27.24 - 27.83: "Because..."
  ['Because...', 27.24, 27.83],
];

// Punchy 1-3 word captions covering every word contiguously
export const CAPS: [number, number][] = [
  [0, 2],   // never buy two
  [3, 4],   // twelve-inch pizzas
  [5, 7],   // over one eighteen-inch.
  [8, 9],   // same price,
  [10, 12], // so two sounds
  [13, 14], // way bigger.
  [15, 17], // until the chef
  [18, 18], // smirks.
  [19, 21], // because pizza grows
  [22, 23], // by area,
  [24, 25], // not width.
  [26, 27], // two twelves
  [28, 29], // give you
  [30, 32], // two hundred twenty-six
  [33, 34], // square inches.
  [35, 36], // one eighteen
  [37, 38], // gives you
  [39, 41], // two hundred fifty-four!
  [42, 43], // that's twenty-eight
  [44, 46], // extra square inches
  [47, 49], // basically two free
  [50, 53], // slices in one box.
  [54, 56], // still grabbing two?
  [57, 59], // yes or no?
  [60, 60], // because...
];

// Fast-paced single-location pizzeria beat sheet (9 punchy shots, avg 3.11s, <= 4s hook, tight close-ups!)
export const SHOT_REAL: Record<string, number> = {
  hook: 0.00,    // Pizzeria: Frame-1 proof (TWO 12"=$18 vs ONE 18"=$18)
  same: 4.31,    // Pizzeria: tight CU on 2x12" pies -> hyped customer MCU
  smirk: 7.84,   // Pizzeria: HARD UNOBSTRUCTED CU ON CHEF VICTORY SMIRK!
  area: 9.66,    // Pizzeria: sunlit menu flips to AREA = pi * r^2 -> chef MCU
  two12: 12.69,  // Pizzeria: close-up on two 12" pies -> 226 SQ IN badge
  one18: 16.40,  // Pizzeria: close-up on giant 18" pie -> 254 SQ IN badge
  diff: 19.30,   // Pizzeria: overhead CU — 12" pies slide over 18" -> +28 SQ IN ring!
  slices: 21.68, // Pizzeria: close-up on 2 spinning pepperoni bonus slices!
  ask: 24.42,    // Pizzeria: ultra-tight YES or NO? -> whip straight into "Because..." loop!
};

export const SHOT_START: Record<string, number> = Object.fromEntries(
  Object.entries(SHOT_REAL).map(([k, t]) => [k, Math.round(t * FPS)])
);

export const WORDS_REAL = WORDS;
export const WARP: [number, number][] = [[0, 0], [END_REAL, END_REAL]];
export const warp = (t: number) => t;
