// Campaign totals summed from data, never typed twice: bays,
// turns, levels, medals, cover kinds, hides, shifts, timetable dollars.
// The cover counts line and the verify tool read the same sums.
import { BAYS } from '../levels/bays.js';
import { LEVELS } from '../levels/levels.js';
import { TRAM_TURNS } from '../world/tram-turns.js';
import { COVER_KINDS } from '../world/cover-kinds.js';
export const TOTALS = {
  bays: BAYS.length,
  turns: TRAM_TURNS.length,
  levels: LEVELS.length,
  medals: LEVELS.reduce((sum, level) => sum + level.medals, 0),
  coverKinds: COVER_KINDS.length,
  hides: BAYS.reduce((sum, bay) => sum + bay.hides, 0) * TRAM_TURNS.length,
  shifts: BAYS.reduce((sum, bay) => sum + bay.shifts, 0) * TRAM_TURNS.length,
  timetableDollars: BAYS.reduce((sum, bay) => sum + bay.timetableDollars, 0)
    * TRAM_TURNS.length,
};
