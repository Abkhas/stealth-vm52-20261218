// Dawn platform: broad cream paving in two warm tones, track grooves
// between tram rows, a wet-tile band where feet clatter, waiting
// passengers and hanging lanterns so the depot feels inhabited.
// Conductors contrast against it; no empty pale quadrant.
import { FLOOR } from './floor-plan.js';
import { rr, fillRR } from '../hud/canvas-kit.js';
const PASSENGERS = [
  [0.10, 0.30, '#7a1f2b'], [0.88, 0.26, '#274690'], [0.16, 0.62, '#20504a'],
  [0.92, 0.60, '#b57708'], [0.30, 0.94, '#4a3566'], [0.78, 0.94, '#8a4b2a'],
];
export function drawDawnPlatform(ctx) {
  fillRR(ctx, FLOOR.x, FLOOR.y, FLOOR.w, FLOOR.h, 14, '#f0d9ae');
  ctx.save();
  rr(ctx, FLOOR.x, FLOOR.y, FLOOR.w, FLOOR.h, 14);
  ctx.clip();
  for (let j = 0; j < 8; j++) {
    ctx.fillStyle = j % 2 ? '#e8cb97' : '#f4e2ba';
    ctx.fillRect(FLOOR.x, FLOOR.y + j * 57, FLOOR.w, 57);
    ctx.fillStyle = 'rgba(120,90,50,0.30)';
    ctx.fillRect(FLOOR.x, FLOOR.y + j * 57, FLOOR.w, 3);
  }
  // Track grooves under each tram row.
  ctx.fillStyle = 'rgba(70,80,90,0.55)';
  for (const fy of [0.205, 0.545, 0.885]) {
    ctx.fillRect(FLOOR.x, FLOOR.y + FLOOR.h * fy, FLOOR.w, 4);
    ctx.fillRect(FLOOR.x, FLOOR.y + FLOOR.h * fy + 9, FLOOR.w, 4);
  }
  // Wet-tile clatter band across the middle.
  ctx.fillStyle = 'rgba(196,216,224,0.85)';
  ctx.fillRect(FLOOR.x, FLOOR.y + FLOOR.h * 0.56, FLOOR.w, 34);
  ctx.fillStyle = 'rgba(90,110,120,0.5)';
  for (let i = 0; i < 12; i++) {
    ctx.fillRect(FLOOR.x + i * 60, FLOOR.y + FLOOR.h * 0.56, 3, 34);
  }
  // Waiting passengers: small coats, heads, suitcases.
  for (const [fx, fy, coat] of PASSENGERS) {
    const x = FLOOR.x + fx * FLOOR.w;
    const y = FLOOR.y + fy * FLOOR.h;
    ctx.beginPath();
    ctx.ellipse(x, y + 20, 15, 5, 0, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(60,40,20,0.25)';
    ctx.fill();
    fillRR(ctx, x - 11, y - 4, 22, 26, 7, coat);
    ctx.beginPath();
    ctx.arc(x, y - 13, 9, 0, Math.PI * 2);
    ctx.fillStyle = '#e8b48c';
    ctx.fill();
    ctx.strokeStyle = '#14100c';
    ctx.lineWidth = 2;
    ctx.stroke();
    fillRR(ctx, x + 13, y + 6, 14, 16, 3, '#6b4a2a');
  }
  // Hanging lanterns along the top edge.
  for (let i = 0; i < 6; i++) {
    const x = FLOOR.x + 70 + i * 135;
    ctx.strokeStyle = 'rgba(29,39,51,0.6)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(x, FLOOR.y);
    ctx.lineTo(x, FLOOR.y + 16);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(x, FLOOR.y + 23, 8, 0, Math.PI * 2);
    ctx.fillStyle = '#e9a13b';
    ctx.fill();
    ctx.strokeStyle = '#5e3208';
    ctx.stroke();
  }
  ctx.restore();
  ctx.strokeStyle = '#6b4a2a';
  ctx.lineWidth = 4;
  rr(ctx, FLOOR.x, FLOOR.y, FLOOR.w, FLOOR.h, 14);
  ctx.stroke();
}
