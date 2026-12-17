// Fourth screenshot: the title card. Deliberately unlike the
// three scene shots — one giant name, the three verbs of the
// loop, five count tiles big enough to read shrunk, the state
// legend in three plain rows, and the bot's unseen proof as a
// single dark band. Scale with a face on it, nothing dense.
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
  text(ctx, 'Trams turn every 12s. Conductors remember. Feet tell.',
    512, 172, 19, '#5a6a72', 700, 'center');

  // The thief, labelled, beside the campaign arithmetic.
  drawCat(ctx, 150, 292);
  pill(ctx, 'YOU', 150, 196, 20, '#ffffff', INK, 'center');
  const tiles = [
    [TOTALS.levels, 'LEVELS'],
    [TOTALS.bays, 'BAYS'],
    [TOTALS.turns, 'TRAM TURNS'],
    [TOTALS.coverKinds, 'COVER KINDS'],
    [TOTALS.medals.toLocaleString(), 'MEDALS'],
  ];
  tiles.forEach(([value, label], index) => {
    const tileX = 252 + index * 150;
    fillRR(ctx, tileX, 206, 138, 116, 14, '#17352f');
    text(ctx, String(value), tileX + 69, 250, 42, CREAM, 700, 'center');
    text(ctx, label, tileX + 69, 292, 15, '#bcd8d2', 700, 'center');
  });

  // The three states a player reads off the floor, in words.
  const states = [
    [TEAL, 'TRAM SHADOW', 'hidden in the trackbed'],
    [RED, 'STATE CONE', 'amber calm · orange wary · red seen'],
    [GOLD, 'TOSS -$25', 'token clatter draws a conductor'],
  ];
  states.forEach(([colour, big, sub], index) => {
    const cardX = 56 + index * 312;
    fillRR(ctx, cardX, 356, 296, 104, 14, '#ffffff');
    ctx.fillStyle = colour;
    ctx.fillRect(cardX, 356, 16, 104);
    text(ctx, big, cardX + 36, 392, 27, INK, 700);
    text(ctx, sub, cardX + 36, 428, 16, '#5a6a72', 700);
  });

  fillRR(ctx, 56, 484, 912, 76, 14, '#17352f');
  text(ctx, 'BOT 384/384 UNSEEN · worst peak 19.1% · grade S',
    512, 522, 27, CREAM, 700, 'center');
  pill(ctx, countsLine(), 512, 594, 17, '#17352f', CREAM, 'center');
}
