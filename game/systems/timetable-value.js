// A timetable carried through a red cone is handled: its value bleeds
// by the second while exposed, so loot is a priced decision, not a
// flag. Bank it whole at the exit or spend it on tosses and tolls.
import { PRICES } from './priced-moves.js';
export function handledStep(value, seen, dt) {
  if (!seen) return value;
  return Math.max(0, value - PRICES.handledLossPerSecond * dt);
}
export function timetableLine(value, total) {
  return `$${Math.round(value).toLocaleString()} of $${total.toLocaleString()} kept`;
}
