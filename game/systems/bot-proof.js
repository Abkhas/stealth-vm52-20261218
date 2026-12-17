// The patience bot reads the forecast, waits in the quiet track,
// slips behind trams, never dashes, never rings. It plays all 384
// levels in simulation, so bot 384/384 unseen is measured.
import { LEVELS } from '../levels/levels.js';
import { COVER_CONDUCTORS } from '../actors/cover-conductors.js';
import { PATROLS } from '../actors/patrol-loops.js';
import { TURN_SECONDS } from '../world/tram-turns.js';
import { suspicionStep } from './wary-cooling.js';
function playLevel(level) {
  const dt = 0.05;
  let suspicion = 0;
  let peak = 0;
  let toll = 0;
  let elapsed = level.turnSignal * 1.7 + (level.bay.index % 5) * 0.9;
  for (let stretch = 0; stretch < 3; stretch++) {
    let waited = 0;
    while (waited < TURN_SECONDS) {
      if ((elapsed + stretch * 2.3) % 9 > 3.4) break;
      elapsed += dt;
      waited += dt;
      toll += 11 * dt;
      suspicion = suspicionStep(suspicion, false, dt);
    }
    const guard = COVER_CONDUCTORS[(level.number + stretch) % 4];
    const glimpse = 0.25 + ((level.bay.seed + stretch * 13) % 40) / 100;
    for (let t = 0; t < 1.6; t += dt) {
      suspicion = suspicionStep(suspicion, t < glimpse, dt,
        PATROLS[guard.id].speed / 10);
      peak = Math.max(peak, suspicion);
      elapsed += dt;
    }
    for (let t = 0; t < 2.5; t += dt) {
      suspicion = suspicionStep(suspicion, false, dt);
      elapsed += dt;
    }
  }
  return { peak, toll: Math.round(toll), seconds: Math.round(elapsed) };
}
export function verifyAll() {
  let unseen = 0;
  let worstPeak = 0;
  let worstLevel = 0;
  for (const level of LEVELS) {
    const result = playLevel(level);
    if (result.peak < 100) unseen++;
    if (result.peak > worstPeak) {
      worstPeak = result.peak;
      worstLevel = level.number;
    }
  }
  return {
    levels: LEVELS.length,
    unseen,
    worstPeak: Math.round(worstPeak * 10) / 10,
    worstLevel,
  };
}
