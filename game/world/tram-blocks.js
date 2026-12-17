// Tram blocks: eight large lantern trams on turning bays. They block
// movement, block sight, and visibly clip the vision cones, so cover
// reads as geography, not decoration. Positions shift as trams turn.
import { FLOOR } from './floor-plan.js';
import { fillRR } from '../hud/canvas-kit.js';
export function tramBlocks(turn) {
  const shift = turn.tramShift * 13;
  const raw = [
    [0.05, 0.09, 0.21, 0.10], [0.35, 0.09, 0.21, 0.10],
    [0.65, 0.09, 0.21, 0.10], [0.05, 0.43, 0.21, 0.10],
    [0.65, 0.43, 0.21, 0.10], [0.05, 0.77, 0.21, 0.10],
    [0.35, 0.77, 0.21, 0.10], [0.65, 0.77, 0.21, 0.10],
  ];
  return raw.map(([fx, fy, fw, fh], i) => ({
    x: FLOOR.x + fx * FLOOR.w + (i % 2 ? shift : -shift),
    y: FLOOR.y + fy * FLOOR.h,
    w: fw * FLOOR.w,
    h: fh * FLOOR.h,
    kind: i,
  }));
}
export function insideBlock(blocks, x, y, pad = 0) {
  return blocks.some((b) => x >= b.x - pad && x <= b.x + b.w + pad
    && y >= b.y - pad && y <= b.y + b.h + pad);
}
export function sightBlocked(blocks, x1, y1, x2, y2) {
  const steps = 28;
  for (let i = 2; i < steps - 1; i++) {
    const t = i / steps;
    if (insideBlock(blocks, x1 + (x2 - x1) * t, y1 + (y2 - y1) * t)) {
      return true;
    }
  }
  return false;
}
const LIVERY = ['#0b7a68', '#b57708', '#274690', '#7a1f2b', '#20504a', '#8a4b2a'];
const SKIN = ['#f2c49b', '#c98a5e', '#8a5a3b', '#e8b48c'];
export function drawTram(ctx, b) {
  // One inhabited tram car: livery body, lit windows with passenger
  // heads inside, roof lantern, wheels on the track groove below.
  fillRR(ctx, b.x, b.y + 7, b.w, b.h, 9, 'rgba(40,50,60,0.35)');
  fillRR(ctx, b.x, b.y, b.w, b.h, 9, LIVERY[b.kind % LIVERY.length]);
  fillRR(ctx, b.x, b.y, b.w, 10, 6, '#f7ecd2');
  const winW = 30;
  for (let x = b.x + 9, i = 0; x < b.x + b.w - 34; x += winW + 7, i++) {
    fillRR(ctx, x, b.y + 15, winW, b.h - 26, 4, '#ffe9a8');
    ctx.beginPath();
    ctx.arc(x + winW / 2, b.y + b.h - 20, 7, 0, Math.PI * 2);
    ctx.fillStyle = SKIN[(i + b.kind) % SKIN.length];
    ctx.fill();
    ctx.fillStyle = 'rgba(29,39,51,0.85)';
    ctx.fillRect(x + winW / 2 - 8, b.y + b.h - 14, 16, 5);
  }
  ctx.fillStyle = '#1d2733';
  for (const fx of [0.18, 0.82]) {
    ctx.beginPath();
    ctx.arc(b.x + b.w * fx, b.y + b.h + 3, 7, 0, Math.PI * 2);
    ctx.fill();
  }
  // Pantograph to the overhead wire and a route-number disc, so a
  // tram never reads as a bus at thumbnail size.
  ctx.strokeStyle = '#1d2733';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(b.x + b.w * 0.38, b.y);
  ctx.lineTo(b.x + b.w / 2, b.y - 13);
  ctx.lineTo(b.x + b.w * 0.62, b.y);
  ctx.moveTo(b.x + b.w * 0.40, b.y - 13);
  ctx.lineTo(b.x + b.w * 0.60, b.y - 13);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(b.x + b.w - 14, b.y + 12, 10, 0, Math.PI * 2);
  ctx.fillStyle = '#f7ecd2';
  ctx.fill();
  ctx.strokeStyle = '#14100c';
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.fillStyle = '#1d2733';
  ctx.font = '700 13px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(String(b.kind + 1), b.x + b.w - 14, b.y + 17);
  ctx.beginPath();
  ctx.arc(b.x + b.w / 2, b.y - 3, 6, 0, Math.PI * 2);
  ctx.fillStyle = '#e9a13b';
  ctx.fill();
  ctx.strokeStyle = '#14100c';
  ctx.lineWidth = 3;
  ctx.strokeRect(b.x + 1, b.y + 1, b.w - 2, b.h - 2);
}
