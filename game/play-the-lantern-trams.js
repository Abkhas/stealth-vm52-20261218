// THE LANTERN TRAMS, playable: a cat crosses a dawn tram depot
// while the trams themselves swing on their bays every twelve
// seconds. Shadow trackbed hides, state-coloured cones accuse,
// conductors remember a near miss and patrol the wrong track,
// feet clatter on wet tiles and hush on rubber mats. Every verb
// carries a price printed before it is spent: slipping keeps the
// $1,080 Brass Timetable, waiting tolls it by the second, a tossed
// token spends $25 to move a conductor, the bell spends silence.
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

const canvasEl = document.getElementById('game');
const ctx = canvasEl.getContext('2d');
const shotParam = new URLSearchParams(location.search).get('shot');

// One mutable run-state object; resetLevel rebuilds it per level so
// retry and next-level share exactly one code path.
const run = {
  level: levelAt(165),
  cat: { x: FLOOR.x + 120, y: FLOOR.y + FLOOR.h - 80 },
  guards: [],
  clock: 0,
  wary: 0,
  peakWary: 0,
  tollPaid: 0,
  carrying: false,
  lootValue: TIMETABLE,
  tokensLeft: TOSS_COUNT,
  bellHeld: 0,
  caught: false,
  finished: false,
  held: {},
  tokenLanding: null,
  landingClock: 0,
  notice: 'Slip the shadow track. Lift the timetable. Exit unseen.',
  footfall: null,
  onRubberMat: true,
  turn: null,
};

function resetLevel(number) {
  run.level = levelAt(number);
  run.cat = { x: FLOOR.x + 76, y: FLOOR.y + FLOOR.h - 70 };
  run.guards = COVER_CONDUCTORS.map((person) => {
    const loop = patrolLoop(person.id);
    return {
      ...person,
      px: loop[0][0],
      py: loop[0][1],
      loop,
      target: 1,
      pause: 0,
      remembers: false,
    };
  });
  run.clock = 0;
  run.wary = 0;
  run.peakWary = 0;
  run.tollPaid = 0;
  run.carrying = false;
  run.lootValue = TIMETABLE;
  run.tokensLeft = TOSS_COUNT;
  run.bellHeld = 0;
  run.caught = false;
  run.finished = false;
  run.tokenLanding = null;
  run.notice = `Level ${run.level.number}: ${run.level.bay.name}. `
    + 'Teal shadow hides you; a red cone sees you; mats mask steps.';
}

function closestConductor() {
  let best = run.guards[0];
  for (const person of run.guards) {
    const gap = Math.hypot(person.px - run.cat.x, person.py - run.cat.y);
    const bestGap = Math.hypot(best.px - run.cat.x, best.py - run.cat.y);
    if (gap < bestGap) best = person;
  }
  return best;
}

// The priced throwable: spend $25 of loot, buy three seconds of a
// named conductor looking the wrong way.
function tossToken(targetX, targetY) {
  if (run.tokensLeft <= 0 || run.caught || run.finished) return;
  run.tokensLeft -= 1;
  run.lootValue = Math.max(0, run.lootValue - TOSS_COST);
  run.tokenLanding = [targetX, targetY];
  run.landingClock = 3;
  const drawn = closestConductor();
  drawn.angle = Math.atan2(targetY - drawn.py, targetX - drawn.px);
  drawn.pause = 2.6;
  drawn.state = 'drawn by clatter';
  SOUNDS.clatter();
  run.notice = `Token tossed -$${TOSS_COST}: clatter draws ${drawn.name}. `
    + `${run.tokensLeft} left.`;
}

