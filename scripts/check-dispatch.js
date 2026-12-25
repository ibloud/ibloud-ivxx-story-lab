/* Node-only deterministic logic test; this is not a browser/VoiceOver test. */
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const root = path.join(__dirname, '..');
const html = readFileSync(path.join(root, 'GERRYLAND-CASES.html'), 'utf8');
const script = readFileSync(path.join(root, 'gerryland-dispatch.js'), 'utf8');
const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(m => m[1]);
assert.equal(new Set(ids).size, ids.length, 'duplicate ID');
const elements = Object.fromEntries(ids.map(id => [id, {
  hidden: true, value: '', attrs: {}, children: [], focused: false,
  addEventListener(type, cb) { this[type] = cb; },
  focus() { this.focused = true; },
  replaceChildren(...children) { this.children = children; },
  setAttribute(key, value) { this.attrs[key] = value; }
}]));
vm.runInNewContext(script, { document: { getElementById: id => elements[id], createElement: () => ({ textContent: '' }) } });
assert.equal(elements['dispatch-assignment'].hidden, false);
let count = 0;
for (const city of ['vegas','new-york','miami']) for (const interest of ['case','culture','nightlife'])
for (const time of ['15','60','180']) for (const budget of ['0','25','50','100','200'])
for (const perks of ['yes','no']) {
  const inputs = {city, interest, time, budget, perks};
  for (const [key, value] of Object.entries(inputs)) elements['dispatch-' + key].value = value;
  let prevented = false;
  elements['dispatch-assignment'].submit({ preventDefault() { prevented = true; } });
  assert(prevented);
  assert.equal(elements['dispatch-result'].hidden, false);
  assert.equal(elements['dispatch-case'].attrs.href, '#' + city);
  assert.equal(elements['dispatch-events'].attrs.href, '#events-' + city);
  assert(ids.includes(city) && ids.includes('events-' + city));
  assert(elements['dispatch-summary'].textContent.includes('$' + budget + ' additional spending cap'));
  assert(elements['dispatch-steps'].children.length >= 3);
  assert(elements['dispatch-result-title'].focused);
  assert(elements['dispatch-budget-note'].textContent.includes(budget === '0' ? 'Free-only route' : 'not a quotation'));
  if (perks === 'yes') assert(elements['dispatch-steps'].children[1].textContent.includes('existing hotel'));
  if (time === '15') assert(elements['dispatch-steps'].children[2].textContent.includes('phone'));
  count++;
}
assert.equal(count, 270);
console.log('PASS', count, 'assignment combinations; every case and calendar target exists, no navigation on form submit.');
