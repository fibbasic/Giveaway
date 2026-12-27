// Solid bounding boxes for BOTH indoor cinema rooms in 10_popcorn_trap
// Room A (Lobby): x = 0      Room B (Auditorium): x = 32
type Box = [number, number, number, number, number, number, string];

export const COUNTER_SOLID: Box = [-1.9, 1.9, 0, 0.62, 1.65, 2.55, 'snack counter'];
export const LOBBY_BACK: Box = [-9.0, 9.0, 0, 5.6, -1.75, -1.35, 'lobby back wall'];
export const AUDIT_BACK: Box = [23.0, 41.0, 0, 5.6, -1.75, -1.35, 'auditorium screen wall'];

// Auditorium side seat banks with 4 tiered packed rows (center aisle x = 29.3..34.7 completely clear!)
export const SEATS_L: Box = [25.5, 29.3, 0, 1.78, -0.15, 4.65, 'left theater seats'];
export const SEATS_R: Box = [34.7, 38.5, 0, 1.78, -0.15, 4.65, 'right theater seats'];

export const SOLIDS: Box[] = [COUNTER_SOLID, LOBBY_BACK, AUDIT_BACK, SEATS_L, SEATS_R];
export const LOGIC_SOLIDS: Box[] = [COUNTER_SOLID, LOBBY_BACK, AUDIT_BACK, SEATS_L, SEATS_R];
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
