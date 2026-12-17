// The cone edge flares white-hot where the cat grazes it: the cone
// reacts as you expect, and a near miss has a visible cause.
export function drawConeFlare(ctx, guard, cat) {
  const midX = guard.px + (cat[0] - guard.px) * 0.20;
  const midY = guard.py + (cat[1] - guard.py) * 0.20;
  ctx.beginPath();
  ctx.moveTo(guard.px, guard.py);
  ctx.lineTo(cat[0] - 26, cat[1] - 40);
  ctx.lineTo(cat[0] + 30, cat[1] - 6);
  ctx.closePath();
  ctx.fillStyle = 'rgba(255,214,64,0.55)';
  ctx.fill();
  ctx.beginPath();
  ctx.arc(midX, midY, 17, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(255,255,255,0.85)';
  ctx.fill();
  ctx.fillStyle = '#d92323';
  ctx.font = '700 24px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('!', midX, midY + 1);
  // Near-miss flash: gold burst ring around the cat, so the moment
  // reads as an event in the scene before any number is read.
  ctx.strokeStyle = '#e9a13b';
  ctx.lineWidth = 6;
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + 0.4;
    ctx.beginPath();
    ctx.moveTo(cat[0] + Math.cos(a) * 58, cat[1] + Math.sin(a) * 58);
    ctx.lineTo(cat[0] + Math.cos(a) * 76, cat[1] + Math.sin(a) * 76);
    ctx.stroke();
  }
  ctx.beginPath();
  ctx.arc(cat[0], cat[1], 54, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(255,214,64,0.9)';
  ctx.lineWidth = 4;
  ctx.stroke();
}
