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
  ctx.fillStyle = 'rgba(217,35,35,0.72)';
  ctx.fill();
  ctx.lineWidth = 3;
  ctx.strokeStyle = 'rgba(140,12,12,0.95)';
  ctx.stroke();
}
