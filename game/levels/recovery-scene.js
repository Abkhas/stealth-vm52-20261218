// Shot 2, a distinct moment: SEEN, then the priced token lands
// and Maud turns to the clatter while the cat cools in tram shadow.
// No ghost cat; the landing rings and her turned cone say it.
import { FLOOR } from '../world/floor-plan.js';
import { TRAM_TURNS } from '../world/tram-turns.js';
import { levelAt } from './level-at.js';
import { stagedGuards } from './staged-guards.js';
import { drawBayScene } from './bay-scene.js';
import { footfallState } from '../systems/footfall-noise.js';
import { drawArc } from '../fx/arc-trail.js';
import { drawLanding, tossLine } from '../systems/throwable-lure.js';
import { pill } from '../hud/canvas-kit.js';
export function drawRecoveryScene(ctx) {
  const guards = stagedGuards([0.4, -1.2, 2.8, 1.9], {
    maud: { remembers: true, state: 'wrong track', wary: 38 },
    priya: { x: 0.38 },
  });
  const cat = [FLOOR.x + FLOOR.w * 0.53, FLOOR.y + FLOOR.h * 0.70];
  drawBayScene(ctx, {
    level: levelAt(165),
    wary: 38,
    turn: TRAM_TURNS[4],
    nextName: TRAM_TURNS[5].name,
    turnIn: 8.2,
    guards,
    cat,
    catLabel: 'YOU · cooling',
    headline: 'SEEN — toss, hide 6s, wary 76% → 18%',
    footfall: footfallState({ moving: false, dashing: false, onRubberMat: true }),
    onRubberMat: true,
    speech: {
      x: guards[0].px - 30, y: guards[0].py - 112,
      line: 'What clattered over there?',
    },
    strip: 'SEEN → RECOVERY · Maud follows the token, not you',
    proofs: [
      { kind: 'toss', top: 'TOKEN LANDED', big: '-$25', sub: 'Maud turns away', bg: '#8a5a10' },
      { kind: 'hide', top: 'WARY FALLING', big: '76% → 38%', sub: 'cooling to 18%', bg: '#7a1f2b' },
      { kind: 'exit', top: 'THEN EXIT', big: 'UNSEEN S', sub: 'bot 384/384', bg: '#0f5132' },
    ],
  });
  const landing = [FLOOR.x + FLOOR.w * 0.84, FLOOR.y + FLOOR.h * 0.30];
  drawArc(ctx, cat, landing);
  drawLanding(ctx, landing[0], landing[1]);
  pill(ctx, tossLine('Maud'), landing[0] - 78, landing[1] - 58, 18,
    '#d92323', '#ffffff', 'center');
}
