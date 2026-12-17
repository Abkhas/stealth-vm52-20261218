// Level lookup with clamping, so retry and next-level keys can
// never walk off the end of the campaign.
import { LEVELS } from './levels.js';
export function levelAt(number) {
  const clamped = Math.max(1, Math.min(LEVELS.length, number));
  return LEVELS[clamped - 1];
}
