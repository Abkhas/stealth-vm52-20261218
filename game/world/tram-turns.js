// The eight tram turns. Every twelve seconds the trams swing and
// the quiet track slides; the forecast prints the next turn before it
// happens, so the moving hazard is plannable, never a surprise.
export const TURN_SECONDS = 12;
export const TRAM_TURNS = [
  { name: 'North Track', track: 0.16, tramShift: 0 },
  { name: 'East Track', track: 0.30, tramShift: 1 },
  { name: 'Platform Track', track: 0.44, tramShift: 2 },
  { name: 'Shadow Track', track: 0.56, tramShift: 3 },
  { name: 'South Track', track: 0.68, tramShift: 2 },
  { name: 'West Track', track: 0.80, tramShift: 1 },
  { name: 'Return Track', track: 0.62, tramShift: 0 },
  { name: 'Closing Track', track: 0.38, tramShift: 3 },
];
export function turnAt(elapsed, startTurn = 3) {
  const step = Math.floor(elapsed / TURN_SECONDS);
  const index = (startTurn + step) % TRAM_TURNS.length;
  const nextSignal = (index + 1) % TRAM_TURNS.length;
  return {
    index,
    nextSignal,
    current: TRAM_TURNS[index],
    next: TRAM_TURNS[nextSignal],
    inSeconds: TURN_SECONDS - (elapsed % TURN_SECONDS),
    progress: (elapsed % TURN_SECONDS) / TURN_SECONDS,
  };
}
