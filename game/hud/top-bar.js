// Slim top bar: title, level, one headline decision, wary meter.
// Four facts, large type, and then the scene starts immediately.
import { W, CREAM } from '../world/floor-plan.js';
import { text } from './canvas-kit.js';
import { drawHeadline } from './headline-pill.js';
import { drawWaryMeter } from './wary-meter.js';
import { TOTALS } from '../systems/campaign-totals.js';
export function drawTopBar(ctx, level, wary, headline) {
  ctx.fillStyle = '#17352f';
  ctx.fillRect(0, 0, W, 56);
  text(ctx, 'THE LANTERN TRAMS', 16, 20, 25, CREAM);
  text(ctx, `Level ${level.number}/${TOTALS.levels} · ${level.bay.name}`,
    16, 44, 14.5, '#bcd8d2', 700);
  drawHeadline(ctx, headline);
  drawWaryMeter(ctx, wary);
}
