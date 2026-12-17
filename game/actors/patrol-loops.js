// Patrol loops are rectangles a player can memorise. Speed, pause,
// cone reach and spread differ per conductor: Maud is fast and
// patient, Otto slow and sleepy, so routes reward patience.
import { FLOOR } from '../world/floor-plan.js';
export const PATROLS = {
  maud: { speed: 34, pause: 1.8, cone: 150, spread: 0.52 },
  otto: { speed: 20, pause: 3.2, cone: 122, spread: 0.48 },
  priya: { speed: 27, pause: 2.2, cone: 132, spread: 0.50 },
  silas: { speed: 30, pause: 1.4, cone: 140, spread: 0.50 },
};
const LOOPS = {
  maud: [[0.58, 0.22], [0.88, 0.22], [0.88, 0.48], [0.58, 0.48]],
  otto: [[0.12, 0.60], [0.38, 0.60], [0.38, 0.86], [0.12, 0.86]],
  priya: [[0.28, 0.14], [0.52, 0.14], [0.52, 0.38], [0.28, 0.38]],
  silas: [[0.66, 0.58], [0.92, 0.58], [0.92, 0.88], [0.66, 0.88]],
};
export function patrolLoop(id) {
  return LOOPS[id].map(([fx, fy]) => [FLOOR.x + fx * FLOOR.w, FLOOR.y + fy * FLOOR.h]);
}
// The remembered route: after a near miss the guard walks the loop
// shifted one track over, hunting where the cat was, not where it is.
export function rememberedLoop(id) {
  return patrolLoop(id).map(([x, y]) => [x - 64, y + 36]);
}
