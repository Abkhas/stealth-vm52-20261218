// The throwable lure: a brass bookmark-weight token, tossed for
// $25 of the timetable's value. Its clatter draws one named guard to
// the landing ring. Priced, aimed with mouse or Q, never free.
export const TOSS_COST = 25;
export const TOSS_COUNT = 3;
export function tossLine(guardName) {
  return `TOSS -$${TOSS_COST} · clatter draws ${guardName}`;
}
export function drawLanding(ctx, x, y) {
  for (const r of [34, 22, 11]) {
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.strokeStyle = r === 11 ? '#d92323' : 'rgba(217,35,35,0.65)';
    ctx.lineWidth = 4;
    ctx.stroke();
  }
  ctx.beginPath();
  ctx.arc(x, y, 7, 0, Math.PI * 2);
  ctx.fillStyle = '#e9a13b';
  ctx.fill();
  ctx.strokeStyle = '#5e3208';
  ctx.lineWidth = 3;
  ctx.stroke();
}
