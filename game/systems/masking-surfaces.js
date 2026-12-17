// Masking surfaces: the shadow-trackbed rubber mat and the platform mats
// swallow footfall. Wet tiles tracks between trams carry it. The
// cover labels the rubber mat so the rule is read in the scene.
import { inShadowTrackbed } from '../world/shadow-trackbed.js';
export function onMaskingSurface(turn, x, y) {
  return inShadowTrackbed(turn, x, y);
}
export const MASKING_LABEL = 'rubber mat masks steps';
