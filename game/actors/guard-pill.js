// Two tramed pills under each big guard: name and wary percent
// large, then state and its timer. Suspicion is a named person with
// a readable state, not a hidden bar or a roster rail.
import { INK } from '../world/floor-plan.js';
import { pill } from '../hud/canvas-kit.js';
export function drawGuardPill(ctx, g) {
  // Alert icon over the head: ! near-seen, ? suspicious, Z dozing.
  // State first, numbers second.
  const icon = g.state === 'dozing' ? ['Z', '#0b7a68']
    : g.wary >= 70 ? ['!', '#d92323']
    : g.wary >= 30 ? ['?', '#e86018'] : null;
  if (icon) {
    ctx.beginPath();
    ctx.arc(g.px + 34, g.py - 62, 17, 0, Math.PI * 2);
    ctx.fillStyle = icon[1];
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = '#ffffff';
    ctx.stroke();
    ctx.fillStyle = '#ffffff';
    ctx.font = '700 22px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(icon[0], g.px + 34, g.py - 61);
  }
  const dx = { maud: 72, priya: -26, otto: 0, silas: 0 }[g.id] || 0;
  pill(ctx, `${g.name} ${g.wary}%`, g.px + dx, g.py + 82, 19,
    '#ffffff', INK, 'center');
  const bottom = g.py > 380;
  const stateX = bottom ? g.px + (g.id === 'otto' ? 122 : -98) : g.px + dx;
  const stateY = bottom ? g.py - 28 : g.py + 112;
  pill(ctx, `WARY · ${g.state} ${g.timer.toFixed(1)}s`, stateX, stateY, 15.5,
    g.coat, '#ffffff', 'center');
}
