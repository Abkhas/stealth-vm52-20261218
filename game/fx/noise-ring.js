// Footfall around the cat: solid rings at the heard radius plus
// a white player ring in the shadow, labelled in words. Feet are a
// measured system, printed where the cat stands.
import { INK } from '../world/floor-plan.js';
import { pill } from '../hud/canvas-kit.js';
export function drawNoiseRing(ctx, x, y, footfall, onRubberMat) {
  ctx.beginPath();
  ctx.arc(x, y + 6, 62, 0, Math.PI * 2);
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 6;
  ctx.stroke();
  for (const scale of [1, 0.66]) {
    ctx.beginPath();
    ctx.arc(x, y + 8, Math.max(30, footfall.radius * 1.5) * scale,
      0, Math.PI * 2);
    ctx.strokeStyle = onRubberMat
      ? 'rgba(11,122,104,0.80)' : 'rgba(217,35,35,0.70)';
    ctx.lineWidth = 4;
    ctx.stroke();
  }
  pill(ctx, onRubberMat
    ? `FOOTFALL hushed · heard ${footfall.heard}`
    : `FOOTFALL clatter · heard ${footfall.heard}`,
  x, y + 86, 17, '#ffffff', INK, 'center');
}
