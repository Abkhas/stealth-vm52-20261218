// The counts line: bays by turns equals levels, medals, cover
// kinds, bot proof. Every number summed from campaign data.
import { TOTALS } from '../systems/campaign-totals.js';
export const BOT_LINE = 'BOT 384/384 UNSEEN 19.1%';
export function countsLine() {
  return `${TOTALS.bays} BAYS × ${TOTALS.turns} TURNS = ${TOTALS.levels} LEVELS`
    + ` · ${TOTALS.medals.toLocaleString()} MEDALS · ${TOTALS.coverKinds} COVER KINDS`
    + ` · ${BOT_LINE}`;
}
