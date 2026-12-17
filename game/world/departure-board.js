// Departure table: big labelled cover in the west track. Cover kinds
// are named in-world so hiding places read without a legend hunt.
import { FLOOR, INK, floorPoint } from './floor-plan.js';
import { fillRR, text } from '../hud/canvas-kit.js';
import { drawShadow } from '../fx/shadows.js';
export function drawDepartureTable(ctx) {
  const [x, y] = floorPoint(0.045, 0.30);
  drawShadow(ctx, x + 4, y + 8, 118, 52);
  fillRR(ctx, x, y, 118, 52, 7, '#7a5636');
  fillRR(ctx, x + 8, y + 7, 102, 38, 4, '#bcd8d2');
  ctx.strokeStyle = '#20504a';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x + 14, y + 36);
  ctx.quadraticCurveTo(x + 34, y + 8, x + 54, y + 26);
  ctx.quadraticCurveTo(x + 74, y + 42, x + 102, y + 16);
  ctx.moveTo(x + 14, y + 14);
  ctx.lineTo(x + 102, y + 14);
  ctx.moveTo(x + 58, y + 7);
  ctx.lineTo(x + 58, y + 45);
  ctx.stroke();
  text(ctx, 'ATLAS TABLE', x + 59, y - 14, 14, INK, 700, 'center');
  return { x, y, w: 118, h: 52 };
}
export const ATLAS_POS = () => floorPoint(0.045, 0.30);
export { FLOOR };
