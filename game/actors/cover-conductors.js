// The four conductors who patrol the cover bay. Each has one
// silhouette, one coat colour, one hat, one tool and one printed
// timer, so the player learns people, not anonymous cones.
export const COVER_CONDUCTORS = [
  {
    id: 'maud', name: 'Maud Hart', role: 'Head Conductor',
    hat: 'tall', coat: '#7a1f2b', skin: '#f2c49b', tool: 'keys',
    state: 'losing interest', wary: 76, timer: 2.6,
    cue: 'keys jingle', x: 0.70, y: 0.30, angle: 2.55,
  },
  {
    id: 'otto', name: 'Otto Bell', role: 'Ticket Clerk',
    hat: 'flat', coat: '#20504a', skin: '#c98a5e', tool: 'trolley',
    state: 'dozing', wary: 12, timer: 0.8,
    cue: 'trolley wheel squeaks', x: 0.22, y: 0.70, angle: -0.5,
  },
  {
    id: 'priya', name: 'Priya Vale', role: 'Signal Keeper',
    hat: 'scarf', coat: '#274690', skin: '#8a5a3b', tool: 'flags',
    state: 'looks away', wary: 34, timer: 1.4,
    cue: 'signal flags snap', x: 0.30, y: 0.27, angle: 0.55,
  },
  {
    id: 'silas', name: 'Silas Crane', role: 'Night Porter',
    hat: 'cap', coat: '#4a3566', skin: '#e8b48c', tool: 'bell',
    state: 'turns', wary: 48, timer: 1.4,
    cue: 'bell rope creaks', x: 0.86, y: 0.70, angle: -2.2,
  },
];
