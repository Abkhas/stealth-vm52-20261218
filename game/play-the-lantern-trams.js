// THE LANTERN TRAMS — tram depot stealth where the trams are the
// second hazard. Teal track hides you, solid red cones are clipped
// by trams, guards remember a near miss and change route, feet
// clatter on wet tiles and hush on rubber mat, and every move is priced:
// slip keeps the $1,080 timetable, waiting tolls it, tossing the token
// spends $25 to move a guard, the bell spends silence itself.
import { FLOOR, TIMETABLE, clampToFloor } from './world/floor-plan.js';
import { turnAt } from './world/tram-turns.js';
import { tramBlocks, insideBlock } from './world/tram-blocks.js';
import { levelAt } from './levels/level-at.js';
import { COVER_CONDUCTORS } from './actors/cover-conductors.js';
import { PATROLS, patrolLoop } from './actors/patrol-loops.js';
import { anyGuardSees } from './systems/detection.js';
import { suspicionStep } from './systems/wary-cooling.js';
import { crossedNearMiss } from './systems/near-miss.js';
import { rememberNearMiss } from './systems/guards-remember.js';
import { footfallState, guardHears } from './systems/footfall-noise.js';
import { onMaskingSurface } from './systems/masking-surfaces.js';
import { TOSS_COST, TOSS_COUNT, drawLanding } from './systems/throwable-lure.js';
import { BELL } from './systems/return-bell.js';
import { PRICES } from './systems/priced-moves.js';
import { WAIT_TOLL_PER_SECOND } from './systems/wait-toll.js';
import { handledStep } from './systems/timetable-value.js';
import { gradeFor } from './systems/grade.js';
import { SOUNDS } from './audio/synthesized-audio.js';
import { drawBayScene } from './levels/bay-scene.js';
import { drawCoverScene } from './levels/cover-scene.js';
import { drawRecoveryScene } from './levels/recovery-scene.js';
import { drawSecondLevelScene } from './levels/second-level-scene.js';
import { drawTitleScreen } from './levels/title-screen.js';
import { drawArc } from './fx/arc-trail.js';
import { pill } from './hud/canvas-kit.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const shot = new URLSearchParams(location.search).get('shot');

const game = {
  level: levelAt(165),
  cat: { x: FLOOR.x + 120, y: FLOOR.y + FLOOR.h - 80 },
  guards: [],
  elapsed: 0,
  wary: 0,
  peak: 0,
  toll: 0,
  timetable: false,
  timetableValue: TIMETABLE,
  tosses: TOSS_COUNT,
  bellPause: 0,
  caught: false,
  done: false,
  keys: {},
  landing: null,
  landingT: 0,
  message: 'Slip the quiet track. Lift the timetable. Reach EXIT unseen.',
};

function resetLevel(number) {
  game.level = levelAt(number);
  game.cat = { x: FLOOR.x + 76, y: FLOOR.y + FLOOR.h - 70 };
  game.guards = COVER_CONDUCTORS.map((g) => {
    const loop = patrolLoop(g.id);
    return {
      ...g, px: loop[0][0], py: loop[0][1], loop,
      target: 1, pause: 0, remembers: false,
    };
  });
  game.elapsed = 0;
  game.wary = 0;
  game.peak = 0;
  game.toll = 0;
  game.timetable = false;
  game.timetableValue = TIMETABLE;
  game.tosses = TOSS_COUNT;
  game.bellPause = 0;
  game.caught = false;
  game.done = false;
  game.landing = null;
  game.message = `Level ${game.level.number}: ${game.level.bay.name}. `
    + 'Teal track hides you; red cone sees you; rubber mat masks steps.';
}

function nearestGuard() {
  return game.guards.reduce((a, b) => (
    Math.hypot(a.px - game.cat.x, a.py - game.cat.y)
      < Math.hypot(b.px - game.cat.x, b.py - game.cat.y) ? a : b));
}

