// The shift clock is the whole game: every 18s the relief bell rings,
// outgoing guards walk to the roster hut and relief guards walk out.
// For 4s of HANDOVER both faces point at the roster board and every
// rotating post is blind. The board never lies: the next bell is timed.
export const SHIFT_SEC = 18;
export const HANDOVER_SEC = 4;
export function shiftPhase(t, offset = 0) {
  const cyc = (t + offset) % SHIFT_SEC;
  const handover = cyc < HANDOVER_SEC;
  return {
    handover,
    blindFor: handover ? HANDOVER_SEC - cyc : 0,
    bellIn: handover ? 0 : SHIFT_SEC - cyc,
    cycle: Math.floor((t + offset) / SHIFT_SEC),
  };
}
// Suspicion is handed over, not kept: the relief inherits only half of
// what the outgoing guard believed, so a hot post cools at the bell —
// unless you are standing in the open when the fresh eyes arrive.
export function handedOverBelief(pct) { return Math.round(pct / 2); }
export function postIsBlind(phase, bribedUntil, forged, t) {
  return phase.handover || t < bribedUntil || forged;
}
