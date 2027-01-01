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

// Pure mode reducer and direct-link routing tests.
const {companionModeForHash}=require('../gerryland-city-demo.js');
for(const hash of ['', '#guest-mode'])assert.equal(companionModeForHash(hash),'guest');
for(const hash of ['#original-game','#route','#mission','#contacts','#options','#city-cases'])assert.equal(companionModeForHash(hash),'game');
for(const hash of ['#companion-help','#birthday-bash','#tryp-savings-title','#unknown'])assert.equal(companionModeForHash(hash),null);
let held=reduce(reduce(reduce(reduce(initial(),'zone','market'),'answer',1),'social'),'challenge');
held=reduce(held,'guest_mode');
assert(held.active&&held.zone==='market'&&!held.bounty&&!held.social&&held.collected.length===1);
const quiet=reduce(held,'zone','sanctuary');assert(reduce(quiet,'guest_mode').paused);
assert.deepEqual(restore(checkpoint(held)).collected,['market']);
assert.equal(70*35-(500+1200+450+70*3),90);
assert.equal(90-2450*.05,-32.5);

// Dependency-free DOM interaction harness, exercising the actual browser-mode controller;
// this is a source/logic test, not a rendering or native device acceptance test.
const vm=require('node:vm');
const source=fs.readFileSync(path.join(__dirname,'../gerryland-city-demo.js'),'utf8');
function harness(initialHash=''){
 const events={}; const storage=new Map();let win;
 function element(id=''){
   const callbacks={};const classes=new Set();
   return {id,hidden:false,open:false,disabled:false,textContent:'',focused:false,dataset:{},attrs:{},classList:{
     toggle(key,force){if(force)classes.add(key);else classes.delete(key);},contains(key){return classes.has(key);}
   },addEventListener(name,cb){callbacks[name]=cb;},setAttribute(k,v){this.attrs[k]=v;},
     focus(){this.focused=true;},scrollIntoView(){this.scrolled=true;},click(){if(this.disabled)return;const e={button:0,preventDefault(){}};if(callbacks.click)callbacks.click(e);if(this.onclick)this.onclick(e);}};
 }
 const allIds=[...playerHtml.matchAll(/\bid="([^"]+)"/g)].map(x=>x[1]);
 assert.equal(new Set(allIds).size,allIds.length,'no duplicate HTML ID');
 const els=Object.fromEntries(allIds.map(id=>[id,element(id)]));
 const modes=[els['mode-guest-control'],els['mode-game-control']];
 modes[0].dataset.companionMode='guest';modes[1].dataset.companionMode='game';
 const stops=['gate','market','museum','lounge','sanctuary'].map(key=>{
   const stop=element(key),summary=element(),stamp=element();
   stop.dataset.zone=key;const answers=[0,1,2].map(n=>{
     const answer=element(),s=element();answer.dataset.answer=String(n);
     answer.querySelector=()=>s;answer.summary=s;return answer;
   });
   stop.querySelector=selector=>selector==='summary'?summary:stamp;
   stop.querySelectorAll=()=>['market','museum','lounge'].includes(key)?answers:[];
   stop.summary=summary;stop.answers=answers;return stop;
 });
 const doc={getElementById:id=>els[id],querySelectorAll:sel=>sel==='[data-zone]'?stops:sel==='[data-companion-mode]'?modes:[],createElement:()=>element()};
 let hash=initialHash;const location={get hash(){return hash;},set hash(v){hash=v;if(events.hashchange)events.hashchange();}};
 win={document:doc,location,addEventListener:(name,cb)=>{events[name]=cb;},localStorage:{setItem:(k,v)=>storage.set(k,v),getItem:k=>storage.get(k),removeItem:k=>storage.delete(k)}};
 vm.runInNewContext(source,{window:win});
 return {els,stops,win,storage};
}
const h=harness(), e=h.els, game=e['original-game'], guest=e['guest-mode'];
assert(!guest.hidden&&game.hidden);assert.equal(e['mode-guest-control'].attrs['aria-current'],'true');assert(!e['companion-help'].hidden);
e['mode-game-control'].click();assert(guest.hidden&&!game.hidden&&e['original-title'].focused);assert.equal(e['mode-game-control'].attrs['aria-current'],'true');
h.stops[1].summary.click();h.stops[1].answers[1].summary.click();
assert.equal(e['demo-tokens'].textContent,1);
e['demo-challenge'].click();e['demo-social'].click();assert.match(e['demo-bounty'].textContent,/Fictional bounty active/);assert.equal(e['demo-social'].attrs['aria-pressed'],'true');
e['mode-guest-control'].click();assert(!guest.hidden&&game.hidden&&e['guest-mode-title'].focused);assert.equal(e['demo-tokens'].textContent,1);assert.equal(e['demo-bounty'].textContent,'Inactive');assert.equal(e['demo-social'].attrs['aria-pressed'],'false');assert(e['demo-challenge'].disabled);assert.equal(h.storage.size,0);
h.stops[2].summary.click();h.stops[2].answers[2].summary.click();assert.equal(e['demo-tokens'].textContent,1,'hidden game cannot earn new stamps');
e['mode-game-control'].click();assert(guest.hidden&&!game.hidden);assert.equal(e['demo-tokens'].textContent,1);assert.equal(e['demo-bounty'].textContent,'Inactive');
h.stops[2].summary.click();h.stops[2].answers[2].summary.click();h.stops[3].summary.click();h.stops[3].answers[0].summary.click();assert.equal(e['demo-tokens'].textContent,3);
e['demo-local-save'].click();assert.equal(h.storage.size,1);
e['mode-guest-control'].click();e['mode-game-control'].click();assert.equal(e['demo-tokens'].textContent,3,'complete pass remains earned');
e['demo-exit'].click();assert.equal(e['demo-tokens'].textContent,0);
e['demo-local-restore'].click();assert.equal(e['demo-tokens'].textContent,3);assert.equal(e['demo-social'].attrs['aria-pressed'],'false');
const directRoute=harness('#route');assert(directRoute.els['guest-mode'].hidden&&!directRoute.els['original-game'].hidden);
const helpOnly=harness('#companion-help');assert(!helpOnly.els['guest-mode'].hidden&&helpOnly.els['original-game'].hidden);
h.win.location.hash='#guest-mode';assert(!guest.hidden&&game.hidden);
h.win.location.hash='#mission';assert(guest.hidden&&!game.hidden);
h.win.location.hash='#companion-help';assert(guest.hidden&&!game.hidden&&!e['companion-help'].hidden);
assert.match(playerHtml,/<noscript><p>The mode switch is unavailable without JavaScript/);
console.log('PASS: Guest default; explicit Game opt-in; retained progress; cleared signals; focus/ARIA state; return; old deep links; help outside both panes; explicit checkpoint save/restore');
// All browser control profiles operate the same canonical reducer. Direct-access keypad
// actions are checked separately. This DOM harness is not native emulation or rendering.
for(const profile of ['dial','slide','keyboard','arcade','standard']){
 const run=harness('#mission'), e=run.els;
 e['field-device'].value=profile;
 for(const [stop,answer] of [[1,1],[2,2],[3,0]]){
   e['field-stops'].click();
   for(let i=0;i<stop;i++)e['field-next'].click();
   e['field-select'].click();
   assert.equal(e['field-menu-label'].textContent,'Choose an answer',profile);
   if(['slide','keyboard'].includes(profile)){
     assert.equal(e['field-number-keys'].hidden,false,profile);
     e['field-key-'+(answer+1)].click();
   }else{
     assert.equal(e['field-number-keys'].hidden,true,profile);
     for(let i=0;i<answer;i++)e['field-next'].click();
     e['field-select'].click();
   }
   assert.equal(e['demo-tokens'].textContent,stop,profile);
 }
 assert.equal(e['device-shell'].dataset.profile,profile);
 e['demo-social'].click(); e['mode-guest-control'].click();
 assert.equal(e['demo-social'].attrs['aria-pressed'],'false');
 e['field-select'].click();
 assert.equal(e['demo-tokens'].textContent,3);
 e['mode-game-control'].click();e['demo-exit'].click();
 assert.equal(e['demo-tokens'].textContent,0);
}
const bad=harness('#mission'), b=bad.els;
b['field-stops'].click();b['field-next'].click();b['field-select'].click();
b['field-select'].click();assert.equal(b['demo-tokens'].textContent,0);
b['field-next'].click();b['field-select'].click();assert.equal(b['demo-tokens'].textContent,1);
console.log('PASS: five field control styles, direct numbered replies, wrong-answer recovery, shared stamps, guest suppression and clear');


