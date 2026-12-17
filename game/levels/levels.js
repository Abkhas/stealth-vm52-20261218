// Levels: every bay under every tram turn, 48 x 8 = 384. Three
// medals a level: unseen, under par, timetable kept whole.
import { BAYS } from './bays.js';
import { TRAM_TURNS } from '../world/tram-turns.js';
export const LEVELS = [];
for (const bay of BAYS) {
  for (let turn = 0; turn < TRAM_TURNS.length; turn++) {
    LEVELS.push({
      number: bay.index * TRAM_TURNS.length + turn + 1,
      bay,
      turn: TRAM_TURNS[turn],
      turnSignal: turn,
      medals: 3,
      parSeconds: 46 + ((bay.index + turn * 3) % 18),
    });
  }
}
