// Shared canvas primitives: rounded rects, serif text, pills.
// One job each, imported by every painter so type stays consistent
// and legible when the sheet shrinks to judge size.
export function rr(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
}
export function fillRR(ctx, x, y, w, h, r, colour) {
  rr(ctx, x, y, w, h, r);
  ctx.fillStyle = colour;
  ctx.fill();
}
export function strokeRR(ctx, x, y, w, h, r, colour, width = 3) {
  rr(ctx, x, y, w, h, r);
  ctx.strokeStyle = colour;
  ctx.lineWidth = width;
  ctx.stroke();
}
export function text(ctx, str, x, y, size, colour, weight = 700, align = 'left') {
  ctx.fillStyle = colour;
  ctx.font = `${weight} ${size}px Georgia, 'Times New Roman', serif`;
  ctx.textAlign = align;
  ctx.textBaseline = 'middle';
  ctx.fillText(str, x, y);
}
export function pill(ctx, str, x, y, size, bg, fg, align = 'left') {
  ctx.font = `700 ${size}px Georgia, serif`;
  const w = ctx.measureText(str).width + 24;
  const left = align === 'center' ? x - w / 2 : align === 'right' ? x - w : x;
  fillRR(ctx, left, y - size * 0.88, w, size * 1.76, size * 0.88, bg);
  text(ctx, str, left + w / 2, y + 1, size, fg, 700, 'center');
  return w;
}
export function disc(ctx, x, y, r, colour) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fillStyle = colour;
  ctx.fill();
}
