/* GerryLand Dispatch: local, rules-based assignment builder. No personal data, requests or persistence. */
(() => {
  'use strict';
  const form = document.getElementById('dispatch-assignment');
  const result = document.getElementById('dispatch-result');
  if (!form || !result) return;
  const cities = {
    vegas: { name: 'Las Vegas', title: 'The House Kept the Sign', history: 'Neon Museum calendar', nightlife: 'Resorts World calendar' },
    'new-york': { name: 'New York', title: 'The Arrival Ledger', history: 'Apollo programme and visitor information', nightlife: 'Apollo programme and events' },
    miami: { name: 'Miami', title: 'The Underdog Room', history: 'Black Archives programme (confirm dates)', nightlife: 'E11EVEN calendar (21+)' }
  };
  const val = id => document.getElementById(id).value;
  form.hidden = false;
  form.addEventListener('submit', event => {
    event.preventDefault();
    const cityKey = val('dispatch-city');
    const city = cities[cityKey];
    const interest = val('dispatch-interest');
    const time = Number(val('dispatch-time'));
    const budget = Number(val('dispatch-budget'));
    const perks = val('dispatch-perks') === 'yes';
    if (!city || !['case','culture','nightlife'].includes(interest) || ![15,60,180].includes(time) || ![0,25,50,100,200].includes(budget)) return;
    const mode = { case: 'Casework', culture: 'Culture', nightlife: 'Entertainment' }[interest];
    const steps = [
      'Start with the free fictional case: ' + city.title + '. Read three records and choose an outcome.',
      perks ? 'Check your existing hotel, member or ticket benefits before considering an additional purchase. PIXIE cannot read your accounts.' : 'No existing benefits selected. Start with free public resources and the included browser case.'
    ];
    if (time === 15) steps.push('Keep this assignment on your phone; save a real-world visit for another day.');
    else if (interest === 'case') steps.push('If time permits, browse the documented historical resources beside the case.');
    else steps.push('Optional discovery: review the ' + (interest === 'culture' ? city.history : city.nightlife) + '. Confirm timing, accessibility and cost with the venue before deciding.');
    if (time === 180) steps.push('Leave room for transit, breaks and a change of plan; no real-world itinerary is reserved.');
    document.getElementById('dispatch-summary').textContent = city.name + ' · ' + mode + ' · ' + time + ' minutes · $' + budget + ' additional spending cap.';
    const list = document.getElementById('dispatch-steps');
    list.replaceChildren(...steps.map(step => {
      const li = document.createElement('li'); li.textContent = step; return li;
    }));
    document.getElementById('dispatch-budget-note').textContent = budget === 0
      ? 'Free-only route: the case costs $0. Browse the calendar for free or already-included options; skip anything that requires payment.'
      : 'This cap is your preference, not a quotation. Compare independently verified total prices and any existing benefits. Skip options that exceed your cap.';
    document.getElementById('dispatch-case').setAttribute('href', '#' + cityKey);
    document.getElementById('dispatch-events').setAttribute('href', '#events-' + cityKey);
    result.hidden = false;
    document.getElementById('dispatch-result-title').focus();
  });
})();
