// Exact timeline aligned to ElevenLabs v3 voiceover (35.004s, 44.1kHz mono MP3).
// Pauses verified via ffmpeg silencedetect (-32dB, d=0.14s).
export const FPS = 30;
export const END_REAL = 35.0;
export const VOICE_END = 35.0;
export const OLD_TOTAL = 1050; // 35.0 * 30

// Word-level timing: [word, startSec, endSec]
export const WORDS: [string, number, number][] = [
  // 0.00 - 2.41: "Nobody is supposed to buy the medium coffee."
  ['Nobody', 0.02, 0.42],
  ['is', 0.42, 0.56],
  ['supposed', 0.56, 0.96],
  ['to', 0.96, 1.08],
  ['buy', 1.08, 1.32],
  ['the', 1.32, 1.46],
  ['medium', 1.46, 1.92],
  ['coffee.', 1.92, 2.41],

  // 2.75 - 3.53: "Look at this menu."
  ['Look', 2.75, 2.96],
  ['at', 2.96, 3.06],
  ['this', 3.06, 3.22],
  ['menu.', 3.22, 3.53],

  // 3.88 - 5.20: "Small is two dollars."
  ['Small', 3.88, 4.24],
  ['is', 4.24, 4.42],
  ['two', 4.42, 4.72],
  ['dollars.', 4.72, 5.20],

  // 5.45 - 6.73: "Medium is four fifty."
  ['Medium', 5.45, 5.86],
  ['is', 5.86, 6.02],
  ['four', 6.02, 6.32],
  ['fifty.', 6.32, 6.73],

  // 7.03 - 8.65: "Large is five dollars."
  ['Large', 7.03, 7.46],
  ['is', 7.46, 7.66],
  ['five', 7.66, 8.06],
  ['dollars.', 8.06, 8.65],

  // 9.03 - 11.51: "Wait, fifty cents more for the giant cup?"
  ['Wait,', 9.03, 9.40],
  ['fifty', 9.45, 9.82],
  ['cents', 9.82, 10.14],
  ['more', 10.14, 10.42],
  ['for', 10.42, 10.58],
  ['the', 10.58, 10.72],
  ['giant', 10.72, 11.12],
  ['cup?', 11.12, 11.51],

  // 11.91 - 13.94: "You feel like a genius grabbing the large."
  ['You', 11.91, 12.10],
  ['feel', 12.10, 12.34],
  ['like', 12.34, 12.54],
  ['a', 12.54, 12.64],
  ['genius', 12.64, 13.06],
  ['grabbing', 13.06, 13.46],
  ['the', 13.46, 13.60],
  ['large.', 13.60, 13.94],

  // 14.37 - 16.03: "Until the barista smiles."
  ['Until', 14.37, 14.70],
  ['the', 14.70, 14.84],
  ['barista', 14.84, 15.38],
  ['smiles.', 15.38, 16.03],

  // 16.49 - 19.66: "You see, that four fifty medium was never there to sell."
  ['You', 16.49, 16.68],
  ['see,', 16.68, 16.96],
  ['that', 17.02, 17.24],
  ['four', 17.24, 17.56],
  ['fifty', 17.56, 17.92],
  ['medium', 17.92, 18.36],
  ['was', 18.36, 18.54],
  ['never', 18.54, 18.92],
  ['there', 18.92, 19.16],
  ['to', 19.16, 19.30],
  ['sell.', 19.30, 19.66],

  // 20.00 - 21.07: "It is a decoy."
  ['It', 20.00, 20.22],
  ['is', 20.22, 20.42],
  ['a', 20.42, 20.56],
  ['decoy.', 20.56, 21.07],

  // 21.53 - 25.87: "Without it, you compare a two dollar small to a five dollar large, and pick the small."
  ['Without', 21.53, 21.92],
  ['it,', 21.92, 22.14],
  ['you', 22.18, 22.34],
  ['compare', 22.34, 22.74],
  ['a', 22.74, 22.86],
  ['two', 22.86, 23.14],
  ['dollar', 23.14, 23.46],
  ['small', 23.46, 23.86],
  ['to', 23.86, 24.02],
  ['a', 24.02, 24.14],
  ['five', 24.14, 24.44],
  ['dollar', 24.44, 24.78],
  ['large,', 24.78, 25.18],
  ['and', 25.22, 25.36],
  ['pick', 25.36, 25.56],
  ['the', 25.56, 25.68],
  ['small.', 25.68, 25.87],

  // 26.22 - 30.18: "With the medium right in the middle, five dollars suddenly feels like a bargain."
  ['With', 26.22, 26.44],
  ['the', 26.44, 26.58],
  ['medium', 26.58, 26.98],
  ['right', 26.98, 27.24],
  ['in', 27.24, 27.38],
  ['the', 27.38, 27.50],
  ['middle,', 27.50, 27.88],
  ['five', 27.98, 28.34],
  ['dollars', 28.34, 28.74],
  ['suddenly', 28.74, 29.22],
  ['feels', 29.22, 29.52],
  ['like', 29.52, 29.70],
  ['a', 29.70, 29.82],
  ['bargain.', 29.82, 30.18],

  // 30.65 - 32.60: "Be honest, would you grab the large too?"
  ['Be', 30.65, 30.86],
  ['honest,', 30.86, 31.26],
  ['would', 31.32, 31.52],
  ['you', 31.52, 31.68],
  ['grab', 31.68, 31.96],
  ['the', 31.96, 32.10],
  ['large', 32.10, 32.38],
  ['too?', 32.38, 32.60],

  // 32.93 - 33.86: "Yes or no."
  ['Yes', 32.93, 33.24],
  ['or', 33.24, 33.44],
  ['no.', 33.44, 33.86],

  // 34.23 - 34.79: "Because..."
  ['Because...', 34.23, 34.79],
];

