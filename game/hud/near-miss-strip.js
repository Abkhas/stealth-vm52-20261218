// Near-miss strip along the scene foot, large type: who hunts
// where, and wary cooling by printed numbers. Recovery, stated.
import { FLOOR } from '../world/floor-plan.js';
import { fillRR, text } from './canvas-kit.js';
import { recoveryCurve } from '../systems/wary-cooling.js';
export function drawNearMissStrip(ctx, line) {
  fillRR(ctx, FLOOR.x + 10, FLOOR.y + FLOOR.h - 44, FLOOR.w - 20, 36, 9,
    'rgba(23,53,47,0.96)');
  const curve = recoveryCurve();
  text(ctx, line || `NEAR MISS — wary cools ${curve.from}% → ${curve.to}% `
    + `in ${curve.seconds}s`,
  FLOOR.x + FLOOR.w / 2, FLOOR.y + FLOOR.h - 26, 18.5, '#f7ecd2', 700,
  'center');
}
