// Staged guard placement for the screenshot scenes: the cover four
// at their printed posts, optionally re-angled per shot so each
// screenshot is a distinct live state, never a duplicate cover.
import { FLOOR } from '../world/floor-plan.js';
import { COVER_CONDUCTORS } from '../actors/cover-conductors.js';
export function stagedGuards(angles, overrides = {}) {
  return COVER_CONDUCTORS.map((g, i) => {
    const merged = { ...g, ...(overrides[g.id] || {}) };
    return {
    ...merged,
    px: FLOOR.x + merged.x * FLOOR.w,
    py: FLOOR.y + merged.y * FLOOR.h,
    angle: angles ? angles[i] : g.angle,
    };
  });
}
