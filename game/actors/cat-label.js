// The label over the ringed cat states the stealth rule in place:
// where you are, and whether that shadow hides you.
import { INK } from '../world/floor-plan.js';
import { pill } from '../hud/canvas-kit.js';
export function drawCatLabel(ctx, x, y, label) {
  if (label) pill(ctx, label, x - 136, y + 48, 19, '#ffffff', INK, 'center');
}
