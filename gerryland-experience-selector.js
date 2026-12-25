/* Preserve existing shared NYE deep links after the event moves to its own page. */
(function () {
  'use strict';
  function modeFor(hash) { return /^#(?:birthday-bash|tryp-)/.test(hash) ? 'event' : 'original'; }
  if (typeof module === 'object' && module.exports) { module.exports={modeFor}; return; }
  function forwardLegacyEvent() {
    const hash=window.location.hash;
    if(modeFor(hash)==='event') window.location.replace('GERRYLAND-NYE.html'+hash);
  }
  forwardLegacyEvent();
  window.addEventListener('hashchange',forwardLegacyEvent);
})();
