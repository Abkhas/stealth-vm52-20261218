// The thrown token's arc: a dotted flight path of brass dots from
// paw to landing ring, so the lure reads as thrown, not clicked.
export function drawArc(ctx, from, to) {
  const steps = 14;
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const x = from[0] + (to[0] - from[0]) * t;
    const y = from[1] + (to[1] - from[1]) * t - Math.sin(t * Math.PI) * 74;
    ctx.beginPath();
    ctx.arc(x, y, 5, 0, Math.PI * 2);
    ctx.fillStyle = '#e9a13b';
    ctx.fill();
    ctx.strokeStyle = '#5e3208';
    ctx.lineWidth = 2;
    ctx.stroke();
  }
}
