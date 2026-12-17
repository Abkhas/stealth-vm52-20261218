// Three small proof insets beside the one large scene. Each is a
// distinct moment with one big shape, one short verb and one
// number: seen-and-hidden recovery, the priced throwable, and the
// unseen exit the patience bot proves on every level. No dense
// panel text; these must survive the judge shrink as shapes.
import { PROOFS, INK, TEAL, RED, GOLD } from '../world/floor-plan.js';
import { fillRR, text } from './canvas-kit.js';

export const DEFAULT_PROOFS = [
  { kind: 'hide', top: 'NEAR MISS', big: '76% → 18%', sub: 'hide · wary cools', bg: '#7a1f2b' },
  { kind: 'toss', top: 'TOSS TOKEN', big: '-$25', sub: 'clatter draws Maud', bg: '#8a5a10' },
  { kind: 'exit', top: 'EXIT UNSEEN', big: 'S · 384/384', sub: 'bot proof · 19.1%', bg: '#0f5132' },
];

function icon(ctx, kind, cx, cy) {
  if (kind === 'hide') {
    ctx.beginPath();
    ctx.moveTo(cx - 34, cy + 22);
    ctx.lineTo(cx + 38, cy - 26);
    ctx.lineTo(cx + 38, cy + 26);
    ctx.closePath();
    ctx.fillStyle = RED;
    ctx.fill();
    ctx.beginPath();
    ctx.arc(cx - 38, cy + 22, 15, 0, Math.PI * 2);
    ctx.fillStyle = TEAL;
    ctx.fill();
    ctx.lineWidth = 4;
    ctx.strokeStyle = '#ffffff';
    ctx.stroke();
  } else if (kind === 'toss') {
    for (const r of [30, 19]) {
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.strokeStyle = RED;
      ctx.lineWidth = 5;
      ctx.stroke();
    }
    ctx.beginPath();
    ctx.arc(cx, cy, 10, 0, Math.PI * 2);
    ctx.fillStyle = GOLD;
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = '#5e3208';
    ctx.stroke();
  } else {
    fillRR(ctx, cx - 24, cy - 34, 48, 68, 6, '#1d7a44');
    fillRR(ctx, cx - 15, cy - 25, 30, 26, 4, '#ffe9a8');
    ctx.beginPath();
    ctx.arc(cx + 13, cy + 8, 5, 0, Math.PI * 2);
    ctx.fillStyle = GOLD;
    ctx.fill();
  }
}

export function drawProofInsets(ctx, proofs = DEFAULT_PROOFS) {
  const gap = 12;
  const h = (PROOFS.h - gap * 2) / 3;
  proofs.forEach((proof, i) => {
    const y = PROOFS.y + i * (h + gap);
    fillRR(ctx, PROOFS.x, y, PROOFS.w, h, 14, proof.bg);
    fillRR(ctx, PROOFS.x + 8, y + 8, PROOFS.w - 16, h - 16, 10,
      'rgba(255,250,238,0.96)');
    icon(ctx, proof.kind, PROOFS.x + PROOFS.w / 2, y + 44);
    text(ctx, proof.top, PROOFS.x + PROOFS.w / 2, y + 92, 19,
      INK, 700, 'center');
    text(ctx, proof.big, PROOFS.x + PROOFS.w / 2, y + 118, 25,
      proof.bg, 700, 'center');
    text(ctx, proof.sub, PROOFS.x + PROOFS.w / 2, y + 141, 14,
      '#5a6a72', 700, 'center');
  });
}
