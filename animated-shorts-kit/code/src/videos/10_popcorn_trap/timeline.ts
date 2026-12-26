// Exact timeline aligned to Jessica's uploaded ElevenLabs v3 MP3 (30.851s, 44.1kHz mono).
// Pauses measured via ffmpeg silencedetect (-32dB, d=0.14s).
export const FPS = 30;
export const END_REAL = 30.86;
export const VOICE_END = 30.86;
export const OLD_TOTAL = 926; // ceil(30.86 * 30)

export const WORDS: [string, number, number][] = [
  // 0.15 - 2.97: "Movie theaters aren't actually in the movie business."
  ['Movie', 0.15, 0.50],
  ['theaters', 0.50, 0.96],
  ["aren't", 0.96, 1.22],
  ['actually', 1.22, 1.72],
  ['in', 1.72, 1.88],
  ['the', 1.88, 2.02],
  ['movie', 2.02, 2.38],
  ['business.', 2.38, 2.97],

  // 3.26 - 5.78: "You think that twelve-dollar ticket makes them rich?"
  ['You', 3.26, 3.44],
  ['think', 3.44, 3.70],
  ['that', 3.70, 3.92],
  ['twelve-dollar', 3.92, 4.54],
  ['ticket', 4.54, 4.94],
  ['makes', 4.94, 5.24],
  ['them', 5.24, 5.44],
  ['rich?', 5.44, 5.78],

  // 5.99 - 6.99: "Nope."
  ['Nope.', 6.34, 6.99],

  // 7.21 - 9.36: "Most of that cash goes straight to Hollywood."
  ['Most', 7.21, 7.50],
  ['of', 7.50, 7.62],
  ['that', 7.62, 7.82],
  ['cash', 7.82, 8.16],
  ['goes', 8.16, 8.40],
  ['straight', 8.40, 8.76],
  ['to', 8.76, 8.90],
  ['Hollywood.', 8.90, 9.36],

  // 9.76 - 12.62: "So why is a bucket of popcorn twelve bucks too?"
  ['So', 9.76, 9.96],
  ['why', 9.96, 10.22],
  ['is', 10.22, 10.38],
  ['a', 10.38, 10.48],
  ['bucket', 10.48, 10.82],
  ['of', 10.82, 10.94],
  ['popcorn', 10.94, 11.48],
  ['twelve', 11.48, 11.86],
  ['bucks', 11.86, 12.22],
  ['too?', 12.22, 12.62],

  // 13.03 - 15.00: "Until the theater boss smirks."
  ['Until', 13.03, 13.40],
  ['the', 13.40, 13.56],
  ['theater', 13.56, 13.98],
  ['boss', 13.98, 14.36],
  ['smirks.', 14.36, 15.00],

  // 15.38 - 19.32: "You see, that giant tub costs them less than a dollar to make."
  ['You', 15.38, 15.56],
  ['see,', 15.56, 15.83],
  ['that', 16.08, 16.34],
  ['giant', 16.34, 16.78],
  ['tub', 16.78, 17.08],
  ['costs', 17.08, 17.46],
  ['them', 17.46, 17.68],
  ['less', 17.68, 17.96],
  ['than', 17.96, 18.18],
  ['a', 18.37, 18.48],
  ['dollar', 18.48, 18.88],
  ['to', 18.88, 19.04],
  ['make.', 19.04, 19.32],

  // 19.65 - 21.28: "That's a huge profit jump!"
  ["That's", 19.65, 19.96],
  ['a', 19.96, 20.08],
  ['huge', 20.08, 20.44],
  ['profit', 20.44, 20.86],
  ['jump!', 20.86, 21.28],

  // 21.68 - 24.30: "The movie is just bait to walk you past the snack bar."
  ['The', 21.68, 21.84],
  ['movie', 21.84, 22.16],
  ['is', 22.16, 22.32],
  ['just', 22.32, 22.58],
  ['bait', 22.58, 22.92],
  ['to', 22.92, 23.06],
  ['walk', 23.06, 23.32],
  ['you', 23.32, 23.48],
  ['past', 23.48, 23.74],
  ['the', 23.74, 23.86],
  ['snack', 23.86, 24.08],
  ['bar.', 24.08, 24.30],

  // 24.69 - 28.01: "Be honest, do you buy the popcorn or sneak snacks in?"
  ['Be', 24.69, 24.90],
  ['honest,', 24.90, 25.33],
  ['do', 25.53, 25.68],
  ['you', 25.68, 25.84],
  ['buy', 25.84, 26.12],
  ['the', 26.12, 26.26],
  ['popcorn', 26.26, 26.74],
  ['or', 26.74, 26.92],
  ['sneak', 26.92, 27.26],
  ['snacks', 27.26, 27.68],
  ['in?', 27.68, 28.01],

  // 28.46 - 29.64: "Buy or sneak?"
  ['Buy', 28.46, 28.86],
  ['or', 29.09, 29.26],
  ['sneak?', 29.26, 29.64],

  // 30.04 - 30.69: "Because..."
  ['Because...', 30.04, 30.69],
];

// Punchy 1-3 word captions covering every word contiguously
export const CAPS: [number, number][] = [
  [0, 1],   // movie theaters
  [2, 3],   // aren't actually
  [4, 6],   // in the movie
  [7, 7],   // business.
  [8, 10],  // you think that
  [11, 12], // twelve-dollar ticket
  [13, 15], // makes them rich?
  [16, 16], // nope.
  [17, 20], // most of that cash
  [21, 22], // goes straight
  [23, 24], // to hollywood.
  [25, 27], // so why is
  [28, 31], // a bucket of popcorn
  [32, 34], // twelve bucks too?
  [35, 37], // until the theater
  [38, 39], // boss smirks.
  [40, 41], // you see,
  [42, 44], // that giant tub
  [45, 46], // costs them
  [47, 48], // less than
  [49, 52], // a dollar to make.
  [53, 55], // that's a huge
  [56, 57], // profit jump!
  [58, 60], // the movie is
  [61, 62], // just bait
  [63, 66], // to walk you past
  [67, 69], // the snack bar.
  [70, 71], // be honest,
  [72, 74], // do you buy
  [75, 76], // the popcorn
  [77, 80], // or sneak snacks in?
  [81, 83], // buy or sneak?
  [84, 84], // because...
];

// Multi-location pacing cutting back and forth between Lobby (x=0) and Auditorium (x=32)!
export const SHOT_REAL: Record<string, number> = {
  hook: 0.00,      // Lobby: Frame-1 hook (marquee + popcorn + boss + customer)
  ticket: 3.26,    // Lobby: $12 ticket stand & customer reaction
  audit1: 5.99,    // Auditorium: "Nope. Most of that cash goes straight to Hollywood."
  popcorn: 9.76,   // Lobby: "So why is a bucket of popcorn twelve bucks too?"
  smirk: 13.03,    // Lobby: HARD UNOBSTRUCTED CU ON BOSS VICTORY SMIRK!
  cost: 15.38,     // Auditorium: blue-night whisper "<$1 to make"
  profit: 19.65,   // Auditorium: "$12 tower ROCKETS UP — huge profit jump!"
  bait: 21.68,     // Lobby: snack bar lure
  ask: 24.69,      // Lobby: "Be honest... BUY or SNEAK? Because..."
};

export const SHOT_START: Record<string, number> = Object.fromEntries(
  Object.entries(SHOT_REAL).map(([k, t]) => [k, Math.round(t * FPS)])
);

export const WORDS_REAL = WORDS;
export const WARP: [number, number][] = [[0, 0], [END_REAL, END_REAL]];
export const warp = (t: number) => t;
