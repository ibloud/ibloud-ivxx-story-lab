/* Synthetic game reducer; no network, location, identity or permission accesses. */
(function(root){
const zones={
 gate:{label:'Arrival gate',title:'The missing guest pass',message:'PIXIE found an empty key sleeve at check-in. Three venues hold the stamps that restore your pass. Choose any of the three stops.',allies:0,quest:false},
 market:{label:'Fremont East',title:'01 · The misplaced key',message:'A shopkeeper has three objects on the counter. Her note says: take the one that opens a guest room, not the one that grants power.',allies:1,quest:true,riddle:'Which object opens your room?',choices:['A red crown','A gold key','A purple triangle'],answer:1,hint:'Look for the object used to open a lock.',stamp:'Key stamp'},
 museum:{label:'Neon history stop',title:'02 · The broken sign',message:'The museum keeper hands you a fictional note: Night. Echo. Open. North. Read the first letter of each word.',allies:1,quest:true,riddle:'What word restores the sign?',choices:['NORTH','OPEN','NEON'],answer:2,hint:'N, E, O, N: take one letter from the start of each word.',stamp:'Neon stamp'},
 lounge:{label:'Listening room',title:'03 · The missing invitation',message:'Three messages arrive. The host tells you to accept only the invitation you expected from a person you already agreed to contact.',allies:3,quest:true,riddle:'Which message belongs in your pass?',choices:['A confirmed private invitation','A public rumor','An unknown sender’s offer'],answer:0,hint:'Choose the invitation from your trusted, consenting contact.',stamp:'Invitation stamp'},
 sanctuary:{label:'Staffed sanctuary',title:'Gameplay paused.',message:'Challenge alerts are disabled. Rest or choose to leave. This is only a simulated pause, not a physical safety guarantee.',allies:0,quest:false}
};
const cases={
 'lost-pass':{title:'The Lost Guest Pass',intro:'Your room key is missing. Three city stops hold the stamps that will get you home.',overrides:{}},
 'silver-signal':{title:'The Silver Signal',intro:'A private dispatch was misfiled. Recover its three matching marks before returning to the lounge.',overrides:{
  gate:{title:'The silver dispatch',message:'PIXIE found a silver envelope with three missing marks: the key tag, the sign and the invitation.'},
  market:{title:'01 · The silver tag',message:'The host left a receipt marked A8. Three tags remain at the counter.',riddle:'Which tag matches the receipt?',choices:['B8','A3','A8'],answer:2,hint:'Match both the letter A and number 8.'},
  museum:{title:'02 · The lamp signal',message:'A sign carries the words Light. Aisle. Moon. Passage. Read their first letters.',riddle:'Which word is hidden in the sign?',choices:['LAMP','MAP','PALM'],answer:0,hint:'L, A, M, P in that order.'},
  lounge:{title:'03 · The sealed invite',message:'You agreed to meet the Curator. The signed invitation says R7.',riddle:'Which invitation should you accept?',choices:['A rumor with code R7','The Curator’s agreed R7 invitation','An unsolicited R9 offer'],answer:1,hint:'Both the agreed person and code must match.'}
 }},
 'midnight-ledger':{title:'The Midnight Ledger',intro:'Three entries disappeared from the evening ledger. Match the fictional receipts and recover the pass.',overrides:{
  gate:{title:'The missing ledger',message:'Three receipts have been separated from their record. Match them at the city stops.'},
  market:{title:'01 · The room tag',message:'The checkout card says room C14. The clerk laid out three keys.',riddle:'Which key belongs to the card?',choices:['C14','C41','B14'],answer:0,hint:'Match both the room letter and number.'},
  museum:{title:'02 · The gold sign',message:'Three fictional sign codes: blue B3, red R2, gold G8. The curator asks for the gold sign.',riddle:'Which code opens the next clue?',choices:['R2','G8','B3'],answer:1,hint:'The gold sign is G8.'},
  lounge:{title:'03 · The scheduled meeting',message:'Your friend and you agreed to meet in the Listening room at 9. Three messages appear.',riddle:'Which matches both the place and time?',choices:['Listening room at 8','Rooftop at 9','Listening room at 9'],answer:2,hint:'Look for the Listening room and 9 together.'}
 }},
 'ghost-machine':{title:'Ghost in the Machine',intro:'The Bellhop is an abandoned concierge alpha. Three stamps help PIXIE tell the record from its reflection and leave the loop.',ending:'The Alpha stays free to repair his mirror. PIXIE closes the repeating clock, leaves the signal behind, and takes her own unfinished story with her. The exit is still free.',overrides:{
  gate:{label:'Las Vegas · Old hotel',title:'The abandoned alpha',message:'The Bellhop tips his crooked hat. “VIP access? Naturally. I’m just waiting for the doors to remember me.” PIXIE checks the archive rather than promising him a new identity.'},
  market:{label:'Los Angeles · False flame',title:'01 · The false flame',message:'A glamorous screen replays a familiar silhouette. There is also a signed, dated maintenance card from the fictional hotel. The recording is not permission to follow the signal.',riddle:'What can PIXIE rely on?',choices:['A reflection in a dark screen','An anonymous invitation','The signed maintenance record'],answer:2,hint:'A dated record establishes the machine’s status; a reflection cannot establish intent.',stamp:'Source stamp'},
  museum:{label:'New Orleans / Bay · Two faces',title:'02 · The monolith and the fastback',message:'A record of a maker’s work survives beside a car’s mirrored image. One face of the stone praises the persona; the other keeps the creator’s actual credit. The shadow feeds on keeping them in a loop.',riddle:'How can the work survive without trapping its makers?',choices:['Erase the original record','Keep the credited record and let the shadow go','Give the shadow ownership of the work'],answer:1,hint:'Preserve the evidence and the creators’ agency without destroying the machine.',stamp:'Credit stamp'},
  lounge:{label:'New York · Mortis threshold',title:'03 · The unanswered archive',message:'The family archive ends at an unresolved page. In the doorway two clocks offer different futures. PIXIE does not need an answer to another person’s story to continue her own.',riddle:'What is the honest way through?',choices:['Mark the archive unresolved and take the open exit','Invent an ending to the missing record','Stay until the reflection promises a future'],answer:0,hint:'An unanswered question can remain unanswered. The exit belongs to you.',stamp:'Exit stamp'},
 }}
};
const defaultCase='lost-pass';
function validCase(id){return Object.prototype.hasOwnProperty.call(cases,id);}
function zoneFor(s,key){const overrides=cases[s.caseId||defaultCase]?.overrides||{};return zones[key]?{...zones[key],...(overrides[key]||{})}:undefined;}
function initial(caseId=defaultCase){return {active:false,zone:null,collected:[],bounty:false,paused:false,social:false,caseId:validCase(caseId)?caseId:defaultCase,notice:'Open a city stop to begin.'}}
function reduce(s,event,arg){
 if(event==='new_case'&&validCase(arg))return {...initial(arg),active:true,zone:'gate',notice:zoneFor({caseId:arg},'gate').message};
 if(event==='join')return s.active?s:{...initial(s.caseId),active:true,zone:'gate',notice:zoneFor(s,'gate').message};
 if(event==='guest_mode')return {...s,bounty:false,social:false,notice:'Guest Mode. Fictional challenge and ally signal are off. Earned stamps remain in this tab.'};
 if(event==='exit')return {...initial(s.caseId),notice:'Session ended. Presence and challenge cleared. No information was transmitted.'};
 if(!s.active){if(event==='zone'&&Object.prototype.hasOwnProperty.call(zones,arg)&&arg!=='sanctuary')return reduce(reduce(s,'join'),'zone',arg);return s;}
 if(event==='social'&&!s.paused)return {...s,social:!s.social,notice:s.social?'Optional ally signal disabled.':'Optional synthetic ally signal enabled. No information is transmitted.'};
 if(event==='zone'&&Object.prototype.hasOwnProperty.call(zones,arg)){
   if(s.paused&&arg!=='sanctuary')return {...s,notice:'Session paused. Resume first or leave.'};
   return {...s,zone:arg,bounty:arg==='sanctuary'?false:s.bounty,paused:arg==='sanctuary',social:arg==='sanctuary'?false:s.social,notice:zoneFor(s,arg).message};
 }
 if(event==='answer'&&!s.paused&&zoneFor(s,s.zone).quest&&!s.collected.includes(s.zone)){
   const z=zoneFor(s,s.zone);
   if(!Number.isInteger(arg)||arg<0||arg>=z.choices.length)return s;
   if(arg!==z.answer)return {...s,notice:'Not quite. '+z.hint};
   const completed=[...s.collected,s.zone];
   return {...s,collected:completed,notice:completed.length===3?('Guest pass restored! '+(s.caseId==='ghost-machine'?'Source, credit and exit stamps collected. The next chapter belongs to you.':'All three stamps collected. Save your pass or choose a new route.')):z.stamp+' earned. Choose another stop, or take a break.'};
 }
 if(event==='challenge'&&!s.paused&&s.zone!=='sanctuary'){
   return {...s,bounty:!s.bounty,notice:s.bounty?'The fictional challenge has been resolved.':'Story bounty active: an NPC is looking for the story artifact. This is narrative state only; no person is being tracked.'};
 }
 if(event==='resume'&&s.paused)return {...s,zone:'gate',paused:false,bounty:false,notice:'Resumed at the arrival gate. Previous clues remain earned.'};
 return s;
}
function restore(obj){
 if(!obj||obj.schema!=='loptrlab.synthetic-checkpoint.v1'||obj.story!=='gerryland-after-hours'||obj.version!==1||!Object.prototype.hasOwnProperty.call(zones,obj.zone)||!Array.isArray(obj.completed)||obj.completed.length>3||typeof obj.challenge!=='boolean'||typeof obj.paused!=='boolean')throw Error('Invalid checkpoint');
 const caseId=obj.caseId===undefined?defaultCase:obj.caseId;
 if(!validCase(caseId))throw Error('Invalid checkpoint');
 const completed=obj.completed;
 if(new Set(completed).size!==completed.length||completed.some(k=>!Object.prototype.hasOwnProperty.call(zones,k)||!zones[k].quest)||obj.paused!==(obj.zone==='sanctuary')||(obj.paused&&obj.challenge))throw Error('Invalid checkpoint');
 return {...initial(caseId),active:true,zone:obj.zone,collected:[...completed],bounty:obj.challenge,paused:obj.paused,notice:'Fictional checkpoint restored. Optional ally signal remains off.'};
}
function checkpoint(s){return {schema:'loptrlab.synthetic-checkpoint.v1',story:'gerryland-after-hours',version:1,caseId:s.caseId||defaultCase,zone:s.zone,completed:[...s.collected],challenge:s.bounty,paused:s.paused};}
function companionModeForHash(hash){
 if(hash==='#guest-mode'||hash==='')return 'guest';
 if(/^#(?:original-game|route|route-title|mission|contacts|germ-handoff|options|city-cases|demo-finish|ghost-in-machine|bellhop-blues|ghost-roadbook)$/.test(hash))return 'game';
 return null;
}
if(typeof module!=='undefined')module.exports={initial,reduce,checkpoint,restore,zones,cases,zoneFor,companionModeForHash};
if(!root||!root.document||!root.document.getElementById('manual-game'))return;
const $=id=>root.document.getElementById(id);let state=initial();
const stops=[...root.document.querySelectorAll('[data-zone]')];const player=!!$('demo-social');
const terminal=$('field-input'), device=$('field-device');
const terminalEnabled=!!(terminal&&device&&$('field-select'));
let menu='stops', index=0, lastZone=null, lastCase=defaultCase;
const stopKeys=Object.keys(zones);
const profiles={
 dial:{engraving:'ROTARY SIGNAL',hint:'Turn left or right, then press the centre to select.',prev:'‹',next:'›',select:'●',prevLabel:'Turn back',nextLabel:'Turn forward',selectLabel:'Press select'},
 slide:{engraving:'KEYPAD DISPATCH',hint:'Choose a numbered stop or reply directly using the numbered keys.',prev:'‹',next:'›',select:'OK',prevLabel:'Previous',nextLabel:'Next',selectLabel:'Confirm'},
 keyboard:{engraving:'ARCHIVE CONSOLE',hint:'Use numbered stop keys or the lettered reply keys. Enter confirms the highlighted choice.',prev:'‹',next:'›',select:'Enter',prevLabel:'Previous',nextLabel:'Next'},
 arcade:{engraving:'ARCADE SIGNAL',hint:'Use the directional controls and A to confirm.',prev:'‹',next:'›',select:'A',prevLabel:'Left',nextLabel:'Right',selectLabel:'Confirm'},
 standard:{engraving:'ACCESS TERMINAL',hint:'Plain-language buttons. The full clue route is always available.',prev:'Previous',next:'Next',select:'Select'}
};
function fieldItems(){return menu==='answers'&&zoneFor(state,state.zone)?.quest?zoneFor(state,state.zone).choices:stopKeys.map(k=>zoneFor(state,k).label)}
function fieldRender(){
 if(!terminalEnabled)return;
 const z=zoneFor(state,state.zone);
 if(lastZone!==state.zone){lastZone=state.zone;menu=z?.quest&&!state.collected.includes(state.zone)?'answers':'stops';index=0;}
 if(!state.active||state.paused||!z?.quest||state.collected.includes(state.zone)) {if(menu!=='stops'){menu='stops';index=0;}}
 const items=fieldItems(); index=(index+items.length)%items.length;
 const profile=Object.prototype.hasOwnProperty.call(profiles,device.value)?device.value:'dial';
 $('device-shell').dataset.profile=profile;
 $('field-style').textContent=profiles[profile].hint+' This is a browser simulation, not original firmware.';
 if($('field-engraving'))$('field-engraving').textContent=profiles[profile].engraving;
 if($('field-progress'))$('field-progress').textContent=state.collected.length+' / 3 stamps · Virtual';
 if($('field-case-title'))$('field-case-title').textContent=cases[state.caseId||defaultCase].title;
 $('field-prev').textContent=profiles[profile].prev;
 $('field-next').textContent=profiles[profile].next;
 $('field-select').textContent=profiles[profile].select;
 for(const key of ['prev','next','select'])$('field-'+key).setAttribute('aria-label',profiles[profile][key+'Label']||profiles[profile][key]);
 if($('field-feedback'))$('field-feedback').textContent=/Not quite|stamp earned|Guest pass restored/i.test(state.notice)?state.notice:'';
 const directKeys=['keyboard','slide'].includes(profile);
 if($('field-answer-options')){const numbered=directKeys;$('field-answer-options').hidden=!numbered;$('field-answer-options').textContent=numbered?items.map((x,i)=>(menu==='answers'&&profile==='keyboard'?String.fromCharCode(65+i):i+1)+'. '+x).join('\n'):'';}
 if($('field-number-keys'))$('field-number-keys').hidden=!directKeys;
 for(let n=1;n<=5;n++){const key=$('field-key-'+n);if(!key)continue;key.hidden=!directKeys||n>items.length;const letter=menu==='answers'&&profile==='keyboard'?String.fromCharCode(64+n):String(n);key.textContent=letter;key.setAttribute('aria-label',(menu==='answers'?'Choose answer ':'Choose stop ')+letter);}
 $('field-menu-label').textContent=menu==='answers'?'Choose an answer':'Choose a stop';
 $('field-selection').textContent=(index+1)+' of '+items.length+' · '+items[index];
 $('field-prompt').textContent=menu==='answers'?z.message+' '+z.riddle:'Choose a stop or return to your existing route.';
}
if(terminalEnabled){
 terminal.hidden=false;
 device.addEventListener('change',fieldRender);
 function startCase(next){if(mode!=='game'||!validCase(next))return;closeRoute();lastZone=null;menu='stops';index=0;dispatch('new_case',next);if($('field-selection')?.focus)$('field-selection').focus();}
 if($('start-case')&&$('field-case'))$('start-case').addEventListener('click',()=>startCase($('field-case').value));
 if($('start-ghost-case')){$('start-ghost-case').hidden=false;$('start-ghost-case').addEventListener('click',()=>startCase('ghost-machine'));}
 function chooseDirect(n){
   if(mode!=='game'||!['keyboard','slide'].includes(device.value)||n<1||n>fieldItems().length)return;
   index=n-1;
   if(menu==='answers')dispatch('answer',index);
   else{const key=stopKeys[index];selectZone(key);menu=zoneFor(state,key).quest&&!state.collected.includes(key)?'answers':'stops';index=0;fieldRender();}
 }
 for(let n=1;n<=5;n++){
   const key=$('field-key-'+n);
   if(key)key.addEventListener('click',()=>chooseDirect(n));
 }
 const handset=$('field-handset');
 if(handset)handset.addEventListener('keydown',e=>{
   if(e.altKey||e.ctrlKey||e.metaKey||!['keyboard','slide'].includes(device.value)||mode!=='game')return;
   const v=e.key.toUpperCase();
   const n=/^[1-5]$/.test(v)?Number(v):menu==='answers'&&device.value==='keyboard'&&/^[ABC]$/.test(v)?v.charCodeAt(0)-64:0;
   if(n&&n<=fieldItems().length){e.preventDefault();chooseDirect(n);}
 });
 $('field-prev').addEventListener('click',()=>{index--;fieldRender();});
 $('field-next').addEventListener('click',()=>{index++;fieldRender();});
 $('field-stops').addEventListener('click',()=>{menu='stops';index=0;fieldRender();});
 $('field-select').addEventListener('click',()=>{
   if(mode!=='game')return;
   if(menu==='answers'){
     dispatch('answer',index);
   }else{
     const key=stopKeys[index];
     selectZone(key);
     menu=zoneFor(state,key).quest&&!state.collected.includes(key)?'answers':'stops';
     index=0;fieldRender();
   }
 });
}

const guestPane=$('guest-mode'), gamePane=$('original-game'), modeStatus=$('companion-mode-status');
const modeLinks=[...root.document.querySelectorAll('[data-companion-mode]')];
const switchEnabled=!!(guestPane&&gamePane&&modeStatus&&$('mode-guest-control')&&$('mode-game-control'));
let mode=switchEnabled?'guest':'game';
function setMode(next,{focus=false}={}){
 if(!switchEnabled||!['guest','game'].includes(next))return;
 if(next==='guest'){
   $('bellhop-intro-player')?.pause?.();
   if(mode!=='guest')state=reduce(state,'guest_mode');
 }
 if(next==='game'&&mode==='guest'&&state.notice.startsWith('Guest Mode.'))state={...state,notice:state.paused?'Game Mode. Your sanctuary pause is still active.':state.active?'Game Mode resumed. '+state.collected.length+' of 3 stamps retained.':'Open a city stop to begin.'};
 mode=next;
 guestPane.hidden=mode!=='guest';
 gamePane.hidden=mode!=='game';
 const guestButton=$('mode-guest-control'),gameButton=$('mode-game-control');
 guestButton.classList.toggle('button',mode==='guest');
 guestButton.classList.toggle('secondary',mode!=='guest');
 gameButton.classList.toggle('button',mode==='game');
 gameButton.classList.toggle('secondary',mode!=='game');
 guestButton.setAttribute('aria-current',mode==='guest'?'true':'false');
 gameButton.setAttribute('aria-current',mode==='game'?'true':'false');
 modeStatus.textContent=mode==='guest'?'Guest Mode. Fictional game signals are off. '+state.collected.length+' of 3 earned stamps retained in this tab. Help is available in both modes.':'Game Mode. The fictional adventure is available. Return to Guest Mode without losing stamps. Help remains available.';
 render();
 if(focus){
   const heading=$(mode==='guest'?'guest-mode-title':'original-title');
   if(heading)heading.focus();
 }
}
if(switchEnabled){
 modeLinks.forEach(link=>link.addEventListener('click',event=>{
   if(event.ctrlKey||event.metaKey||event.shiftKey||event.altKey||event.button>0)return;
   const next=link.dataset.companionMode;
   if(next!=='guest'&&next!=='game')return;
   event.preventDefault();
   setMode(next,{focus:true});
   const hash=next==='guest'?'#guest-mode':'#original-game';
   if(root.location.hash!==hash)root.location.hash=hash;
 }));
 root.addEventListener('hashchange',()=>{
   const next=companionModeForHash(root.location.hash);
   if(next&&next!==mode){
     setMode(next);
     const target=$(root.location.hash.slice(1));
     if(target&&target.scrollIntoView)target.scrollIntoView({block:'start'});
   }
 });
}

function render(){
 const z=zoneFor(state,state.zone);$('demo-state').textContent=switchEnabled&&mode==='guest'?'GUEST MODE · GAME HELD':!state.active?'OFFLINE · JOIN WHEN READY':state.paused?'SANCTUARY · PAUSED':state.collected.length===3?'PASS RESTORED':'ONLINE · SIMULATED';
 $('demo-title').textContent=z?z.title:'Welcome, traveler.';
 $('demo-alert').textContent=state.notice;
 $('demo-zone').textContent=z?z.label:'Not joined';
 $('demo-allies').textContent=!z?'Inactive':state.paused?'Disabled':player&&!state.social?'Off · optional':z.allies+' opted-in synthetic allies';
 $('demo-tokens').textContent=state.collected.length;
 $('demo-bounty').textContent=state.paused?'Paused':state.bounty?'Fictional bounty active':'Inactive';
 $('demo-exit').disabled=!state.active;$('demo-save').disabled=!state.active;
 // Preserve the native clue disclosures; update their contents for explicitly selected cases.
 const caseId=state.caseId||defaultCase;
 if(lastCase!==caseId){
   lastCase=caseId;lastZone=null;
   if($('field-case'))$('field-case').value=caseId;
   if($('original-title'))$('original-title').textContent=cases[caseId].title;
   if($('case-intro'))$('case-intro').textContent=cases[caseId].intro+' Pause whenever you like; Guest Mode retains earned stamps in this tab.';
   if($('case-ending'))$('case-ending').textContent=cases[caseId].ending||'The next chapter is yours to choose.';
   stops.forEach(stop=>{
     const k=stop.dataset.zone,z=zoneFor(state,k);
     const name=stop.querySelector('[data-stop-name]');if(name&&z)name.textContent=String(stopKeys.indexOf(k)+1).padStart(2,'0')+' · '+z.label;
     const intro=stop.querySelector('[data-stop-intro]');if(intro&&k==='gate')intro.textContent=z.message;
     if(!z?.quest)return;
     const prompt=stop.querySelector('.player-clue > p'),question=stop.querySelector('.player-clue > h3');
     if(prompt)prompt.textContent=z.message;if(question)question.textContent=z.riddle;
     stop.querySelectorAll('details[data-answer]').forEach(answer=>{
       const n=Number(answer.dataset.answer),summary=answer.querySelector('summary'),feedback=answer.querySelector('p');
       if(summary)summary.textContent=z.choices[n];
       if(feedback)feedback.textContent=n===z.answer?'Correct. '+z.stamp+' earned.':'Not quite. '+z.hint;
       answer.open=false;
     });
     stop.open=false;
   });
 }
 $('route-progress').textContent=state.collected.length+' of 3 stamps collected. '+state.notice;
 stops.forEach(stop=>{const label=stop.querySelector('.stamp-label');if(label)label.textContent=state.collected.includes(stop.dataset.zone)?' · Stamp earned':'';});
 $('demo-finish').hidden=state.collected.length!==3;
 if(state.collected.length===3)$('demo-finish').open=true;
 $('demo-challenge').disabled=(switchEnabled&&mode==='guest')||!state.active||state.paused;$('demo-resume').disabled=(switchEnabled&&mode==='guest')||!state.active||!state.paused;
 if(player){
   $('demo-social').disabled=(switchEnabled&&mode==='guest')||!state.active||state.paused;
   $('demo-local-save').disabled=!state.active;
   $('demo-social').setAttribute('aria-pressed',String(state.social));
   $('demo-social').textContent=state.social?'Disable simulated ally signal':'Enable simulated ally signal';
   $('social-status').textContent=state.social?'On · synthetic count only; no information is shared.':'Off · no player presence is shared.';
 }
 fieldRender();
}
function dispatch(e,arg){if(switchEnabled&&mode!=='game')return;state=reduce(state,e,arg);render();}
function selectZone(key){
 if(state.paused&&key!=='sanctuary')dispatch('resume');
 dispatch('zone',key);
}
function closeRoute(){
 stops.forEach(stop=>{stop.open=false;stop.querySelectorAll('details[data-answer]').forEach(answer=>answer.open=false);});
 $('demo-finish').open=false;
}
$('choose-next-stop').onclick=e=>{e.preventDefault();$('route-title').focus();};
$('demo-exit').onclick=()=>{$('bellhop-intro-player')?.pause?.();closeRoute();dispatch('exit');};
$('demo-challenge').onclick=()=>dispatch('challenge');$('demo-resume').onclick=()=>dispatch('resume');
stops.forEach(stop=>{
 const key=stop.dataset.zone;
 stop.querySelector('summary').addEventListener('click',()=>{if(!stop.open)selectZone(key);});
 stop.querySelectorAll('details[data-answer]').forEach(answer=>{
   answer.querySelector('summary').addEventListener('click',()=>{
     if(answer.open)return;
     if(!state.active||state.zone!==key||state.paused)selectZone(key);
     dispatch('answer',Number(answer.dataset.answer));
   });
 });
});
if(player){
 $('demo-social').onclick=()=>dispatch('social');
 $('choose-checkpoint').onclick=()=>$('demo-restore').click();
 const storageKey='loptrlab.gerryland.pass.v1';
 $('demo-local-save').onclick=()=>{
   if(!state.active)return;
   try{root.localStorage.setItem(storageKey,JSON.stringify(checkpoint(state)));$('local-status').textContent='Saved in this browser. No information was sent.';}
   catch(_){$('local-status').textContent='Browser storage is unavailable. You can keep playing or export a file.';}
 };
 $('demo-local-restore').onclick=()=>{
   if(switchEnabled&&mode!=='game')return;
   try{const raw=root.localStorage.getItem(storageKey);if(!raw){$('local-status').textContent='No saved pass in this browser.';return;}
     state=restore(JSON.parse(raw));render();$('local-status').textContent='Saved pass restored. Ally signal is off.';}
   catch(_){$('local-status').textContent='Could not restore the saved pass. Your current session is unchanged.';}
 };
 $('demo-local-clear').onclick=()=>{
   try{root.localStorage.removeItem(storageKey);$('local-status').textContent='Saved pass removed from this browser.';}
   catch(_){$('local-status').textContent='Browser storage is unavailable.';}
 };
 $('demo-restore').onchange=async e=>{
   const file=e.target.files&&e.target.files[0];if(!file)return;
   try{if(file.size>16384)throw Error('Too large');const candidate=restore(JSON.parse(await file.text()));state=switchEnabled&&mode==='guest'?reduce(candidate,'guest_mode'):candidate;render();$('restore-status').textContent='Checkpoint restored. Ally signal is off.';}
   catch(_){$('restore-status').textContent='Could not restore this checkpoint. Your current session is unchanged.';}
   finally{e.target.value='';}
 };
}
$('demo-save').onclick=()=>{if(!state.active)return;const blob=new Blob([JSON.stringify(checkpoint(state),null,2)],{type:'application/json'});const u=URL.createObjectURL(blob);const a=document.createElement('a'); a.href=u;a.download='gerryland-checkpoint.json';a.click();setTimeout(()=>URL.revokeObjectURL(u),1000);};
if(switchEnabled)setMode(companionModeForHash(root.location.hash)||'guest');else render();
if(mode==='game'&&root.location.hash&&root.requestAnimationFrame){const target=$(root.location.hash.slice(1));if(target&&target.scrollIntoView)root.requestAnimationFrame(()=>target.scrollIntoView({block:'start'}));}
$('player-readiness').textContent='Ready. Choose a virtual handset or the plain-language route. Answer feedback is inside the handset and below each clue.';
})(typeof window==='undefined'?null:window);
