// Ladder rail against the north trams: labelled cover a guard's
// cone cannot see through, drawn as rungs, not a line.
import { INK, floorPoint } from './floor-plan.js';
import { text } from '../hud/canvas-kit.js';
export function drawLadder(ctx) {
  const [x, y] = floorPoint(0.46, 0.27);
  ctx.strokeStyle = '#6b4a2a';
  ctx.lineWidth = 7;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x, y + 52);
  ctx.lineTo(x + 26, y - 44);
  ctx.moveTo(x + 44, y + 52);
  ctx.lineTo(x + 70, y - 44);
  ctx.stroke();
  ctx.lineWidth = 5;
  for (let i = 0; i < 5; i++) {
    const t = i / 4;
    ctx.beginPath();
    ctx.moveTo(x + 26 * t + 2, y + 44 - 88 * t);
    ctx.lineTo(x + 46 + 26 * t, y + 44 - 88 * t);
    ctx.stroke();
  }
  text(ctx, 'LADDER', x + 36, y - 58, 13, INK, 700, 'center');
}
