// End-of-level grade: unseen and under par is S, a near miss still
// finishes the level. Recovery is rewarded, not just perfection.
import { NEAR_MISS_LOW } from './near-miss.js';
export function gradeFor({ peak, seconds, par, toll, caught }) {
  if (caught) return 'CAUGHT';
  if (peak < 30 && seconds <= par && toll === 0) return 'S · UNSEEN';
  if (peak < 55 && seconds <= par * 1.3) return 'A · QUIET';
  if (peak < NEAR_MISS_LOW) return 'B · NOTICED';
  return 'C · NEAR MISS';
}
