/* Independent, synthetic event comparison. No API, ticketing, tracking or staff messaging. */
(function () {
  'use strict';
  const packages = Object.freeze({ general: 100, access: 200, birthday: 300 });
  const fares = Object.freeze({ regular: 4, reduced: 2, covered: 0 });
  const key = 'gerryland-event-comparison-v1';
  const own = (obj, value) => typeof value === 'string' && Object.prototype.hasOwnProperty.call(obj, value);
  const roles = Object.freeze({ 'artist-client': 'Creative guest', quiet: 'Quiet guest', operator: 'Venue operator' });
  const reflections = Object.freeze({ pilot: 'A discussion could be worthwhile. Your choice remains private; no meeting is booked.', revise: 'Take one lesson back to the design. No unsolicited follow-up is triggered.', 'no-fit': 'It is fine to leave with what you learned. No follow-up is triggered.' });
  const empty = () => ({ role: null, reflection: null, pkg: null, fare: null, watch: false, intro: null, photo: false, concierge: false });
  const validFare = value => value === 'unknown' || own(fares, value);
  function checkpoint(state) {
    return { pkg: own(packages, state.pkg) ? state.pkg : null, fare: validFare(state.fare) ? state.fare : null };
  }
  function restore(value) {
    return { ...empty(), ...checkpoint(value && typeof value === 'object' ? value : {}) };
  }
  function change(state, action, value) {
    switch (action) {
      case 'role': return own(roles, value) ? { ...state, role: value } : state;
      case 'reflection': return own(reflections, value) ? { ...state, reflection: value } : state;
      case 'package': return own(packages, value) ? { ...state, pkg: value } : state;
      case 'fare': return validFare(value) ? { ...state, fare: value } : state;
      case 'watch': return { ...state, watch: true };
      case 'intro': return value === 'accepted' || value === 'skipped' ? { ...state, intro: value, photo: value === 'accepted' && state.photo } : state;
      case 'photo': return state.intro === 'accepted' ? { ...state, photo: true } : state;
      case 'photo-cancel': return { ...state, photo: false };
      case 'concierge': return { ...state, concierge: true };
      case 'concierge-cancel': return { ...state, concierge: false };
      default: return state;
    }
  }
  function receipt(state) {
    const pkg = own(packages, state.pkg) ? packages[state.pkg] : null;
    const saving = own(fares, state.fare) ? fares[state.fare] : null;
    return { pkg, fare: saving === null ? null : 0, saving, total: pkg === null || saving === null ? null : pkg };
  }
  function guestStory(state) {
    const opening = state.role === 'artist-client' ? 'A creative night out.' : state.role === 'quiet' ? 'An evening entirely your own.' : state.role === 'operator' ? 'A guest-eye review of the venue.' : 'An evening yet to be written.';
    const connection = state.intro === 'accepted' ? ' You chose a mutual introduction.' : state.intro === 'skipped' ? ' You kept the evening to yourself.' : ' Social introductions remain optional.';
    const keepsake = state.photo ? ' A sample keepsake request is pending.' : state.concierge ? ' You chose practical assistance instead of a keepsake.' : ' No keepsake or assistance is required.';
    const ride = state.fare === 'unknown' ? ' Your return route still needs a price.' : state.fare === 'covered' ? ' Your example ride was already covered.' : state.fare ? ' You compared the cost of a return bus ride.' : ' Decide how you will get home.';
    return opening + connection + keepsake + ride;
  }
  if (typeof module === 'object' && module.exports) {
    module.exports = { empty, change, checkpoint, restore, receipt, guestStory, key };
    return;
  }
  const root = document.getElementById('birthday-bash');
  if (!root) return;
  let state = empty();
  const el = id => root.querySelector('#tryp-' + id);
  const set = (id, value) => { const node = el(id); if (node.textContent !== value) node.textContent = value; };
  const money = value => value === null ? 'Not calculated' : '$' + value.toFixed(2);
  const stages = [...root.querySelectorAll('[data-nye-stage]')];
  const sceneLinks = [...root.querySelectorAll('.nye-steps a')];
  let active = 0, showAll = false;
  function selectScene(index, focus = false) {
    active = index;
    stages.forEach((panel, i) => { panel.hidden = !showAll && i !== active; });
    sceneLinks.forEach((link, i) => { if (i === active) link.setAttribute('aria-current', 'step'); else link.removeAttribute('aria-current'); });
    set('scene-caption', 'Scene ' + (active + 1) + ' of ' + stages.length + ' · ' + sceneLinks[active].textContent);
    if (focus) {
      const heading = document.getElementById(stages[active].getAttribute('aria-labelledby'));
      heading.focus({ preventScroll: true });
    }
  }
  function sceneAtHash(hash) {
    if (!hash || !hash.startsWith('#')) return -1;
    let id; try { id = decodeURIComponent(hash.slice(1)); } catch (_) { return -1; }
    const target = document.getElementById(id);
    return target ? stages.indexOf(target.closest('[data-nye-stage]')) : -1;
  }
  root.addEventListener('click', event => {
    const link = event.target.closest('a[href^="#"]');
    if (!link || event.defaultPrevented || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    const index = sceneAtHash(link.hash);
    if (index >= 0) selectScene(index, !showAll);
  });
  window.addEventListener('hashchange', () => {
    const index = sceneAtHash(location.hash);
    if (index >= 0) { selectScene(index); document.getElementById(decodeURIComponent(location.hash.slice(1))).scrollIntoView(); }
  });
  el('show-all').hidden = false;
  el('show-all').addEventListener('click', () => {
    showAll = !showAll; el('show-all').textContent = showAll ? 'Focus this scene' : 'Read all scenes';
    selectScene(active);
  });
  function render() {
    const r = receipt(state);
    root.querySelectorAll('[data-tryp-role]').forEach(input => { input.checked = input.dataset.trypRole === state.role; });
    root.querySelectorAll('[name="tryp-b2b-next"]').forEach(input => { input.checked = input.value === state.reflection; });
    set('role-guidance', state.role === 'operator' ? 'Your mission: attend as a first-time guest. Notice one thing you would improve.' : state.role === 'quiet' ? 'Your mission: enjoy the evening at your pace. No introduction, photo or professional connection is required.' : state.role === 'artist-client' ? 'Your mission: explore a useful professional connection, if you wish, and keep track of costs.' : 'Choose a perspective, or just explore.');
    set('review-guidance', state.role === 'operator' ? 'Would you recommend your own event? What would you improve before promoting it?' : state.role === 'quiet' ? 'Did the evening feel comfortable, useful and yours to shape?' : state.role === 'artist-client' ? 'Did you find a connection worth keeping or a reason to return?' : 'What made this evening worth your time?');
    set('journey-reflection', guestStory(state));
    set('journey-tally', (roles[state.role] || 'Guest perspective open') + ' · ' + (r.pkg === null ? 'No ticket budget selected' : 'Ticket sample ' + money(r.pkg)) + ' · ' + (state.intro === 'accepted' ? 'Mutual chat' : state.intro === 'skipped' ? 'Quiet time' : 'Connection optional'));
    set('review-outcome', reflections[state.reflection] || 'Choose a reflection if you like. Nothing is sent.');
    root.querySelectorAll('button[data-tryp-package]').forEach(b => { b.disabled = false; b.setAttribute('aria-pressed', String(b.dataset.trypPackage === state.pkg)); });
    root.querySelectorAll('button[data-tryp-fare]').forEach(b => { b.disabled = false; b.setAttribute('aria-pressed', String(b.dataset.trypFare === state.fare)); });
    root.querySelectorAll('button[data-tryp-intro]').forEach(b => { b.disabled = false; b.setAttribute('aria-pressed', String(b.dataset.trypIntro === state.intro)); });
    ['watch', 'concierge', 'restore', 'reset'].forEach(id => { el(id).disabled = false; });
    el('photo').disabled = state.intro !== 'accepted' || state.photo;
    el('photo-cancel').disabled = !state.photo;
    el('concierge').disabled = state.concierge;
    el('concierge-cancel').disabled = !state.concierge;
    el('save').disabled = !state.pkg;
    set('package-status', r.pkg === null ? 'Choose one sample package. No ticket has been selected or purchased.' : 'Sample package: ' + money(r.pkg) + ' per guest. No purchase made.');
    set('watch-status', state.watch ? 'Simulated reminder: check your event route now. No alert was sent to a device.' : 'No reminder is scheduled by this demo.');
    set('intro-status', state.intro === 'accepted' ? 'Simulated mutual introduction accepted. You can still decline a photo.' : state.intro === 'skipped' ? 'Introduction declined; you can enjoy the event alone. Any photo request is withdrawn.' : 'Connection: optional, not started.');
    set('photo-status', state.photo ? 'Simulated staff view: mutual opt-in confirmed; photo requested. Nothing sent.' : 'Staff view: no active photo request.');
    set('concierge-status', state.concierge ? 'Simulated staff view: guest requested route or seating information. Nothing sent.' : 'Staff view: no active assistance request.');
    set('receipt-package', r.pkg === null ? 'Not chosen' : money(r.pkg));
    set('receipt-fare', r.fare === null ? (state.fare === 'unknown' ? 'Unpriced route' : 'Not chosen') : money(r.fare) + ' (free ride window)');
    set('receipt-savings', money(r.saving));
    if(el('return-result')) set('return-result',state.fare==='unknown'?'No fare comparison for this route. Check your transport price before leaving.':r.saving===null?'Choose a sample fare to compare return costs.':r.saving===0?'Your sample ride was already covered. No fare difference.':'Sample fare difference: '+money(r.saving)+' during the free-fare window. Choose a route that suits your access and timing.');
    set('receipt-total', money(r.total));
    set('receipt-memory', (state.intro === 'accepted' ? 'Sample introduction recorded. ' : 'No introduction required. ') + (state.photo ? 'Sample photo request pending. ' : 'No photo requested. ') + (state.concierge ? 'Sample help request pending. ' : '') + 'No actual purchase or staff message.');
  }
  function apply(action, value) {
    state = change(state, action, value);
    set('save-status', 'Sample changes are local and not saved automatically.');
    render();
  }
  root.querySelectorAll('[data-tryp-role]').forEach(input => input.addEventListener('change', () => {
    if (!input.checked) return;
    apply('role', input.dataset.trypRole);
  }));
  root.querySelectorAll('[name="tryp-b2b-next"]').forEach(input => input.addEventListener('change', () => { if (input.checked) apply('reflection', input.value); }));
  root.querySelectorAll('[data-tryp-package]').forEach(b => b.addEventListener('click', () => apply('package', b.dataset.trypPackage)));
  root.querySelectorAll('[data-tryp-fare]').forEach(b => b.addEventListener('click', () => apply('fare', b.dataset.trypFare)));
  root.querySelectorAll('[data-tryp-intro]').forEach(b => b.addEventListener('click', () => apply('intro', b.dataset.trypIntro)));
  ['watch', 'photo', 'photo-cancel', 'concierge', 'concierge-cancel'].forEach(id => el(id).addEventListener('click', () => apply(id)));
  el('save').addEventListener('click', () => {
    try { localStorage.setItem(key, JSON.stringify(checkpoint(state))); set('save-status', 'Sample package and fare saved here. No consent, photo or staff request is saved.'); }
    catch (_) { set('save-status', 'This browser cannot save the sample. You can continue without saving.'); }
  });
  el('restore').addEventListener('click', () => {
    try { const raw = localStorage.getItem(key); if (!raw) { set('save-status', 'No saved sample on this device.'); return; } state = restore(JSON.parse(raw)); render(); set('save-status', 'Sample resumed. Perspective, reflection, introductions and staff-request choices reset.'); }
    catch (_) { set('save-status', 'The saved sample could not be loaded. You can start again.'); }
  });
  el('reset').addEventListener('click', () => {
    state = empty(); render();
    try { localStorage.removeItem(key); set('save-status', 'Sample forgotten and reset. Original GerryLand progress is unchanged.'); }
    catch (_) { set('save-status', 'Sample reset, but browser storage could not be cleared.'); }
  });
  render();
  selectScene(Math.max(0, sceneAtHash(location.hash)));
})();
