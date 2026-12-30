// Exact timeline aligned to Jessica's uploaded ElevenLabs v4 MP3 (42.266s, 44.1kHz mono).
// Pauses verified via ffmpeg silencedetect (-32dB, >=0.16s).
export const FPS = 30;
export const END_REAL = 42.27;
export const VOICE_END = 42.27;
export const OLD_TOTAL = 1269; // ceil(42.27 * 30)

export const WORDS: [string, number, number][] = [
  // 0..8: "Every morning in 1984, he parked downtown for free…" (0.00 - 3.50)
  ['Every', 0.04, 0.34],
  ['morning', 0.34, 0.72],
  ['in', 0.72, 0.88],
  ['1984,', 0.88, 1.66],
  ['he', 1.72, 1.88],
  ['parked', 1.88, 2.26],
  ['downtown', 2.26, 2.78],
  ['for', 2.78, 3.00],
  ['free…', 3.00, 3.50],

  // 9..15: "by giving himself a fake parking ticket." (3.68 - 5.78)
  ['by', 3.68, 3.88],
  ['giving', 3.88, 4.18],
  ['himself', 4.18, 4.56],
  ['a', 4.56, 4.68],
  ['fake', 4.68, 5.00],
  ['parking', 5.00, 5.38],
  ['ticket.', 5.38, 5.78],

  // 16..24: "He kept one faded orange slip on the dash." (6.28 - 8.53)
  ['He', 6.28, 6.44],
  ['kept', 6.44, 6.72],
  ['one', 6.72, 6.96],
  ['faded', 6.96, 7.30],
  ['orange', 7.30, 7.62],
  ['slip', 7.62, 7.88],
  ['on', 7.88, 8.02],
  ['the', 8.02, 8.16],
  ['dash.', 8.16, 8.53],

  // 25..26: "Same spot." (8.87 - 9.46)
  ['Same', 8.87, 9.16],
  ['spot.', 9.16, 9.46],

  // 27..28: "Same coffee." (9.71 - 10.56)
  ['Same', 9.71, 10.02],
  ['coffee.', 10.02, 10.56],

  // 29..31: "Same faded date:" (10.77 - 12.04)
  ['Same', 10.77, 11.10],
  ['faded', 11.10, 11.54],
  ['date:', 11.54, 12.04],

  // 32..33: "June 1983." (12.35 - 13.86)
  ['June', 12.35, 12.82],
  ['1983.', 12.82, 13.86],

  // 34..40: "Meter maids never wrote a second ticket—" (14.37 - 16.64)
  ['Meter', 14.37, 14.68],
  ['maids', 14.68, 15.02],
  ['never', 15.02, 15.32],
  ['wrote', 15.32, 15.58],
  ['a', 15.58, 15.70],
  ['second', 15.70, 16.12],
  ['ticket—', 16.12, 16.60],

  // 41..49: "so for two whole years, he paid zero dollars." (16.70 - 19.61)
  ['so', 16.70, 16.88],
  ['for', 16.88, 17.08],
  ['two', 17.08, 17.34],
  ['whole', 17.34, 17.64],
  ['years,', 17.64, 18.08],
  ['he', 18.16, 18.32],
  ['paid', 18.32, 18.64],
  ['zero', 18.64, 19.08],
  ['dollars.', 19.08, 19.61],

  // 50..57: "Then a brand-new rookie walked down the block…" (20.23 - 22.52)
  ['Then', 20.23, 20.48],
  ['a', 20.48, 20.60],
  ['brand-new', 20.60, 21.08],
  ['rookie', 21.08, 21.42],
  ['walked', 21.42, 21.74],
  ['down', 21.74, 21.98],
  ['the', 21.98, 22.14],
  ['block…', 22.14, 22.52],

  // 58..63: "and stopped right beside his bumper." (22.88 - 24.58)
  ['and', 22.88, 23.06],
  ['stopped', 23.06, 23.42],
  ['right', 23.42, 23.68],
  ['beside', 23.68, 23.98],
  ['his', 23.98, 24.16],
  ['bumper.', 24.16, 24.58],

  // 64..67: "Under the awning shadow," (25.25 - 26.37)
  ['Under', 25.25, 25.52],
  ['the', 25.52, 25.66],
  ['awning', 25.66, 25.98],
  ['shadow,', 25.98, 26.37],

  // 68..74: "she picked up the faded orange slip…" (26.66 - 28.42)
  ['she', 26.66, 26.86],
  ['picked', 26.86, 27.14],
  ['up', 27.14, 27.32],
  ['the', 27.32, 27.46],
  ['faded', 27.46, 27.78],
  ['orange', 27.78, 28.10],
  ['slip…', 28.10, 28.42],

  // 75..78: "and flipped it over." (28.86 - 29.91)
  ['and', 28.86, 29.06],
  ['flipped', 29.06, 29.38],
  ['it', 29.38, 29.56],
  ['over.', 29.56, 29.91],

  // 79..87: "He walked back at five o'clock humming a song…" (30.52 - 32.72)
  ['He', 30.52, 30.68],
  ['walked', 30.68, 30.98],
  ['back', 30.98, 31.24],
  ['at', 31.24, 31.40],
  ['five', 31.40, 31.66],
  ["o'clock", 31.66, 31.98],
  ['humming', 31.98, 32.30],
  ['a', 32.30, 32.42],
  ['song…', 32.42, 32.72],

  // 88..89: "and froze." (33.00 - 33.78)
  ['and', 33.00, 33.24],
  ['froze.', 33.24, 33.78],

  // 90..95: "His fake ticket was still there—" (34.24 - 36.02)
  ['His', 34.24, 34.46],
  ['fake', 34.46, 34.78],
  ['ticket', 34.78, 35.12],
  ['was', 35.12, 35.34],
  ['still', 35.34, 35.62],
  ['there—', 35.62, 36.00],

  // 96..102: "right next to a five-hundred-dollar steel boot." (36.12 - 38.73)
  ['right', 36.12, 36.38],
  ['next', 36.38, 36.66],
  ['to', 36.66, 36.82],
  ['a', 36.82, 36.94],
  ['$500', 36.94, 37.82],
  ['steel', 37.82, 38.22],
  ['boot.', 38.22, 38.73],

  // 103..104: "Smart move…" (39.21 - 40.06)
  ['Smart', 39.21, 39.62],
  ['move…', 39.62, 40.06],

  // 105..108: "or deserved every dollar?" (40.28 - 41.96)
  ['or', 40.28, 40.50],
  ['deserved', 40.50, 41.06],
  ['every', 41.06, 41.48],
  ['dollar?', 41.48, 41.96],
];

