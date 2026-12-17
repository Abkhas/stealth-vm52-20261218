// Reading carrels along the south wall with lit lamps: inhabited
// furniture that fills the floor edge and explains the warm light.
import { floorPoint } from './floor-plan.js';
import { fillRR } from '../hud/canvas-kit.js';
import { drawLampGlow } from '../fx/light-spill.js';
export function drawCarrels(ctx) {
  for (const fx of [0.56, 0.70]) {
    const [x, y] = floorPoint(fx, 0.93);
    drawLampGlow(ctx, x + 34, y - 8, 52);
    fillRR(ctx, x, y - 6, 68, 34, 6, '#7a5636');
    fillRR(ctx, x + 8, y, 52, 20, 3, '#f7ecd2');
    ctx.strokeStyle = '#20504a';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(x + 34, y - 4);
    ctx.lineTo(x + 34, y - 22);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(x + 34, y - 27, 9, Math.PI, 0);
    ctx.fillStyle = '#20504a';
    ctx.fill();
  }
}
