// One reveal per page load: the header mark and the drawing stage share this
// flag, so a client-side trip away from home and back does not replay it.
let played = false;

export function logoIntroWillPlay() {
  return !played;
}

export function markLogoIntroPlayed() {
  played = true;
}
