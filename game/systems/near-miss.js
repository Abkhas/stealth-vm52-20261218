// Peaking at 70 to 99 percent is a near miss: the watch goes WARY,
// the guard remembers the wrong track, and hiding cools the number
// back down. Alarm is a state you escape, not a wall.
export const NEAR_MISS_LOW = 70;
export function isNearMiss(peak) {
  return peak >= NEAR_MISS_LOW && peak < 100;
}
export function crossedNearMiss(before, after) {
  return before < NEAR_MISS_LOW && after >= NEAR_MISS_LOW && after < 100;
}
