// One-scene geometry: the stealth scene owns the FULL cover width
// and nearly all of its height. No proof panels, no side rail, no
// stacked insets crowd the cone-to-cover relationship; state is
// shown in the scene itself and numbers live only in one slim
// priced strip below.
export const W = 1024;
export const H = 640;
export const FLOOR = { x: 12, y: 64, w: 1000, h: 492 };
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
