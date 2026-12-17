// Soft drop shadows ground every big shape on the warm floor:
// trams, tables, guards and cat share one light direction.
export function drawShadow(ctx, x, y, w, h, r = 8) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
  ctx.fillStyle = 'rgba(60,40,20,0.30)';
  ctx.fill();
}
export function drawGroundShadow(ctx, x, y, rx) {
  ctx.beginPath();
  ctx.ellipse(x, y, rx, rx * 0.3, 0, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(60,40,20,0.30)';
  ctx.fill();
}
