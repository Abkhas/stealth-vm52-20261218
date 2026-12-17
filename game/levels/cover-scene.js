// Shot 1, the one-frame cover: near miss at level 164. Maud wary
// 76% and losing interest, her solid cone clipped by the trams
// and flaring at the cat ringed in the teal shadow, timetable and EXIT
// in the same frame, alert icons and the near-miss flash in-scene.
import { FLOOR } from '../world/floor-plan.js';
import { TRAM_TURNS } from '../world/tram-turns.js';
import { levelAt } from './level-at.js';
import { stagedGuards } from './staged-guards.js';
import { drawBayScene } from './bay-scene.js';
import { footfallState } from '../systems/footfall-noise.js';
export function coverState() {
  const guards = stagedGuards(null, {
    maud: { remembers: true, state: 'losing interest' },
  });
  const cat = [FLOOR.x + FLOOR.w * 0.485, FLOOR.y + FLOOR.h * 0.71];
  return {
    level: levelAt(164),
    wary: 76,
    turn: TRAM_TURNS[3],
    nextName: TRAM_TURNS[4].name,
    turnIn: 3.4,
    guards,
    cat,
    catLabel: 'YOU · in tram shadow',
    headline: 'SLIP IN 2.6s — or lose the $1,080 Timetable',
    footfall: footfallState({ moving: true, dashing: false, onRubberMat: true }),
    onRubberMat: true,
    flareGuard: guards[0],
    speech: {
      x: guards[0].px - 30, y: guards[0].py - 112,
      line: "Who's by the departures?",
    },
    strip: 'NEAR MISS → WARY 76% · Maud hunts the wrong track · cools to 18% in 6s',
  };
}
export function drawCoverScene(ctx) {
  drawBayScene(ctx, coverState());
}
