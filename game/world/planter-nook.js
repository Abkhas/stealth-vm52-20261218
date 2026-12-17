// Potted fern in the south-west corner: soft cover silhouette,
// one of the twenty cover kinds, sized to matter at shrink.
import { floorPoint } from './floor-plan.js';
import { fillRR } from '../hud/canvas-kit.js';
export function drawFern(ctx) {
  const [x, y] = floorPoint(0.07, 0.93);
  ctx.strokeStyle = '#2e6b34';
  ctx.lineWidth = 6;
  ctx.lineCap = 'round';
  for (const lean of [-26, -12, 2, 16, 28]) {
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + lean, y - 34, x + lean * 1.5, y - 56);
    ctx.stroke();
  }
  fillRR(ctx, x - 20, y - 6, 40, 30, 5, '#a0522d');
  ctx.strokeStyle = '#5e2c14';
  ctx.lineWidth = 3;
  ctx.strokeRect(x - 20, y - 6, 40, 30);
}