// Punchy 1-3 word captions covering every word contiguously (~0.6-0.9s per swap)
export const CAPS: [number, number][] = [
  [0, 1],     // every morning
  [2, 3],     // in 1984,
  [4, 6],     // he parked downtown
  [7, 8],     // for free…
  [9, 11],    // by giving himself
  [12, 13],   // a fake
  [14, 15],   // parking ticket.
  [16, 18],   // he kept one
  [19, 21],   // faded orange slip
  [22, 24],   // on the dash.
  [25, 26],   // same spot.
  [27, 28],   // same coffee.
  [29, 31],   // same faded date:
  [32, 33],   // june 1983.
  [34, 36],   // meter maids never
  [37, 40],   // wrote a second ticket—
  [41, 43],   // so for two
  [44, 45],   // whole years,
  [46, 47],   // he paid
  [48, 49],   // zero dollars.
  [50, 52],   // then a brand-new
  [53, 55],   // rookie walked down
  [56, 57],   // the block…
  [58, 60],   // and stopped right
  [61, 63],   // beside his bumper.
  [64, 65],   // under the
  [66, 67],   // awning shadow,
  [68, 70],   // she picked up
  [71, 74],   // the faded orange slip…
  [75, 76],   // and flipped
  [77, 78],   // it over.
  [79, 81],   // he walked back
  [82, 84],   // at five o'clock
  [85, 87],   // humming a song…
  [88, 89],   // and froze.
  [90, 92],   // his fake ticket
  [93, 95],   // was still there—
  [96, 98],   // right next to
  [99, 100],  // a $500
  [101, 102], // steel boot.
  [103, 104], // smart move…
  [105, 106], // or deserved
  [107, 108], // every dollar?
];

// 8 brisk golden-hour cobblestone street beats aligned to the voice pauses
export const SHOT_REAL: Record<string, number> = {
  hook: 0.00,    // Establishing golden-hour cobblestone street + sage-beige 1984 sedan + hero placing ticket
  dash: 6.00,    // Tight hero + ticket tucked under wiper ("same spot, same coffee")
  june83: 10.65, // Macro close-up directly onto faded orange JUNE 1983 ticket on dusty glass
  years: 14.10,  // Wide street beat — meter maid walks past ignoring the decoy sedan
  rookie: 19.90, // Smooth pan following brand-new rookie walking down the cobblestone sidewalk & stopping at bumper
  awning: 24.90, // Moody awning shadow pool — rookie lifts & flips the orange slip over ("FAKE — 1981")
  fivepm: 30.20, // Crisp 5 PM golden-hour cut — hero returns humming a song and freezes!
  boot: 34.00,   // Low reveal onto chunky yellow/red $500 steel wheel boot + final question badge
};

export const SHOT_START: Record<string, number> = Object.fromEntries(
  Object.entries(SHOT_REAL).map(([k, t]) => [k, Math.round(t * FPS)])
);

export const WORDS_REAL = WORDS;
export const WARP: [number, number][] = [[0, 0], [END_REAL, END_REAL]];
export const warp = (t: number) => t;
