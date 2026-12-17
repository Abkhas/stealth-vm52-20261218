// Detection you can recover from. Wary rises inside a cone, faster
// when you dash, and cools at a measured rate while hidden:
// 76 percent to 18 percent in six seconds, never instant fail.
export const COOL_PER_SECOND = 29 / 3;
export function suspicionStep(state, seen, dt, loud = 0) {
  if (seen) return Math.min(100, state + (26 + loud) * dt);
  return Math.max(0, state - COOL_PER_SECOND * dt);
}
export function recoveryCurve(from = 76, seconds = 6) {
  let value = from;
  for (let t = 0; t < seconds; t += 0.05) {
    value = suspicionStep(value, false, 0.05);
  }
  return { from, to: Math.round(value), seconds };
}
