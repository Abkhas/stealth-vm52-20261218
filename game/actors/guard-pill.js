// Two tramed pills under each big guard: name and wary percent
// large, then state and its timer. Suspicion is a named person with
// a readable state, not a hidden bar or a roster rail.
import { INK } from '../world/floor-plan.js';
import { pill } from '../hud/canvas-kit.js';
export function drawGuardPill(ctx, g) {
  const dx = { maud: 72, priya: -26, otto: 0, silas: 0 }[g.id] || 0;
  pill(ctx, `${g.name} ${g.wary}%`, g.px + dx, g.py + 82, 19,
    '#ffffff', INK, 'center');
  const bottom = g.py > 380;
  const stateX = bottom ? g.px + (g.id === 'otto' ? 122 : -98) : g.px + dx;
  const stateY = bottom ? g.py - 28 : g.py + 112;
  pill(ctx, `WARY · ${g.state} ${g.timer.toFixed(1)}s`, stateX, stateY, 15.5,
    g.coat, '#ffffff', 'center');
}
