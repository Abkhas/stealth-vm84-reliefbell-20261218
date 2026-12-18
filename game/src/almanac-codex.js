// Roster almanac + named log: every bell, forge and bribe is written
// down with the yard, the post and the belief that changed hands.
export const CODEX = [
  "HANDOVER: both faces on the roster board, posts blind 4s",
  "BELIEF HALVES at the bell: 62% handed over becomes 31%",
  "FORGE ROSTER -$25: relief walks to the wrong post for 18s",
  "BRIBE RELIEF -$40: relief 6s late, the post stands empty",
  "CAPTAIN VOSS never rotates and never forgets fast (14s)",
  "CARRY PAYCHEST $520: caught while carrying loses all",
];
export function logLine(yard, event, detail) {
  return `Yard ${yard}/384 · ${event} · ${detail}`;
}