// Four distinct case sets, including the independent fictional ghost route.
const {cases,zoneFor}=require('../gerryland-city-demo.js');
const patterns=[];
for(const id of Object.keys(cases)){
 let v=reduce(initial(),'new_case',id);assert.equal(v.caseId,id);assert.equal(v.zone,'gate');
 const answers=[];
 for(const k of ['market','museum','lounge']){
  v=reduce(v,'zone',k);const z=zoneFor(v,k);answers.push(z.answer);
  const count=v.collected.length;
  const wrong=reduce(v,'answer',(z.answer+1)%3);assert.equal(wrong.collected.length,count);assert.match(wrong.notice,/Not quite/);
  v=reduce(wrong,'answer',z.answer);assert.equal(v.collected.length,count+1);
  assert.deepEqual(reduce(v,'answer',z.answer),v);
  assert.equal(restore(checkpoint(v)).caseId,id);
 }
 assert.equal(v.collected.length,3);patterns.push(answers.join(','));
 assert.equal(reduce(v,'new_case','lost-pass').collected.length,0);
}
assert.equal(new Set(patterns).size,4);
assert.throws(()=>restore({...checkpoint(reduce(initial(),'join')),caseId:'__proto__'}));
const legacy=checkpoint(reduce(initial(),'join'));delete legacy.caseId;assert.equal(restore(legacy).caseId,'lost-pass');
assert.notEqual(cases['silver-signal'].overrides.market.riddle,cases['midnight-ledger'].overrides.market.riddle);
console.log('PASS: 4 distinct case answer patterns, wrong/duplicate rejection, case-preserving checkpoint, restart and legacy checkpoint');

