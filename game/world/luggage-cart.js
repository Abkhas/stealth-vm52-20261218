// Book cart: labelled rolling cover near the south trams, books
// upright and wheels down, big enough to hide a cat behind.
import { INK, floorPoint } from './floor-plan.js';
import { fillRR, text } from '../hud/canvas-kit.js';
const SPINES = ['#274690', '#7a1f2b', '#b57708', '#20504a'];
export function drawBookCart(ctx) {
  const [x, y] = floorPoint(0.30, 0.90);
  SPINES.forEach((colour, i) => {
    ctx.fillStyle = colour;
    ctx.fillRect(x + 8 + i * 22, y - 30, 16, 32);
  });
  fillRR(ctx, x, y, 104, 34, 6, '#8a4b2a');
  ctx.strokeStyle = '#3a2410';
  ctx.lineWidth = 3;
  ctx.strokeRect(x, y, 104, 34);
  for (const wx of [x + 18, x + 86]) {
    ctx.beginPath();
    ctx.arc(wx, y + 42, 9, 0, Math.PI * 2);
    ctx.fillStyle = '#3a2410';
    ctx.fill();
  }
  text(ctx, 'BOOK CART', x + 52, y + 17, 14, '#ffffff', 700, 'center');
  text(ctx, 'cover', x + 52, y - 44, 13, INK, 400, 'center');
}
