// The WARY meter in the slim top bar: one word, one bar, one big
// percent, red past the near-miss line. Suspicion is never hidden.
import { RED, GOLD } from '../world/floor-plan.js';
import { fillRR, text } from './canvas-kit.js';
export function drawWaryMeter(ctx, wary) {
  text(ctx, 'WARY', 884, 28, 16, '#f7ecd2');
  fillRR(ctx, 884, 40, 84, 12, 6, '#0d2420');
  fillRR(ctx, 884, 40, 84 * Math.min(1, wary / 100), 12, 6,
    wary >= 70 ? RED : GOLD);
  text(ctx, `${Math.round(wary)}%`, 1006, 28, 26, '#f7ecd2', 700, 'right');
}