function tossToken(tx, ty) {
  if (game.tosses <= 0 || game.caught || game.done) return;
  game.tosses--;
  game.timetableValue = Math.max(0, game.timetableValue - TOSS_COST);
  game.landing = [tx, ty];
  game.landingT = 3;
  const guard = nearestGuard();
  guard.angle = Math.atan2(ty - guard.py, tx - guard.px);
  guard.pause = 2.6;
  guard.state = 'drawn by clatter';
  SOUNDS.clatter();
  game.message = `Token tossed -$${TOSS_COST}: clatter draws ${guard.name}. `
    + `${game.tosses} left.`;
}

function step(dt) {
  if (game.caught || game.done) return;
  if (game.bellPause > 0) game.bellPause -= dt;
  else game.elapsed += dt;
  if (game.landingT > 0) game.landingT -= dt;
  const turn = turnAt(game.elapsed, game.level.turnSignal);
  const blocks = tramBlocks(turn.current);

  const dash = Boolean(game.keys.Shift);
  const speed = (dash ? 216 : 132) * (game.timetable ? 0.88 : 1);
  let mx = (game.keys.ArrowRight || game.keys.d ? 1 : 0)
    - (game.keys.ArrowLeft || game.keys.a ? 1 : 0);
  let my = (game.keys.ArrowDown || game.keys.s ? 1 : 0)
    - (game.keys.ArrowUp || game.keys.w ? 1 : 0);
  if (mx && my) { mx *= 0.71; my *= 0.71; }
  const [nx, ny] = clampToFloor(
    game.cat.x + mx * speed * dt, game.cat.y + my * speed * dt);
  if (!insideBlock(blocks, nx, game.cat.y, 14)) game.cat.x = nx;
  if (!insideBlock(blocks, game.cat.x, ny, 14)) game.cat.y = ny;
  const moving = Boolean(mx || my);
  const onRubberMat = onMaskingSurface(turn.current, game.cat.x, game.cat.y);
  const footfall = footfallState({ moving, dashing: dash, onRubberMat });

  if (game.keys[' ']) {
    game.toll += WAIT_TOLL_PER_SECOND * dt;
    game.message = `Waiting… toll -$${Math.round(game.toll)} and counting.`;
  }

  for (const g of game.guards) {
    if (g.pause > 0) { g.pause -= dt; continue; }
    const [tx, ty] = g.loop[g.target];
    const dx = tx - g.px;
    const dy = ty - g.py;
    const dist = Math.hypot(dx, dy);
    if (dist < 6) {
      g.target = (g.target + 1) % g.loop.length;
      g.pause = PATROLS[g.id].pause;
    } else {
      g.angle = Math.atan2(dy, dx);
      g.px += (dx / dist) * PATROLS[g.id].speed * dt;
      g.py += (dy / dist) * PATROLS[g.id].speed * dt;
    }
    g.timer = Math.max(0.4, g.timer - dt);
    if (g.timer <= 0.4) g.timer = 2.6;
    if (moving && guardHears(g, game.cat, footfall)) {
      g.angle = Math.atan2(game.cat.y - g.py, game.cat.x - g.px);
      g.state = 'heard your feet';
    }
  }

  const seen = anyGuardSees(game.guards, blocks, turn.current, game.cat);
  const loud = dash && moving ? PRICES.dashSeenPerSecond : footfall.heard / 4;
  const before = game.wary;
  game.wary = suspicionStep(game.wary, seen, dt, loud);
  game.peak = Math.max(game.peak, game.wary);
  for (const g of game.guards) {
    g.wary = Math.max(0, Math.min(99, Math.round(
      game.wary * (g.id === 'maud' ? 1 : 0.62))));
  }
  if (seen && game.timetable) {
    game.timetableValue = handledStep(game.timetableValue, true, dt);
  }
  if (crossedNearMiss(before, game.wary)) {
    const guard = nearestGuard();
    rememberNearMiss(guard);
    SOUNDS.nearMiss();
    game.message = `NEAR MISS — ${guard.name} remembers, route changed. `
      + 'Break sight; wary cools behind the trams.';
  }
  if (game.wary >= 100) {
    game.caught = true;
    SOUNDS.caught();
    game.message = 'Maud has you by the scarf. Press R to retry.';
  }

  const timetablePos = [FLOOR.x + FLOOR.w * 0.66, FLOOR.y + FLOOR.h * 0.55];
  if (!game.timetable && Math.hypot(game.cat.x - timetablePos[0],
    game.cat.y - timetablePos[1]) < 46) {
    game.message = 'Press E to lift the $1,080 Brass Timetable.';
    if (game.keys.e) {
      game.timetable = true;
      SOUNDS.page();
      game.message = 'Timetable lifted. Hands full, slower. EXIT, unseen.';
    }
  }
  if (game.timetable && game.cat.x > FLOOR.x + FLOOR.w - 88
    && game.cat.y < FLOOR.y + 160) {
    game.done = true;
    SOUNDS.grade();
    const grade = gradeFor({
      peak: game.peak, seconds: game.elapsed,
      par: game.level.parSeconds, toll: Math.round(game.toll),
      caught: false,
    });
    game.message = `${grade} — timetable $${Math.round(game.timetableValue)}, `
      + `toll -$${Math.round(game.toll)}. Press N for level `
      + `${game.level.number + 1}.`;
  }
  game.footfall = footfall;
  game.onRubberMat = onRubberMat;
  game.turn = turn;
}