// Ghost route is optional; all five handset control profiles use the same case.
for(const anchor of ['#ghost-in-machine','#bellhop-blues','#ghost-roadbook'])assert.equal(companionModeForHash(anchor),'game');
assert.match(playerHtml,/value="ghost-machine"/);
assert.match(playerHtml,/bellhop-character-sheet\.webp/);
assert.match(playerHtml,/id="ghost-roadbook"/);
for(const profile of ['dial','slide','keyboard','arcade','standard']){
 const {els:e,storage}=harness('#ghost-in-machine');
 e['field-device'].value=profile;
 e['start-ghost-case'].click();
 assert.equal(e['field-case-title'].textContent,'Ghost in the Machine');
 assert.match(e['field-selection'].textContent,/Las Vegas/);
 for(const [stop,answer] of [[1,2],[2,1],[3,0]]){
   e['field-stops'].click();
   for(let n=0;n<stop;n++)e['field-next'].click();
   e['field-select'].click();
   assert.equal(e['field-menu-label'].textContent,'Choose an answer');
   if(['slide','keyboard'].includes(profile))e['field-key-'+(answer+1)].click();
   else{for(let n=0;n<answer;n++)e['field-next'].click();e['field-select'].click();}
   assert.equal(e['demo-tokens'].textContent,stop);
 }
 assert.match(e['case-ending'].textContent,/exit is still free/);
 e['demo-local-save'].click();assert.equal(JSON.parse(storage.values().next().value).caseId,'ghost-machine');
 e['mode-guest-control'].click();assert.equal(e['demo-tokens'].textContent,3);assert.equal(e['demo-social'].attrs['aria-pressed'],'false');
 e['mode-game-control'].click();e['demo-exit'].click();e['demo-local-restore'].click();assert.equal(e['demo-tokens'].textContent,3);assert.equal(e['field-case-title'].textContent,'Ghost in the Machine');
 e['field-case'].value='lost-pass';e['start-case'].click();assert.equal(e['demo-tokens'].textContent,0);assert.equal(e['field-case-title'].textContent,'The Lost Guest Pass');assert.equal(e['case-ending'].textContent,'The next chapter is yours to choose.');
}
console.log('PASS: Ghost in the Machine across five virtual controls; free exit, local save/restore, original case return and deep links');

// Optional media stays outside game requirements, starts silent and pauses on safe exit.
const mediaMarkup=playerHtml.match(/<video id="bellhop-intro-player"[^>]*>/)[0];
assert.match(mediaMarkup,/\bcontrols\b/);
assert.match(mediaMarkup,/\bplaysinline\b/);
assert.match(mediaMarkup,/preload="none"/);
assert.ok(!/\bautoplay\b/.test(mediaMarkup));
assert.match(playerHtml,/id="bellhop-intro-alternative"/);
assert.match(playerHtml,/assets\/gerryland\/bellhop-intro\.mp4/);
assert.match(playerHtml,/assets\/gerryland\/bellhop-intro-poster\.jpg/);
const mediaTest=harness('#bellhop-blues');
assert(!mediaTest.els['original-game'].hidden);
let pauses=0;mediaTest.els['bellhop-intro-player'].pause=()=>{pauses++;};
mediaTest.els['mode-guest-control'].click();assert.equal(pauses,1);
mediaTest.els['mode-game-control'].click();assert.equal(pauses,1);
mediaTest.els['start-ghost-case'].click();
mediaTest.els['demo-exit'].click();assert.equal(pauses,2);
console.log('PASS: Bellhop archive anchor, optional native video controls, no autoplay, text alternative and pause on guest/exit');
