// One in-scene countdown pill: trams turn in N seconds. The only
// forecast mark on the floor; no dashed ghost crosses a cone.
import { FLOOR, RED } from '../world/floor-plan.js';
import { pill } from './canvas-kit.js';
export function drawCountdown(ctx, turnIn) {
  pill(ctx, `TRAMS TURN IN ${turnIn.toFixed(1)}s`,
    FLOOR.x + FLOOR.w * 0.20, FLOOR.y + 30, 19, RED, '#ffffff', 'center');
}
