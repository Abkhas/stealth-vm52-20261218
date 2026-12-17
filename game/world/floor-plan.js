// One-frame geometry: the stealth scene owns about four fifths of
// the cover width and nearly all of its height. Three small proof
// insets sit beside it; one slim priced strip sits below. There is
// no side rail of panels and no economy footer competing with the
// guards, their solid cones, the shadow track, timetable and EXIT.
export const W = 1024;
export const H = 640;
export const FLOOR = { x: 12, y: 64, w: 812, h: 492 };
export const PROOFS = { x: 836, y: 64, w: 176, h: 492 };
export const STRIP = { x: 12, y: 566, w: 1000, h: 62 };
export const INK = '#1d2733';
export const CREAM = '#f7ecd2';
export const TEAL = '#0b7a68';
export const TEAL_DARK = '#07594c';
export const RED = '#d92323';
export const GOLD = '#e9a13b';
export const TIMETABLE = 1080;
export function floorPoint(fx, fy) {
  return [FLOOR.x + fx * FLOOR.w, FLOOR.y + fy * FLOOR.h];
}
export function clampToFloor(x, y, pad = 20) {
  return [
    Math.max(FLOOR.x + pad, Math.min(FLOOR.x + FLOOR.w - pad, x)),
    Math.max(FLOOR.y + pad, Math.min(FLOOR.y + FLOOR.h - pad, y)),
  ];
}