function moveCat(dt, blocks, turn) {
  const dashing = Boolean(run.held.Shift);
  const pace = (dashing ? 216 : 132) * (run.carrying ? 0.88 : 1);
  let stepX = (run.held.ArrowRight || run.held.d ? 1 : 0)
    - (run.held.ArrowLeft || run.held.a ? 1 : 0);
  let stepY = (run.held.ArrowDown || run.held.s ? 1 : 0)
    - (run.held.ArrowUp || run.held.w ? 1 : 0);
  if (stepX && stepY) { stepX *= 0.71; stepY *= 0.71; }
  const [nextX, nextY] = clampToFloor(
    run.cat.x + stepX * pace * dt, run.cat.y + stepY * pace * dt);
  // Axis-separated collision: slide along a tram, never into it.
  if (!insideBlock(blocks, nextX, run.cat.y, 14)) run.cat.x = nextX;
  if (!insideBlock(blocks, run.cat.x, nextY, 14)) run.cat.y = nextY;
  const moving = Boolean(stepX || stepY);
  run.onRubberMat = onMaskingSurface(turn, run.cat.x, run.cat.y);
  run.footfall = footfallState(
    { moving, dashing, onRubberMat: run.onRubberMat });
  return { moving, dashing };
}

function patrolStep(dt) {
  for (const person of run.guards) {
    if (person.pause > 0) { person.pause -= dt; continue; }
    const [wayX, wayY] = person.loop[person.target];
    const dx = wayX - person.px;
    const dy = wayY - person.py;
    const gap = Math.hypot(dx, dy);
    if (gap < 6) {
      person.target = (person.target + 1) % person.loop.length;
      person.pause = PATROLS[person.id].pause;
    } else {
      person.angle = Math.atan2(dy, dx);
      person.px += (dx / gap) * PATROLS[person.id].speed * dt;
      person.py += (dy / gap) * PATROLS[person.id].speed * dt;
    }
    person.timer = Math.max(0.4, person.timer - dt);
    if (person.timer <= 0.4) person.timer = 2.6;
    if (run.footfall && guardHears(person, run.cat, run.footfall)
      && run.footfall.heard > 0) {
      person.angle = Math.atan2(run.cat.y - person.py, run.cat.x - person.px);
      person.state = 'heard your feet';
    }
  }
}

function suspicionStepForRun(dt, blocks, turn, moving, dashing) {
  const seenNow = anyGuardSees(run.guards, blocks, turn, run.cat);
  const loudness = dashing && moving
    ? PRICES.dashSeenPerSecond : run.footfall.heard / 4;
  const waryBefore = run.wary;
  run.wary = suspicionStep(run.wary, seenNow, dt, loudness);
  run.peakWary = Math.max(run.peakWary, run.wary);
  // Each conductor wears a share of the shared suspicion; Maud, the
  // head conductor, wears all of it and her cone turns deepest red.
  for (const person of run.guards) {
    const share = person.id === 'maud' ? 1 : 0.62;
    person.wary = Math.max(0, Math.min(99, Math.round(run.wary * share)));
  }
  if (seenNow && run.carrying) {
    run.lootValue = handledStep(run.lootValue, true, dt);
  }
  if (crossedNearMiss(waryBefore, run.wary)) {
    const witness = closestConductor();
    rememberNearMiss(witness);
    SOUNDS.nearMiss();
    run.notice = `NEAR MISS — ${witness.name} remembers, route changed. `
      + 'Break sight; wary cools behind the trams.';
  }
  if (run.wary >= 100) {
    run.caught = true;
    SOUNDS.caught();
    run.notice = 'Maud has you by the scarf. Press R to retry.';
  }
}

function lootAndExitStep() {
  const kiosk = [FLOOR.x + FLOOR.w * 0.66, FLOOR.y + FLOOR.h * 0.55];
  const nearKiosk = Math.hypot(run.cat.x - kiosk[0], run.cat.y - kiosk[1]) < 46;
  if (!run.carrying && nearKiosk) {
    run.notice = 'Press E to lift the $1,080 Brass Timetable.';
    if (run.held.e) {
      run.carrying = true;
      SOUNDS.page();
      run.notice = 'Timetable lifted. Hands full, slower. EXIT, unseen.';
    }
  }
  const atExit = run.cat.x > FLOOR.x + FLOOR.w - 88
    && run.cat.y < FLOOR.y + 160;
  if (run.carrying && atExit) {
    run.finished = true;
    SOUNDS.grade();
    const grade = gradeFor({
      peak: run.peakWary,
      seconds: run.clock,
      par: run.level.parSeconds,
      toll: Math.round(run.tollPaid),
      caught: false,
    });
    run.notice = `${grade} — timetable $${Math.round(run.lootValue)}, `
      + `toll -$${Math.round(run.tollPaid)}. Press N for level `
      + `${run.level.number + 1}.`;
  }
}

