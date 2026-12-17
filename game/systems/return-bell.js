// The return bell pauses the turning trams for six seconds and
// turns every head: stillness bought with silence, priced in seen
// percent and noise tiles on the rail before you ring it.
export const BELL = { seen: 84, noiseTiles: 5, pauseSeconds: 6 };
export function bellLine() {
  return `seen +${BELL.seen}% · noise ${BELL.noiseTiles}`;
}
