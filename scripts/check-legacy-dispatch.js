/* Synthetic dispatch acceptance probe; no radio, modem, network, or real identity. */
'use strict';
const {initial, reduce, checkpoint, restore, zones} = require('../gerryland-city-demo.js');
const checks = [];
function check(name, ok) {
  checks.push({name, ok: Boolean(ok)});
  if (!ok) throw new Error(name);
}
const messages = {
  "market": "KEY: Which object opens your guest room? 1 Crown; 2 Gold key; 3 Triangle. Reply 1, 2 or 3.",
  "museum": "NEON: Night. Echo. Open. North. First letters? 1 NORTH; 2 OPEN; 3 NEON. Reply 1, 2 or 3.",
  "lounge": "INVITE: Which message belongs? 1 Confirmed private invite; 2 Public rumor; 3 Unknown sender offer. Reply 1, 2 or 3."
};
const orders = [
  ['market','museum','lounge'], ['market','lounge','museum'],
  ['museum','market','lounge'], ['museum','lounge','market'],
  ['lounge','market','museum'], ['lounge','museum','market']
];
for (const [zone, message] of Object.entries(messages)) {
  check(zone + ' basic Latin payload <=160', /^[A-Za-z0-9 .,;?:]+$/.test(message) && message.length <= 160);
}
function reply(state, value) {
  return /^[123]$/.test(value) ? reduce(state, 'answer', Number(value)-1) : state;
}
for (const order of orders) {
  let state = initial();
  const route = order.join('/');
  for (const zone of order) {
    state = reduce(state, 'zone', zone);
    const before = state.collected.length;
    state = reply(state, String((zones[zone].answer+1)%3+1));
    check(route+':'+zone+' wrong', state.collected.length === before);
    state = reply(state, '9');
    check(route+':'+zone+' invalid', state.collected.length === before);
    state = reply(state, String(zones[zone].answer+1));
    check(route+':'+zone+' earned once', state.collected.length === before+1);
    state = reply(state, String(zones[zone].answer+1));
    check(route+':'+zone+' duplicate', state.collected.length === before+1);
  }
  check(route+' complete', state.collected.length === 3);
  state = reduce(state, 'social');
  state = reduce(state, 'challenge');
  state = reduce(state, 'guest_mode');
  check(route+' guest suppress', !state.social && !state.bounty && state.collected.length === 3);
  state = reduce(state, 'zone', 'sanctuary');
  check(route+' sanctuary', state.paused && !state.social && !state.bounty);
  const restored = restore(JSON.parse(JSON.stringify(checkpoint(state))));
  check(route+' restore', restored.paused && restored.collected.length===3 && !restored.social);
  const exited = reduce(restored, 'exit');
  check(route+' exit', !exited.active && exited.collected.length===0);
}
const saved = restore({schema:'loptrlab.synthetic-checkpoint.v1',story:'gerryland-after-hours',version:1,zone:'gate',completed:['market'],challenge:false,paused:false});
check('restore with one earned', saved.collected.length===1 && !saved.social);
let rejected=false;
try { restore({...checkpoint(saved),completed:['market','market']}); }
catch(e) { rejected=e.message==='Invalid checkpoint'; }
check('duplicate checkpoint rejected',rejected);
console.log(JSON.stringify({scope:'synthetic logic only',assertions:checks.length,passed:checks.filter(c=>c.ok).length,messageLengths:Object.fromEntries(Object.entries(messages).map(([k,v])=>[k,v.length]))},null,2));