// Punchy 1-3 word captions (indices into WORDS, inclusive)
export const CAPS: [number, number][] = [
  [0, 2],   // nobody is supposed
  [3, 5],   // to buy the
  [6, 7],   // medium coffee.
  [8, 11],  // look at this menu.
  [12, 13], // small is
  [14, 15], // two dollars.
  [16, 17], // medium is
  [18, 19], // four fifty.
  [20, 21], // large is
  [22, 23], // five dollars.
  [24, 24], // wait,
  [25, 27], // fifty cents more
  [28, 31], // for the giant cup?
  [32, 34], // you feel like
  [35, 36], // a genius
  [37, 39], // grabbing the large.
  [40, 42], // until the barista
  [43, 43], // smiles.
  [44, 45], // you see,
  [46, 48], // that four fifty
  [49, 51], // medium was never
  [52, 54], // there to sell.
  [55, 57], // it is a
  [58, 58], // decoy.
  [59, 60], // without it,
  [61, 62], // you compare
  [63, 66], // a two dollar small
  [67, 70], // to a five dollar
  [71, 71], // large,
  [72, 75], // and pick the small.
  [76, 78], // with the medium
  [79, 82], // right in the middle,
  [83, 84], // five dollars
  [85, 86], // suddenly feels
  [87, 89], // like a bargain.
  [90, 91], // be honest,
  [92, 94], // would you grab
  [95, 97], // the large too?
  [98, 100], // yes or no.
  [101, 101], // because...
];

// Clean, punchy shot boundaries in real seconds (11 crisp beats, ~3.2s avg)
export const SHOT_REAL: Record<string, number> = {
  hook: 0.00,     // 0.00 - 2.75  ("Nobody is supposed to buy the medium coffee.")
  menu: 2.75,     // 2.75 - 5.45  ("Look at this menu. Small is two dollars.")
  prices: 5.45,   // 5.45 - 9.03  ("Medium is four fifty. Large is five dollars.")
  wait: 9.03,     // 9.03 - 11.91 ("Wait, fifty cents more for the giant cup?")
  genius: 11.91,  // 11.91 - 14.37 ("You feel like a genius grabbing the large.")
  smile: 14.37,   // 14.37 - 16.49 ("Until the barista smiles.")
  turn: 16.49,    // 16.49 - 20.00 ("You see, that four fifty medium was never there to sell.")
  decoy: 20.00,   // 20.00 - 21.53 ("It is a decoy.")
  compare: 21.53, // 21.53 - 26.22 ("Without it, you compare a $2 small to a $5 large, and pick the small.")
  bargain: 26.22, // 26.22 - 30.65 ("With the medium right in the middle, $5 suddenly feels like a bargain.")
  ask: 30.65,     // 30.65 - 35.00 ("Be honest... Yes or no. Because...")
};

// Staging frame numbers (identity warp: 1 old frame = 1 real frame @ 30fps)
export const SHOT_START: Record<string, number> = Object.fromEntries(
  Object.entries(SHOT_REAL).map(([k, t]) => [k, Math.round(t * FPS)])
);

export const WORDS_REAL = WORDS;
export const WARP: [number, number][] = [[0, 0], [END_REAL, END_REAL]];
export const warp = (t: number) => t;
