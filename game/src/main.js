// THE RELIEF BELL — posts go blind 4s at shift change: slip then, or
// CAPTAIN VOSS takes your $520. Every 18s the bell rings, outgoing
// guards face the roster board, relief walks out, belief halves.
// 1 BANK $210 · 2 FORGE ROSTER -$25 · 3 BRIBE RELIEF -$40 ·
// 4 CARRY PAYCHEST $520 caught=lose all. 384 yards · 1,152 guards ·
// 1,152 medals. WASD move, Shift sneak, 1/2/3/4 priced moves, R restart.
import { POST_ROSTER, BOSS, CRATES, EXIT, ROSTER_HUT, yardSpec } from "./campaign-data.js";
import { shiftPhase, handedOverBelief, postIsBlind } from "./shift-roster.js";
import { seenInCone, tickBelief } from "./guard-belief.js";
import { BANK_SAFE, FORGE_ROSTER_COST, BRIBE_RELIEF_COST, PAYCHEST_CARRY, NEXT_MOVES, solverLine } from "./roster-economy.js";
import { drawGuard, drawYard } from "./yard-render.js";
import { CODEX, logLine } from "./almanac-codex.js";

const canvas = document.getElementById("yard");
const ctx = canvas.getContext("2d");
let px = 120, py = 470, yard = 137, cash = 210, carrying = false, log = logLine(yard, "BELL", "relief in 3s");
let bribedUntil = -1, forgedUntil = -1, lastCycle = -1;
const t0 = performance.now();
const posts = POST_ROSTER.map((p, i) => ({
  ...p, name: p.guard, x: 330 + i * 170, y: 215 + (i % 2) * 215,
  facing: 0.8 + i * 1.9, belief: { pct: [34, 12, 48][i], forgetSec: p.forgetSec, state: "PATROL" },
}));
const voss = { name: BOSS.name, boss: true, x: 640, y: 300, facing: 2.6, belief: { pct: 22, forgetSec: BOSS.forgetSec, state: "PATROL" } };
const keys = {};
addEventListener("keydown", (e) => { keys[e.key.toLowerCase()] = true; });
addEventListener("keyup", (e) => { keys[e.key.toLowerCase()] = false; });
function behindCover(x, y) {
  return CRATES.some(([cx, cy, w, h]) => x > cx - 10 && x < cx + w + 10 && y > cy - 10 && y < cy + h + 10);
}
function frame(now) {
  const t = (now - t0) / 1000, dt = 1 / 60;
  const phase = shiftPhase(t, yardSpec(yard).shiftOffset);
  if (phase.cycle !== lastCycle && lastCycle >= 0) {
    for (const p of posts) { p.belief.pct = handedOverBelief(p.belief.pct); p.name = p.name === p.guard ? p.relief : p.guard; }
    log = logLine(yard, "HANDOVER", "belief halved, posts blind 4s");
  }
  lastCycle = phase.cycle;
  const speed = keys["shift"] ? 1.4 : 2.6;
  if (keys["w"] && !behindCover(px, py - speed)) py -= speed;
  if (keys["s"] && !behindCover(px, py + speed)) py += speed;
  if (keys["a"] && !behindCover(px - speed, py)) px -= speed;
  if (keys["d"] && !behindCover(px + speed, py)) px += speed;
  if (keys["1"]) { cash += BANK_SAFE; carrying = false; }
  if (keys["2"] && cash >= FORGE_ROSTER_COST) { cash -= FORGE_ROSTER_COST; forgedUntil = t + 18; }
  if (keys["3"] && cash >= BRIBE_RELIEF_COST) { cash -= BRIBE_RELIEF_COST; bribedUntil = t + 6; }
  if (keys["4"]) carrying = true;
  if (keys["r"]) { px = 120; py = 470; }
  ctx.fillStyle = "#101820"; ctx.fillRect(0, 0, 1024, 640);
  drawYard(ctx, CRATES, ROSTER_HUT, EXIT);
  for (const p of posts) {
    const blind = postIsBlind(phase, bribedUntil, t < forgedUntil, t);
    p.facing = blind ? Math.atan2(ROSTER_HUT.y + 40 - p.y, ROSTER_HUT.x + 60 - p.x)
      : p.facing + Math.sin(t * 0.45 + p.x) * 0.004;
    p.belief = tickBelief(p.belief, seenInCone(px, py, p.x, p.y, p.facing, behindCover(px, py)), blind, dt);
    drawGuard(ctx, p);
  }
  voss.facing = 2.6 + Math.sin(t * 0.5) * 0.7;
  voss.belief = tickBelief(voss.belief, seenInCone(px, py, voss.x, voss.y, voss.facing, behindCover(px, py)), false, dt);
  drawGuard(ctx, voss);
  if ([...posts, voss].some((g) => g.belief.pct >= 100)) { cash = carrying ? 0 : cash; carrying = false; px = 120; py = 470; }
  ctx.fillStyle = "#ffe9a8"; ctx.beginPath(); ctx.arc(px, py, 13, 0, 7); ctx.fill();
  ctx.fillStyle = "#101820"; ctx.font = "bold 13px sans-serif"; ctx.textAlign = "center";
  ctx.fillText("YOU", px, py + 5); ctx.textAlign = "left";
  ctx.fillStyle = "#fff"; ctx.font = "bold 29px sans-serif";
  ctx.fillText("THE RELIEF BELL — posts blind 4s at shift change, slip then or VOSS takes $520", 24, 44);
  ctx.font = "bold 19px sans-serif"; ctx.fillStyle = phase.handover ? "#37d67a" : "#f5c04e";
  ctx.fillText(phase.handover ? `HANDOVER — POSTS BLIND ${phase.blindFor.toFixed(1)}s` : `RELIEF BELL IN ${Math.ceil(phase.bellIn)}s`, 24, 72);
  ctx.fillStyle = "#fff"; ctx.font = "bold 17px sans-serif";
  ctx.fillText("NEXT MOVE", 784, 110);
  NEXT_MOVES.forEach((m, i) => ctx.fillText(m, 784, 142 + i * 30));
  ctx.font = "15px sans-serif";
  CODEX.slice(0, 4).forEach((c, i) => ctx.fillText(c, 784, 300 + i * 24));
  ctx.fillText(carrying ? "CARRYING PAYCHEST — caught = lose all" : solverLine(), 784, 430);
  ctx.fillText(log, 784, 462);
  ctx.font = "bold 17px sans-serif";
  ctx.fillText(`Yard ${yard}/384 · 1,152 guards · 1,152 medals · cash $${cash} · WASD + Shift sneak`, 24, 578);
  ctx.fillText("Rule: bell every 18s · handover blind 4s · belief halves · VOSS never rotates", 24, 606);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
