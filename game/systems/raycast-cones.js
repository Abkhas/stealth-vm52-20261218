// Vision cones are raycast, not wedges: each ray stops at the first
// tram, so the solid red shape is visibly clipped by cover. What
// the cone paints is exactly what the detection test can see.
import { PATROLS } from '../actors/patrol-loops.js';
import { insideBlock } from '../world/tram-blocks.js';
export function conePolygon(g, blocks) {
  const p = PATROLS[g.id];
  const points = [[g.px, g.py]];
  const rays = 26;
  for (let i = 0; i <= rays; i++) {
    const angle = g.angle - p.spread + (2 * p.spread * i) / rays;
    let dist = p.cone;
    for (let d = 14; d <= p.cone; d += 7) {
      const x = g.px + Math.cos(angle) * d;
      const y = g.py + Math.sin(angle) * d;
      if (insideBlock(blocks, x, y)) { dist = d; break; }
    }
    points.push([g.px + Math.cos(angle) * dist, g.py + Math.sin(angle) * dist]);
  }
  return points;
}
export function drawCone(ctx, g, blocks) {
  const points = conePolygon(g, blocks);
  ctx.beginPath();
  points.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
  ctx.closePath();
  // Cone colour IS the state: pale amber calm, orange suspicious,
  // deep red near-seen. Feedback is read off the floor, not a bar.
  ctx.fillStyle = g.wary >= 70 ? 'rgba(200,18,18,0.82)'
    : g.wary >= 30 ? 'rgba(232,96,24,0.74)' : 'rgba(240,164,52,0.62)';
  ctx.fill();
  ctx.lineWidth = 3;
  ctx.strokeStyle = g.wary >= 30 ? 'rgba(140,12,12,0.95)' : 'rgba(160,96,10,0.9)';
  ctx.stroke();
}
