/* Progressive enhancement: links to both sections work even without JS. */
(function () {
  'use strict';
  function modeFor(hash) {
    return /^#(?:birthday-bash|tryp-)/.test(hash) ? 'event' : 'original';
  }
  if (typeof module === 'object' && module.exports) {
    module.exports = {modeFor};
    return;
  }
  const original = document.getElementById('original-game');
  const event = document.getElementById('birthday-bash');
  if (!original || !event) return;
  const links = Array.from(document.querySelectorAll('[data-player-mode]'));
  function sync(focus) {
    const mode = modeFor(window.location.hash);
    original.hidden = mode === 'event';
    event.hidden = mode !== 'event';
    links.forEach(link => {
      const selected = link.dataset.playerMode === mode;
      if (selected) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    });
    if (focus && ['#original-game','#birthday-bash'].includes(window.location.hash)) {
      const heading = document.getElementById(mode === 'event' ? 'tryp-title' : 'original-title');
      if (heading) heading.focus({preventScroll:true});
    }
    if (window.location.hash) {
      const target = document.getElementById(window.location.hash.slice(1));
      if (target && !target.closest('[hidden]')) target.scrollIntoView({block:'start'});
    }
  }
  sync(false);
  window.addEventListener('hashchange', () => sync(true));
})();