function step(dt) {
  if (run.caught || run.finished) return;
  if (run.bellHeld > 0) run.bellHeld -= dt;
  else run.clock += dt;
  if (run.landingClock > 0) run.landingClock -= dt;
  run.turn = turnAt(run.clock, run.level.turnSignal);
  const blocks = tramBlocks(run.turn.current);
  const { moving, dashing } = moveCat(dt, blocks, run.turn.current);
  if (run.held[' ']) {
    run.tollPaid += WAIT_TOLL_PER_SECOND * dt;
    run.notice = `Waiting… toll -$${Math.round(run.tollPaid)} and counting.`;
  }
  patrolStep(dt);
  suspicionStepForRun(dt, blocks, run.turn.current, moving, dashing);
  lootAndExitStep();
}

function drawGame() {
  const turn = run.turn || turnAt(run.clock, run.level.turnSignal);
  drawBayScene(ctx, {
    level: run.level,
    wary: run.wary,
    turn: turn.current,
    nextName: turn.next.name,
    turnIn: run.bellHeld > 0 ? run.bellHeld : turn.inSeconds,
    guards: run.guards,
    cat: [run.cat.x, run.cat.y],
    catLabel: run.carrying ? 'YOU · timetable!' : 'YOU',
    headline: 'SLIP IN 2.6s — or lose the $1,080 Timetable',
    footfall: run.footfall
      || footfallState({ moving: false, dashing: false, onRubberMat: true }),
    onRubberMat: run.onRubberMat !== false,
    timetableTaken: run.carrying,
    strip: run.caught || run.finished ? run.notice : null,
  });
  if (run.tokenLanding && run.landingClock > 0) {
    drawArc(ctx, [run.cat.x, run.cat.y], run.tokenLanding);
    drawLanding(ctx, run.tokenLanding[0], run.tokenLanding[1]);
  }
  pill(ctx, run.notice, 512, 540, 15, 'rgba(13,36,32,0.94)',
    '#f7ecd2', 'center');
}

addEventListener('keydown', (event) => {
  run.held[event.key] = true;
  if (event.key === 'r' || event.key === 'R') resetLevel(run.level.number);
  if ((event.key === 'n' || event.key === 'N') && run.finished) {
    resetLevel(run.level.number + 1);
  }
  if ((event.key === 'f' || event.key === 'F') && !run.caught) {
    run.bellHeld = BELL.pauseSeconds;
    run.wary = Math.min(99, run.wary + BELL.seen / 3);
    SOUNDS.bell();
    run.notice = `Bell rung: trams pause ${BELL.pauseSeconds}.0 s, `
      + `seen +${BELL.seen}%, noise ${BELL.noiseTiles}. Run quiet.`;
  }
  if (event.key === 'q' || event.key === 'Q') {
    tossToken(run.cat.x + 190, run.cat.y - 130);
  }
});
addEventListener('keyup', (event) => { run.held[event.key] = false; });
canvasEl.addEventListener('click', (event) => {
  const rect = canvasEl.getBoundingClientRect();
  const clickX = (event.clientX - rect.left) * (1024 / rect.width);
  const clickY = (event.clientY - rect.top) * (640 / rect.height);
  tossToken(clickX, clickY);
});

// Screenshot states are staged scenes of this same game; without a
// shot parameter the depot simply plays.
if (shotParam === '1') drawCoverScene(ctx);
else if (shotParam === '2') drawRecoveryScene(ctx);
else if (shotParam === '3') drawSecondLevelScene(ctx);
else if (shotParam === '4') drawTitleScreen(ctx);
else {
  resetLevel(165);
  let lastFrame = performance.now();
  const frame = (now) => {
    step(Math.min(0.05, (now - lastFrame) / 1000));
    lastFrame = now;
    drawGame();
    requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);
}
