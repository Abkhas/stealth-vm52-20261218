// The shadow track: one broad solid teal band, 148 px wide, where
// the cat is hidden. No dashed ghost band crosses any cone; the
// countdown pill says when safety slides, the band itself is the
// cover, printed in words along its length.
import { FLOOR, TEAL_DARK } from './floor-plan.js';
import { rr } from '../hud/canvas-kit.js';
export const AISLE_HALF_WIDTH = 74;
export function trackCentreX(turn, y) {
  const t = (y - FLOOR.y) / FLOOR.h;
  return FLOOR.x + (turn.track + (t - 0.5) * 0.20) * FLOOR.w;
}
export function inShadowTrackbed(turn, x, y) {
  return Math.abs(x - trackCentreX(turn, y)) <= AISLE_HALF_WIDTH;
}
export function drawShadowTrackbed(ctx, turn) {
  const top = trackCentreX(turn, FLOOR.y);
  const bottom = trackCentreX(turn, FLOOR.y + FLOOR.h);
  ctx.save();
  rr(ctx, FLOOR.x, FLOOR.y, FLOOR.w, FLOOR.h, 14);
  ctx.clip();
  ctx.beginPath();
  ctx.moveTo(top - AISLE_HALF_WIDTH, FLOOR.y);
  ctx.lineTo(top + AISLE_HALF_WIDTH, FLOOR.y);
  ctx.lineTo(bottom + AISLE_HALF_WIDTH, FLOOR.y + FLOOR.h);
  ctx.lineTo(bottom - AISLE_HALF_WIDTH, FLOOR.y + FLOOR.h);
  ctx.closePath();
  ctx.fillStyle = 'rgba(9,110,92,0.92)';
  ctx.fill();
  ctx.lineWidth = 5;
  ctx.strokeStyle = TEAL_DARK;
  ctx.stroke();
  ctx.strokeStyle = 'rgba(247,236,210,0.30)';
  ctx.lineWidth = 3;
  for (const off of [-46, 0, 46]) {
    ctx.beginPath();
    ctx.moveTo(top + off, FLOOR.y + 8);
    ctx.lineTo(bottom + off, FLOOR.y + FLOOR.h - 8);
    ctx.stroke();
  }
  ctx.restore();
}
