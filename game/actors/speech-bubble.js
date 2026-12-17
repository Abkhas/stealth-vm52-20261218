// Guard speech gives the cause of a near miss in-scene, large:
// who heard what, where. The question mark is a real glyph.
import { INK } from '../world/floor-plan.js';
import { fillRR, text } from '../hud/canvas-kit.js';
export function drawSpeech(ctx, x, y, line) {
  ctx.font = '700 19px Georgia, serif';
  const w = ctx.measureText(line).width + 44;
  fillRR(ctx, x - w / 2, y - 27, w, 50, 15, '#ffffff');
  ctx.beginPath();
  ctx.moveTo(x - 10, y + 21);
  ctx.lineTo(x + 8, y + 21);
  ctx.lineTo(x - 2, y + 40);
  ctx.closePath();
  ctx.fillStyle = '#ffffff';
  ctx.fill();
  text(ctx, '?', x - w / 2 + 22, y - 1, 30, '#d92323', 700, 'center');
  text(ctx, line, x + 14, y - 1, 19, INK, 700, 'center');
}
