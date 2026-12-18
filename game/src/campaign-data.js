// Campaign scale: 384 roster yards, 3 rotating posts each, 1,152 guards,
// 1,152 medals (unseen / ghost / paychest per yard). Captain VOSS never
// rotates — he is the fixed price of every yard's EXIT.
export const YARDS = 384;
export const POSTS_PER_YARD = 3;
export const TOTAL_GUARDS = YARDS * POSTS_PER_YARD;
export const TOTAL_MEDALS = YARDS * 3;
export const POST_ROSTER = [
  { post: "NORTH POST", guard: "MIRA", relief: "TOMAS", forgetSec: 9 },
  { post: "CRATE POST", guard: "JUNIPER", relief: "HALE", forgetSec: 7 },
  { post: "GATE POST", guard: "OSKAR", relief: "PETRA", forgetSec: 11 },
];
export const BOSS = { name: "CAPTAIN VOSS", forgetSec: 14, rotates: false };
export function yardSpec(yard) {
  const seed = (yard * 2654435761) % 4294967296;
  return { yard, shiftOffset: seed % 18, crateSeed: seed % 5, vossSweep: 0.4 + (seed % 40) / 100 };
}
export const CRATES = [[190, 210, 96, 58], [400, 330, 118, 58], [575, 190, 92, 88], [310, 452, 126, 52], [645, 428, 92, 58]];
export const EXIT = { x: 688, y: 104, w: 52, h: 76 };
export const ROSTER_HUT = { x: 96, y: 104, w: 128, h: 84 };
