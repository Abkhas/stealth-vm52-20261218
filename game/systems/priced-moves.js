// Every next move is priced and the prices talk: slipping keeps
// the timetable, waiting tolls it, tossing spends it to move a guard.
// There is no free safe move; the rail prints all three prices.
import { BELL, bellLine } from './return-bell.js';
import { waitToll } from './wait-toll.js';
import { TOSS_COST } from './throwable-lure.js';
export const PRICES = {
  slipSeen: 0,
  dashSeenPerSecond: 38,
  handledLossPerSecond: 18,
  bellSeen: BELL.seen,
};
export function nextMoves(timetableDollars) {
  return [
    {
      key: '1', name: 'SLIP NOW',
      line: `seen +0% · keep $${timetableDollars.toLocaleString()}`,
      note: 'track holds 2.6 s',
    },
    {
      key: '2', name: 'WAIT A TURN',
      line: `toll -$${waitToll()} · Maud resets`,
      note: 'next track east',
    },
    {
      key: '3', name: 'TOSS THE TOKEN',
      line: `-$${TOSS_COST} clatter draws Maud`,
      note: `bell +${BELL.seen}%`,
    },
  ];
}
export const TRICKS = [
  ['Q', 'toss token', `-$${TOSS_COST}, one head turns`],
  ['F', 'ring return bell', bellLine()],
  ['Shift', 'dash', `seen +${PRICES.dashSeenPerSecond}%/s, loud feet`],
  ['Space', 'wait', 'toll -$11/s, wary cools'],
  ['E', 'lift the timetable', 'hands full, slower'],
];
