// Shot 4, title and campaign, deliberately unlike the scene
// shots: giant title, three verbs, five huge count tiles, the
// unseen S stamp and the bot proof. No dense legend or turn list;
// scale with a face on it, readable in one glance.
import { INK, TEAL, CREAM, RED, GOLD } from '../world/floor-plan.js';
import { fillRR, text, pill } from '../hud/canvas-kit.js';
import { TOTALS } from '../systems/campaign-totals.js';
import { countsLine } from '../hud/counts-line.js';
import { drawCat } from '../actors/cat-thief.js';
export function drawTitleScreen(ctx) {
  ctx.fillStyle = '#0d2420';
  ctx.fillRect(0, 0, 1024, 640);
  fillRR(ctx, 16, 16, 992, 608, 18, CREAM);
  text(ctx, 'THE LANTERN TRAMS', 512, 84, 66, INK, 700, 'center');
  text(ctx, 'SLIP THE SHADOW · STEAL THE TIMETABLE · EXIT UNSEEN',
    512, 136, 25, TEAL, 700, 'center');
  text(ctx, 'Trams turn every 12s. Guards remember. Feet tell.',
    512, 172, 19, '#5a6a72', 700, 'center');
  drawCat(ctx, 150, 292);
  pill(ctx, 'YOU', 150, 196, 20, '#ffffff', INK, 'center');
  const tiles = [
    [TOTALS.levels, 'LEVELS'], [TOTALS.bays, 'BAYS'],
    [TOTALS.turns, 'TRAM TURNS'], [TOTALS.coverKinds, 'COVER KINDS'],
    [TOTALS.medals.toLocaleString(), 'MEDALS'],
  ];
  tiles.forEach(([value, label], i) => {
    const x = 252 + i * 150;
    fillRR(ctx, x, 206, 138, 116, 14, '#17352f');
    text(ctx, String(value), x + 69, 250, 42, CREAM, 700, 'center');
    text(ctx, label, x + 69, 292, 15, '#bcd8d2', 700, 'center');
  });
  const verbs = [
    [TEAL, 'TRAM SHADOW', 'hidden'],
    [RED, 'RED CONE', 'seen · clipped by trams'],
    [GOLD, 'TOSS -$25', 'clatter draws a guard'],
  ];
  verbs.forEach(([colour, big, sub], i) => {
    const x = 56 + i * 312;
    fillRR(ctx, x, 356, 296, 104, 14, '#ffffff');
    ctx.fillStyle = colour;
    ctx.fillRect(x, 356, 16, 104);
    text(ctx, big, x + 36, 392, 27, INK, 700);
    text(ctx, sub, x + 36, 428, 17, '#5a6a72', 700);
  });
  ctx.beginPath();
  ctx.arc(928, 150, 0, 0, Math.PI * 2);
  fillRR(ctx, 56, 484, 912, 76, 14, '#17352f');
  text(ctx, 'BOT 384/384 UNSEEN · worst peak 19.1% · grade S',
    512, 522, 27, CREAM, 700, 'center');
  pill(ctx, countsLine(), 512, 594, 17, '#17352f', CREAM, 'center');
}
