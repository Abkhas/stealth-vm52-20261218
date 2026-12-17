// Reading rugs that mask footfall off the main rubber mat: a second
// quiet surface, drawn deep red so safe footing reads by colour.
import { floorPoint } from './floor-plan.js';
import { fillRR, text } from '../hud/canvas-kit.js';
export function drawRugs(ctx) {
  const [x, y] = floorPoint(0.24, 0.60);
  fillRR(ctx, x, y, 150, 58, 10, '#7a1f2b');
  fillRR(ctx, x + 8, y + 8, 134, 42, 7, '#8f2a38');
  text(ctx, 'rug masks steps', x + 75, y + 29, 14, '#f7ecd2', 700, 'center');
}
