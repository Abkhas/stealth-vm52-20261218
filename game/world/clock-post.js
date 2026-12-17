// Globe stand by the east trams: a round cover silhouette that
// breaks the tram rectangles and fills its quadrant.
import { floorPoint } from './floor-plan.js';
import { drawGroundShadow } from '../fx/shadows.js';
export function drawGlobe(ctx) {
  const [x, y] = floorPoint(0.93, 0.36);
  drawGroundShadow(ctx, x, y + 40, 34);
  ctx.strokeStyle = '#6b4a2a';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(x, y + 24);
  ctx.lineTo(x, y + 42);
  ctx.moveTo(x - 22, y + 44);
  ctx.lineTo(x + 22, y + 44);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(x, y, 31, 0, Math.PI * 2);
  ctx.fillStyle = '#7fb3c8';
  ctx.fill();
  ctx.strokeStyle = '#20504a';
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.beginPath();
  ctx.ellipse(x, y, 31, 12, 0, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.ellipse(x, y, 13, 31, 0, 0, Math.PI * 2);
  ctx.stroke();
}