function drawGame() {
  const turn = game.turn || turnAt(game.elapsed, game.level.turnSignal);
  drawBayScene(ctx, {
    level: game.level,
    wary: game.wary,
    turn: turn.current,
    nextName: turn.next.name,
    turnIn: game.bellPause > 0 ? game.bellPause : turn.inSeconds,
    guards: game.guards,
    cat: [game.cat.x, game.cat.y],
    catLabel: game.timetable ? 'YOU · timetable!' : 'YOU',
    headline: 'SLIP IN 2.6s — or lose the $1,080 Timetable',
    footfall: game.footfall
      || footfallState({ moving: false, dashing: false, onRubberMat: true }),
    onRubberMat: game.onRubberMat !== false,
    timetableTaken: game.timetable,
    strip: game.caught || game.done ? game.message : null,
  });
  if (game.landing && game.landingT > 0) {
    drawArc(ctx, [game.cat.x, game.cat.y], game.landing);
    drawLanding(ctx, game.landing[0], game.landing[1]);
  }
  pill(ctx, game.message, 418, 540, 15, 'rgba(13,36,32,0.94)',
    '#f7ecd2', 'center');
}

addEventListener('keydown', (event) => {
  game.keys[event.key] = true;
  if (event.key === 'r' || event.key === 'R') resetLevel(game.level.number);
  if ((event.key === 'n' || event.key === 'N') && game.done) {
    resetLevel(game.level.number + 1);
  }
  if ((event.key === 'f' || event.key === 'F') && !game.caught) {
    game.bellPause = BELL.pauseSeconds;
    game.wary = Math.min(99, game.wary + BELL.seen / 3);
    SOUNDS.bell();
    game.message = `Bell rung: trams pause ${BELL.pauseSeconds}.0 s, `
      + `seen +${BELL.seen}%, noise ${BELL.noiseTiles}. Run quiet.`;
  }
  if (event.key === 'q' || event.key === 'Q') {
    tossToken(game.cat.x + 190, game.cat.y - 130);
  }
});
addEventListener('keyup', (event) => { game.keys[event.key] = false; });
canvas.addEventListener('click', (event) => {
  const rect = canvas.getBoundingClientRect();
  const x = (event.clientX - rect.left) * (1024 / rect.width);
  const y = (event.clientY - rect.top) * (640 / rect.height);
  tossToken(x, y);
});

if (shot === '1') drawCoverScene(ctx);
else if (shot === '2') drawRecoveryScene(ctx);
else if (shot === '3') drawSecondLevelScene(ctx);
else if (shot === '4') drawTitleScreen(ctx);
else {
  resetLevel(165);
  let last = performance.now();
  const frame = (now) => {
    step(Math.min(0.05, (now - last) / 1000));
    last = now;
    drawGame();
    requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);
}
