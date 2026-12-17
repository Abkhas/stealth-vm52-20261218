// Warm light spilling from the signed exit door and the lantern
// lamps: lighting that shows what is safe and where out is.
export function drawLightSpill(ctx, x, y, w, h) {
  const grad = ctx.createLinearGradient(x, y, x - w, y + h);
  grad.addColorStop(0, 'rgba(255,214,110,0.75)');
  grad.addColorStop(1, 'rgba(255,214,110,0)');
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.lineTo(x - w, y + h * 0.35);
  ctx.lineTo(x - w, y + h);
  ctx.lineTo(x, y + h * 0.72);
  ctx.closePath();
  ctx.fillStyle = grad;
  ctx.fill();
}
export function drawLampGlow(ctx, x, y, r) {
  const grad = ctx.createRadialGradient(x, y, 4, x, y, r);
  grad.addColorStop(0, 'rgba(255,224,150,0.55)');
  grad.addColorStop(1, 'rgba(255,224,150,0)');
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fillStyle = grad;
  ctx.fill();
}
