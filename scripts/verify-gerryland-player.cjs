'use strict';
const assert=require('node:assert/strict');
const {initial,reduce,checkpoint,restore}=require('../gerryland-city-demo.js');
let s=initial();assert(!s.active&&!s.social);
assert.deepEqual(reduce(s,'social'),s);const direct=reduce(s,'zone','market');assert(direct.active&&direct.zone==='market');assert(!reduce(s,'zone','sanctuary').active);
s=reduce(s,'join');assert(s.active&&!s.social);
s=reduce(s,'zone','market');assert.equal(reduce(s,'answer',0).collected.length,0);assert.match(reduce(s,'answer',0).notice,/Not quite/);s=reduce(s,'answer',1);assert.equal(s.collected.length,1);
assert.deepEqual(reduce(s,'answer',1),s);
s=reduce(s,'social');assert(s.social);
s=reduce(s,'challenge');assert(s.bounty);
const saved=checkpoint(s);assert(!Object.hasOwn(saved,'social'));
assert.deepEqual(restore(saved).collected,['market']);assert(!restore(saved).social);
for(const val of [null,{}, {...saved,zone:'__proto__'}, {...saved,completed:['market','market']},{...saved,completed:['gate']},{...saved,paused:true},{...saved,zone:'sanctuary',paused:true,challenge:true}])assert.throws(()=>restore(val));
s=reduce(s,'zone','sanctuary');assert(s.paused&&!s.social&&!s.bounty);
assert.deepEqual(reduce(s,'social'),s);assert.deepEqual(reduce(s,'answer',1),s);
s=reduce(s,'resume');assert(s.active&&!s.paused&&s.zone==='gate'&&s.collected.length===1);
s=reduce(s,'zone','museum');s=reduce(s,'answer',2);s=reduce(s,'zone','lounge');s=reduce(s,'answer',0);assert.equal(s.collected.length,3);assert.match(s.notice,/Guest pass restored/);s=reduce(s,'exit');assert(!s.active&&!s.social&&!s.bounty&&s.collected.length===0);
console.log('PASS: join, consent, clues, challenge, sanctuary, resume, safe export/import, invalid import, exit');
// A single native clue surface must remain playable even without this script.
const fs=require('node:fs');
const path=require('node:path');
const playerHtml=fs.readFileSync(path.join(__dirname,'../GERRYLAND-PLAY.html'),'utf8');
const pitchHtml=fs.readFileSync(path.join(__dirname,'../GERRYLAND-PITCH.html'),'utf8');
assert.equal((playerHtml.match(/id="manual-game"/g)||[]).length,1);
assert.equal((playerHtml.match(/<details data-zone=/g)||[]).length,5);
assert.equal((playerHtml.match(/<details data-answer=/g)||[]).length,9);
assert.equal((playerHtml.match(/id="demo-finish"/g)||[]).length,1);
assert(!playerHtml.includes('id="demo-answers"'));
assert(!pitchHtml.includes('data-answer=')&&!pitchHtml.includes('gerryland-city-demo.js'));
assert.match(pitchHtml,/GERRYLAND-PLAY\.html\?v=4#route/);
for(const key of ['market','museum','lounge']){
 const block=playerHtml.split('<details data-zone="'+key+'">')[1].split('<details data-zone=')[0];
 const keys=block.match(/data-answer="[012]"/g)||[];
 assert.equal(keys.length,3,key);
 assert(block.includes(zonesForMarkup(key)),key);
}
function zonesForMarkup(key){return {market:'Correct. Key stamp earned.',museum:'Correct. Neon stamp earned.',lounge:'Correct. Invitation stamp earned.'}[key];}
console.log('PASS: exactly one route, five stops, nine static native answer controls, one ending; pitch links to canonical player');
