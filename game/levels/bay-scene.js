// Composer for the single depot scene. The whole stealth loop
// lives in one full-width frame: platform and shadow trackbed
// first, state-coloured cones clipped by tram cover, the trams
// themselves with passengers inside, signed EXIT, priced timetable
// kiosk, four named conductors wearing alert icons, the ringed
// cat, its footfall ring, a speech cause, the turn countdown and
// the near-miss strip. Feedback is state drawn in the scene;
// numbers are confined to the slim priced strip underneath.
// Nothing is stacked beside the play field to crowd it.
import { FLOOR, floorPoint } from '../world/floor-plan.js';
import { drawDawnPlatform } from '../world/dawn-platform.js';
import { drawShadowTrackbed } from '../world/shadow-trackbed.js';
import { tramBlocks, drawTram } from '../world/tram-blocks.js';
import { drawExit } from '../world/exit-door.js';
import { drawTimetable } from '../world/timetable-kiosk.js';
import { drawCone } from '../systems/raycast-cones.js';
import { drawConeFlare } from '../systems/cone-flare.js';
import { drawConductor } from '../actors/guard-sprite.js';
import { drawGuardPill } from '../actors/guard-pill.js';
import { drawSpeech } from '../actors/speech-bubble.js';
import { drawCat } from '../actors/cat-thief.js';
import { drawCatLabel } from '../actors/cat-label.js';
import { drawNoiseRing } from '../fx/noise-ring.js';
import { drawTopBar } from '../hud/top-bar.js';
import { drawFooter } from '../hud/footer-tools.js';
import { drawNearMissStrip } from '../hud/near-miss-strip.js';
import { drawCountdown } from '../hud/countdown-pill.js';

export function drawBayScene(ctx, state) {
  // Backdrop, headline bar, then the inhabited platform itself.
  ctx.fillStyle = '#0d2420';
  ctx.fillRect(0, 0, 1024, 640);
  drawTopBar(ctx, state.level, state.wary, state.headline);
  drawDawnPlatform(ctx);
  drawShadowTrackbed(ctx, state.turn);

  // Cones under trams, so cover visibly bites each cone's edge.
  const blocks = tramBlocks(state.turn);
  for (const person of state.guards) drawCone(ctx, person, blocks);
  for (const tram of blocks) drawTram(ctx, tram);

  // Goal furniture: out on the right, loot centre-right.
  drawExit(ctx, FLOOR.x + FLOOR.w - 52, FLOOR.y + 118);
  const kiosk = floorPoint(0.68, 0.58);
  if (!state.timetableTaken) drawTimetable(ctx, kiosk[0], kiosk[1]);

  // People over geography: conductors, then the cat they hunt.
  for (const person of state.guards) drawConductor(ctx, person);
  drawNoiseRing(ctx, state.cat[0], state.cat[1], state.footfall,
    state.onRubberMat);
  drawCat(ctx, state.cat[0], state.cat[1]);

  // State layer last: flare and flash, alert icons, names, speech.
  if (state.flareGuard) drawConeFlare(ctx, state.flareGuard, state.cat);
  for (const person of state.guards) drawGuardPill(ctx, person);
  drawCatLabel(ctx, state.cat[0], state.cat[1], state.catLabel);
  if (state.speech) {
    drawSpeech(ctx, state.speech.x, state.speech.y, state.speech.line);
  }
  drawCountdown(ctx, state.turnIn);
  if (state.strip) drawNearMissStrip(ctx, state.strip);
  drawFooter(ctx);
  return blocks;
}
