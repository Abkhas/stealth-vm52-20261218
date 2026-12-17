// Bay naming: six wings by eight bay kinds gives the 48 tram
// bays of the campaign. Names are printed on the cover header so a
// level reads as a place, not a number alone.
export const WINGS = ['Harbour', 'Departure', 'Lantern', 'Signal', 'Copper', 'Dawn'];
export const BAY_KINDS = [
  'Tram Bay', 'Clock Bay', 'Parcel Bay', 'Ticket Alcove',
  'Planter Bay', 'Bell Loft', 'Signal Nook', "Waiting Corner",
];
export function bayName(wing, kind) {
  return `${WINGS[wing]} ${BAY_KINDS[kind]}`;
}
