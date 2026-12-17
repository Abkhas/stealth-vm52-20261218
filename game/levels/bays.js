// The 48 tram bays, built from the wing and kind tables.
// Hides, shifts and timetable value are deterministic per bay so the
// campaign totals can be summed and checked, never hand-typed.
import { WINGS, BAY_KINDS, bayName } from '../world/bay-names.js';
export const BAYS = [];
for (let wing = 0; wing < WINGS.length; wing++) {
  for (let kind = 0; kind < BAY_KINDS.length; kind++) {
    const index = wing * BAY_KINDS.length + kind;
    BAYS.push({
      index,
      name: bayName(wing, kind),
      hides: 8 + ((index * 7) % 9),
      shifts: 3 + (index % 4),
      timetableDollars: 720 + index * 15,
      seed: 1000 + index * 37,
    });
  }
}
