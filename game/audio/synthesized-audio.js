// Synthesized tram depot audio: no files, no network. Short WebAudio
// blips for keys, bell, page, clatter, near miss and grade, each
// paired with the printed cue label for silent play.
let actx = null;
function tone(freq, dur, type = 'sine', gain = 0.05) {
  try {
    actx = actx || new (window.AudioContext || window.webkitAudioContext)();
    const osc = actx.createOscillator();
    const amp = actx.createGain();
    osc.type = type;
    osc.frequency.value = freq;
    amp.gain.setValueAtTime(gain, actx.currentTime);
    amp.gain.exponentialRampToValueAtTime(0.001, actx.currentTime + dur);
    osc.connect(amp).connect(actx.destination);
    osc.start();
    osc.stop(actx.currentTime + dur);
  } catch { /* silent play is fully labelled on screen */ }
}
export const SOUNDS = {
  keys: () => { tone(1560, 0.09, 'triangle'); tone(2090, 0.07, 'triangle'); },
  bell: () => tone(880, 0.7, 'sine', 0.09),
  page: () => tone(620, 0.12, 'triangle'),
  clatter: () => { tone(1180, 0.06, 'square', 0.03); tone(940, 0.08, 'square', 0.03); },
  nearMiss: () => tone(392, 0.35, 'sine', 0.07),
  caught: () => tone(196, 0.6, 'sawtooth', 0.06),
  grade: () => { tone(784, 0.18); tone(1046, 0.3); },
};
