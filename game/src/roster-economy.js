// Priced roster moves. Every price buys time on the shift clock, and
// blind pressing is negative-EV: dashing VOSS's cone is seen 78% of the
// time, so the paychest dash expects 0.22*520 - 0.78*520 = -$291.
export const BANK_SAFE = 210;
export const FORGE_ROSTER_COST = 25;   // relief walks to the wrong post, 18s
export const BRIBE_RELIEF_COST = 40;   // relief is 6s late, post stands empty
export const PAYCHEST_CARRY = 520;     // caught while carrying loses all
export const BRIBE_LATE_SEC = 6;
export function blindDashEV() { return Math.round(0.22 * PAYCHEST_CARRY - 0.78 * PAYCHEST_CARRY); }
export function solverLine() {
  return "Wait for the bell: posts blind 4s, belief halves";
}
export const NEXT_MOVES = [
  `1 BANK $${BANK_SAFE} seen 0% safe`,
  `2 FORGE ROSTER -$${FORGE_ROSTER_COST} wrong post 18s`,
  `3 BRIBE RELIEF -$${BRIBE_RELIEF_COST} post empty 6s`,
  `4 CARRY PAYCHEST $${PAYCHEST_CARRY} caught=lose all`,
];
