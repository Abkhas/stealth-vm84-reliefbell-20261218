// Scene-first rendering: one big yard, solid literal cones that turn
// grey and point at the roster hut during handover, named guard pills
// with state + belief + forget timer, EXIT and cover readable at a glance.
import { coneColour } from "./guard-belief.js";
export function drawCone(ctx, x, y, facing, state) {
  ctx.fillStyle = coneColour(state);
  ctx.globalAlpha = state === "HANDOVER" ? 0.35 : 0.55;
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.arc(x, y, 240, facing - 0.46, facing + 0.46);
  ctx.closePath();
  ctx.fill();
  ctx.globalAlpha = 1;
}
export function drawGuard(ctx, g) {
  drawCone(ctx, g.x, g.y, g.facing, g.belief.state);
  ctx.fillStyle = g.boss ? "#e23b3b" : "#d8dee8";
  ctx.beginPath(); ctx.arc(g.x, g.y, g.boss ? 17 : 14, 0, 7); ctx.fill();
  ctx.fillStyle = "#101820"; ctx.font = "bold 13px sans-serif"; ctx.textAlign = "center";
  ctx.fillText(g.boss ? "V" : g.name[0], g.x, g.y + 5);
  const label = `${g.name} ${g.belief.state} ${Math.round(g.belief.pct)}%`;
  ctx.font = "bold 14px sans-serif";
  const w = ctx.measureText(label).width + 16;
  ctx.fillStyle = "#101820dd";
  ctx.fillRect(g.x - w / 2, g.y - 46, w, 22);
  ctx.fillStyle = "#fff";
  ctx.fillText(label, g.x, g.y - 30);
  ctx.textAlign = "left";
}
export function drawYard(ctx, crates, hut, exit) {
  ctx.fillStyle = "#1d2f42"; ctx.fillRect(24, 84, 736, 452);
  ctx.strokeStyle = "#33506e"; ctx.lineWidth = 3; ctx.strokeRect(24, 84, 736, 452);
  ctx.fillStyle = "#5a4632"; ctx.fillRect(hut.x, hut.y, hut.w, hut.h);
  ctx.fillStyle = "#ffe9a8"; ctx.font = "bold 16px sans-serif";
  ctx.fillText("ROSTER HUT", hut.x + 14, hut.y + 30);
  ctx.font = "bold 13px sans-serif";
  ctx.fillText("relief board", hut.x + 14, hut.y + 52);
  ctx.fillStyle = "#8a6a42";
  for (const [cx, cy, w, h] of crates) { ctx.fillRect(cx, cy, w, h); ctx.strokeStyle = "#6e5433"; ctx.strokeRect(cx, cy, w, h); }
  ctx.fillStyle = "#37d67a"; ctx.fillRect(exit.x, exit.y, exit.w, exit.h);
  ctx.fillStyle = "#06281a"; ctx.font = "bold 17px sans-serif";
  ctx.fillText("EXIT", exit.x + 4, exit.y + 44);
}
