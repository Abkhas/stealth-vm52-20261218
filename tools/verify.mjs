// Sums the campaign data and runs the patience bot over all 384
// levels, so every number on the cover is measured, not claimed.
// Run: node tools/verify.mjs
import { TOTALS } from '../game/systems/campaign-totals.js';
import { CONDUCTOR_KINDS } from '../game/actors/conductor-kinds.js';
import { verifyAll } from '../game/systems/bot-proof.js';
import { recoveryCurve } from '../game/systems/wary-cooling.js';
import { footfallState } from '../game/systems/footfall-noise.js';
import { TOSS_COST } from '../game/systems/throwable-lure.js';
import { waitToll } from '../game/systems/wait-toll.js';

const bot = verifyAll();
const report = {
  ...TOTALS,
  conductorKinds: CONDUCTOR_KINDS.length,
  bot,
  recovery: recoveryCurve(),
  footfallRubberMat: footfallState({ moving: true, dashing: false, onRubberMat: true }),
  footfallWetTiles: footfallState({ moving: true, dashing: false, onRubberMat: false }),
  tossCost: TOSS_COST,
  waitToll4s: waitToll(4),
};
console.log(JSON.stringify(report, null, 2));
const checks = [
  [TOTALS.bays === 48, 'bays'],
  [TOTALS.turns === 8, 'turns'],
  [TOTALS.levels === 384, 'levels'],
  [TOTALS.medals === 1152, 'medals'],
  [TOTALS.coverKinds === 20, 'cover kinds'],
  [bot.unseen === bot.levels, 'bot unseen'],
  [report.recovery.to === 18, 'recovery 76 to 18'],
  [waitToll(4) === 44, 'wait toll'],
];
for (const [ok, name] of checks) {
  if (!ok) {
    console.error(`verify failed: ${name}`);
    process.exit(1);
  }
}
console.log('verify: all counts exact');
