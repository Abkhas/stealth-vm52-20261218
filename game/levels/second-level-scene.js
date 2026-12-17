// Shot 3, another distinct moment: level 237, trams mid-turn,
// cat caught on wet tiles where footfall clatters and Silas hears.
// Different bay, track, wary numbers and danger than the cover.
import { FLOOR } from '../world/floor-plan.js';
import { TRAM_TURNS } from '../world/tram-turns.js';
import { levelAt } from './level-at.js';
import { stagedGuards } from './staged-guards.js';
import { drawBayScene } from './bay-scene.js';
import { footfallState } from '../systems/footfall-noise.js';
export function drawSecondLevelScene(ctx) {
  const guards = stagedGuards([1.2, 0.3, -2.4, 2.9], {
    maud: { wary: 22, state: 'patrols', timer: 4.1 },
    otto: { wary: 58, state: 'wakes', timer: 0.8 },
    priya: { wary: 9, state: 'checks flags', timer: 3.3 },
    silas: { wary: 64, state: 'remembers', timer: 1.9, remembers: true },
  });
  drawBayScene(ctx, {
    level: levelAt(237),
    wary: 64,
    turn: TRAM_TURNS[6],
    nextName: TRAM_TURNS[7].name,
    turnIn: 1.8,
    guards,
    cat: [FLOOR.x + FLOOR.w * 0.45, FLOOR.y + FLOOR.h * 0.66],
    catLabel: 'YOU · heard!',
    headline: 'TRAMS TURN — cross in 1.8s or pay $44',
    footfall: footfallState({ moving: true, dashing: false, onRubberMat: false }),
    onRubberMat: false,
    flareGuard: guards[3],
    speech: {
      x: guards[3].px - 226, y: guards[3].py - 152,
      line: 'Paws on wet tiles!',
    },
    strip: 'LEVEL 237 · Silas remembers · route changed · WARY 64%',
    proofs: [
      { kind: 'hide', top: 'WET TILES FEET', big: 'HEARD 18', sub: 'rubber mat hushes', bg: '#7a1f2b' },
      { kind: 'toss', top: 'WAIT TOLL', big: '-$44', sub: 'or cross now', bg: '#8a5a10' },
      { kind: 'exit', top: '384 LEVELS', big: '1,152', sub: 'medals · 20 cover', bg: '#0f5132' },
    ],
  });
}
