// Solid bounding boxes for the single sunlit Artisan Pizzeria in 11_pizza_math
type Box = [number, number, number, number, number, number, string];

// Waist-height 0.62m pizzeria counter (characters' chins sit at 0.84m, eyes at 1.11m -> 0 occlusion!)
export const COUNTER_SOLID: Box = [-1.9, 1.9, 0, 0.62, 1.65, 2.55, 'pizza counter'];
export const PIZZERIA_BACK: Box = [-9.0, 9.0, 0, 5.6, -1.75, -1.35, 'pizzeria back wall'];

// Pizzeria dining booths kept cleanly on side wings (center hero zone x=-2.7..+2.7 wide open!)
export const BOOTH_L: Box = [-8.2, -3.1, 0, 1.65, 0.2, 4.4, 'left pizzeria booths'];
export const BOOTH_R: Box = [3.1, 8.2, 0, 1.65, 0.2, 4.4, 'right pizzeria booths'];

export const SOLIDS: Box[] = [COUNTER_SOLID, PIZZERIA_BACK, BOOTH_L, BOOTH_R];
export const LOGIC_SOLIDS: Box[] = [COUNTER_SOLID, PIZZERIA_BACK, BOOTH_L, BOOTH_R];
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
