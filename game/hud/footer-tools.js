// The slim NEXT MOVE strip under the scene: three priced moves in
// one line, counts in the second. This replaces the old rail and
// footer; every price the player commits to is still printed, at a
// size that survives shrinking, and nothing else lives down here.
import { STRIP, CREAM, GOLD, TEAL } from '../world/floor-plan.js';
import { fillRR, text, disc } from './canvas-kit.js';
import { countsLine } from './counts-line.js';
import { TOSS_COST } from '../systems/throwable-lure.js';
import { waitToll } from '../systems/wait-toll.js';

const MOVES = [
  ['1', 'SLIP NOW · seen +0% · keep $1,080'],
  ['2', `WAIT · toll -$${waitToll()}`],
  ['3', `TOSS TOKEN · -$${TOSS_COST} draws Maud`],
];
export function drawFooter(ctx) {
  fillRR(ctx, STRIP.x, STRIP.y, STRIP.w, STRIP.h, 12, '#17352f');
  text(ctx, 'NEXT MOVE', STRIP.x + 16, STRIP.y + 21, 19, GOLD);
  let x = STRIP.x + 150;
  for (const [key, line] of MOVES) {
    disc(ctx, x + 13, STRIP.y + 21, 13, TEAL);
    text(ctx, key, x + 13, STRIP.y + 22, 16, '#ffffff', 700, 'center');
    text(ctx, line, x + 34, STRIP.y + 21, 18, CREAM, 700);
    x += key === '1' ? 336 : key === '2' ? 196 : 318;
  }
  text(ctx, countsLine(), STRIP.x + STRIP.w / 2, STRIP.y + 48, 16.5,
    '#bcd8d2', 700, 'center');
}
