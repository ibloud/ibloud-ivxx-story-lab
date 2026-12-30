/* Independent, synthetic event comparison. No API, ticketing, tracking or staff messaging. */
(function () {
  'use strict';
  const packages = Object.freeze({ general: 100, access: 200, birthday: 300 });
  const fares = Object.freeze({ regular: 4, reduced: 2, covered: 0 });
  const key = 'gerryland-event-comparison-v1';
  const own = (obj, value) => typeof value === 'string' && Object.prototype.hasOwnProperty.call(obj, value);
  const empty = () => ({ pkg: null, fare: null, watch: false, intro: null, photo: false, concierge: false });
  const validFare = value => value === 'unknown' || own(fares, value);
  function checkpoint(state) {
    return { pkg: own(packages, state.pkg) ? state.pkg : null, fare: validFare(state.fare) ? state.fare : null };
  }
  function restore(value) {
    return { ...empty(), ...checkpoint(value && typeof value === 'object' ? value : {}) };
  }
  function change(state, action, value) {
    switch (action) {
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
  if (typeof module === 'object' && module.exports) {
    module.exports = { empty, change, checkpoint, restore, receipt, key };
    return;
  }
  const root = document.getElementById('birthday-bash');
  if (!root) return;
  let state = empty();
  const el = id => root.querySelector('#tryp-' + id);
  const set = (id, value) => { const node = el(id); if (node.textContent !== value) node.textContent = value; };
  const money = value => value === null ? 'Not calculated' : '$' + value.toFixed(2);
  function render() {
    const r = receipt(state);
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
    const owner=input.dataset.trypRole==='operator';
    set('role-guidance',owner?'Your mission: attend like a first-time guest. Notice one thing you would improve.':'Your mission: make one useful professional connection and keep track of costs.');
    set('review-guidance',owner?'Would you recommend your own event? What would you improve before promoting it?':'Was this worth your time and money? Could you see yourself returning for work?');
  }));
  root.querySelectorAll('[data-tryp-package]').forEach(b => b.addEventListener('click', () => apply('package', b.dataset.trypPackage)));
  root.querySelectorAll('[data-tryp-fare]').forEach(b => b.addEventListener('click', () => apply('fare', b.dataset.trypFare)));
  root.querySelectorAll('[data-tryp-intro]').forEach(b => b.addEventListener('click', () => apply('intro', b.dataset.trypIntro)));
  ['watch', 'photo', 'photo-cancel', 'concierge', 'concierge-cancel'].forEach(id => el(id).addEventListener('click', () => apply(id)));
  el('save').addEventListener('click', () => {
    try { localStorage.setItem(key, JSON.stringify(checkpoint(state))); set('save-status', 'Sample package and fare saved here. No consent, photo or staff request is saved.'); }
    catch (_) { set('save-status', 'This browser cannot save the sample. You can continue without saving.'); }
  });
  el('restore').addEventListener('click', () => {
    try { const raw = localStorage.getItem(key); if (!raw) { set('save-status', 'No saved sample on this device.'); return; } state = restore(JSON.parse(raw)); render(); set('save-status', 'Sample resumed. All introduction and staff-request choices reset.'); }
    catch (_) { set('save-status', 'The saved sample could not be loaded. You can start again.'); }
  });
  el('reset').addEventListener('click', () => {
    state = empty(); render();
    try { localStorage.removeItem(key); set('save-status', 'Sample forgotten and reset. Original GerryLand progress is unchanged.'); }
    catch (_) { set('save-status', 'Sample reset, but browser storage could not be cleared.'); }
  });
  render();
})();
