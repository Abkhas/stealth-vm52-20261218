// Hats are identity at thumbnail size: tall, flat, gold scarf, cap.
// Drawn large with a dark outline so each guard is one clear shape
// against the warm floor even when the sheet shrinks.
import { GOLD } from '../world/floor-plan.js';
export function drawHat(ctx, g, x, y) {
  ctx.fillStyle = g.coat;
  ctx.strokeStyle = '#14100c';
  ctx.lineWidth = 3;
  if (g.hat === 'tall') {
    ctx.fillRect(x - 14, y - 72, 28, 32);
    ctx.strokeRect(x - 14, y - 72, 28, 32);
    ctx.fillRect(x - 24, y - 44, 48, 8);
    ctx.strokeRect(x - 24, y - 44, 48, 8);
  } else if (g.hat === 'flat') {
    ctx.beginPath();
    ctx.roundRect(x - 23, y - 48, 46, 12, 5);
    ctx.fill();
    ctx.stroke();
  } else if (g.hat === 'scarf') {
    ctx.beginPath();
    ctx.arc(x, y - 30, 21, Math.PI, Math.PI * 2);
    ctx.fillStyle = GOLD;
    ctx.fill();
    ctx.stroke();
    ctx.fillRect(x + 14, y - 32, 11, 34);
    ctx.strokeRect(x + 14, y - 32, 11, 34);
  } else {
    ctx.beginPath();
    ctx.arc(x, y - 30, 20, Math.PI, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillRect(x + 6, y - 38, 27, 8);
    ctx.strokeRect(x + 6, y - 38, 27, 8);
  }
}
