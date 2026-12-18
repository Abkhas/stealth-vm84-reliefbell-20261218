// Per-guard belief: solid cones, graduated suspicion, named states with
// forget timers. A blind post (handover / bribed / forged) cannot gain
// belief at all — that is the window the whole route is timed around.
export function seenInCone(px, py, gx, gy, facing, behindCover) {
  if (behindCover) return 0;
  const dx = px - gx, dy = py - gy, d = Math.hypot(dx, dy);
  if (d > 240) return 0;
  let a = Math.atan2(dy, dx) - facing;
  while (a > Math.PI) a -= 2 * Math.PI;
  while (a < -Math.PI) a += 2 * Math.PI;
  return Math.abs(a) < 0.46 ? 1 - d / 240 : 0;
}
export function tickBelief(belief, seen, blind, dt) {
  let pct = belief.pct;
  if (seen > 0 && !blind) pct += (26 + 74 * seen) * dt;
  else pct -= (100 / belief.forgetSec) * dt;
  pct = Math.max(0, Math.min(100, pct));
  const state = blind ? "HANDOVER" : pct >= 100 ? "SEEN!" : pct >= 55 ? "SEARCHING" : pct >= 18 ? "WARY" : "PATROL";
  return { pct, forgetSec: belief.forgetSec, state };
}
export function coneColour(state) {
  return state === "SEEN!" ? "#e23b3b" : state === "SEARCHING" ? "#f08c2e"
    : state === "WARY" ? "#f5c04e" : state === "HANDOVER" ? "#7d8aa0" : "#f2e3ac";
}
