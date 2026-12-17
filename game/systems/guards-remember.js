// The one new verb: guards remember. After a near miss the guard
// changes route and patrols the track where the cat was glimpsed,
// so recovery is real but the bay is never quite the same again.
import { rememberedLoop } from '../actors/patrol-loops.js';
export function rememberNearMiss(guard) {
  guard.remembers = true;
  guard.state = 'remembers · route changed';
  guard.loop = rememberedLoop(guard.id);
  guard.target = 0;
  return guard;
}
export function rememberLine(guard) {
  return guard.remembers
    ? `${guard.name.split(' ')[0]} remembers · route changed`
    : `${guard.name.split(' ')[0]} has not seen you`;
}
