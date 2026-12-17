// The exit is a big signed door with light spill and a brass
// handle, never a green slab: out is readable at thumbnail size.
import { GOLD } from './floor-plan.js';
import { fillRR, pill } from '../hud/canvas-kit.js';
import { drawLightSpill } from '../fx/light-spill.js';
export function drawExit(ctx, x, y) {
  drawLightSpill(ctx, x - 40, y - 62, 140, 138);
  fillRR(ctx, x - 42, y - 64, 84, 128, 10, '#0f3d24');
  fillRR(ctx, x - 33, y - 55, 66, 110, 8, '#1d7a44');
  fillRR(ctx, x - 23, y - 45, 46, 40, 5, '#ffe9a8');
  ctx.beginPath();
  ctx.arc(x + 20, y + 10, 7, 0, Math.PI * 2);
  ctx.fillStyle = GOLD;
  ctx.fill();
  ctx.strokeStyle = '#5e3208';
  ctx.lineWidth = 2;
  ctx.stroke();
  pill(ctx, 'EXIT →', x, y - 88, 23, '#1d7a44', '#ffffff', 'center');
}
