// The steal object: the $1,080 Brass Timetable on its kiosk,
// glowing with a price tag. Loot is a place and a number.
import { GOLD, TIMETABLE } from './floor-plan.js';
import { fillRR, pill, text } from '../hud/canvas-kit.js';
import { drawLampGlow } from '../fx/light-spill.js';
export function drawTimetable(ctx, x, y) {
  drawLampGlow(ctx, x, y, 96);
  fillRR(ctx, x - 40, y + 22, 80, 34, 6, '#4a3566');
  fillRR(ctx, x - 38, y - 36, 76, 62, 6, '#8a5a10');
  fillRR(ctx, x - 31, y - 29, 62, 48, 4, '#fff3cf');
  ctx.fillStyle = 'rgba(138,90,16,0.75)';
  for (let i = 0; i < 4; i++) ctx.fillRect(x - 24, y - 20 + i * 11, 48, 4);
  text(ctx, '$', x, y + 14, 30, '#8a5a10', 700, 'center');
  pill(ctx, `STEAL $${TIMETABLE.toLocaleString()}`, x + 6, y + 80, 20,
    GOLD, '#3a2703', 'center');
}
