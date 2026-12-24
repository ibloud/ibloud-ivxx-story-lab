/* Synthetic game reducer; no network, location, identity or permission accesses. */
(function(root){
const zones={
 gate:{label:'Arrival gate',title:'Welcome to the grid.',message:'Your optional assignment begins here. Choose a cultural stop or take the accessible manual route.',allies:0,quest:false},
 market:{label:'Fremont East',title:'Quest nearby.',message:'A fictional venue signal offers a local-business clue. Complete it at your own pace.',allies:1,quest:true},
 museum:{label:'Neon history stop',title:'A piece of the past.',message:'Discover the story behind a historic sign. You can complete this clue remotely.',allies:1,quest:true},
 lounge:{label:'Listening room',title:'Opt-in allies nearby.',message:'Three synthetic teammates have checked into this venue. No identity or position is exposed.',allies:3,quest:true},
 sanctuary:{label:'Staffed sanctuary',title:'Gameplay paused.',message:'Challenge alerts are disabled. Rest or choose to leave. This is only a simulated pause, not a physical safety guarantee.',allies:0,quest:false}
};
function initial(){return {active:false,zone:null,collected:[],bounty:false,paused:false,social:false,notice:'Start the simulation.'}}
function reduce(s,event,arg){
 if(event==='join')return s.active?s:{...initial(),active:true,zone:'gate',notice:zones.gate.message};
 if(event==='exit')return {...initial(),notice:'Session ended. Presence and challenge cleared. No information was transmitted.'};
 if(!s.active)return s;
 if(event==='social'&&!s.paused)return {...s,social:!s.social,notice:s.social?'Optional ally signal disabled.':'Optional synthetic ally signal enabled. No information is transmitted.'};
 if(event==='zone'&&Object.hasOwn(zones,arg)){
   if(s.paused&&arg!=='sanctuary')return {...s,notice:'Session paused. Resume first or leave.'};
   return {...s,zone:arg,bounty:arg==='sanctuary'?false:s.bounty,paused:arg==='sanctuary',social:arg==='sanctuary'?false:s.social,notice:zones[arg].message};
 }
 if(event==='collect'&&!s.paused&&zones[s.zone].quest&&!s.collected.includes(s.zone)){
   return {...s,collected:[...s.collected,s.zone],notice:'Clue completed. One fictional token earned; no purchase or prize of value.'};
 }
 if(event==='challenge'&&!s.paused&&s.zone!=='sanctuary'){
   return {...s,bounty:!s.bounty,notice:s.bounty?'The fictional challenge has been resolved.':'Story bounty active: an NPC is looking for the story artifact. This is narrative state only; no person is being tracked.'};
 }
 if(event==='resume'&&s.paused)return {...s,zone:'gate',paused:false,bounty:false,notice:'Resumed at the arrival gate. Previous clues remain earned.'};
 return s;
}
function restore(obj){
 if(!obj||obj.schema!=='loptrlab.synthetic-checkpoint.v1'||obj.story!=='gerryland-after-hours'||obj.version!==1||!Object.hasOwn(zones,obj.zone)||!Array.isArray(obj.completed)||obj.completed.length>3||typeof obj.challenge!=='boolean'||typeof obj.paused!=='boolean')throw Error('Invalid checkpoint');
 const completed=obj.completed;
 if(new Set(completed).size!==completed.length||completed.some(k=>!Object.hasOwn(zones,k)||!zones[k].quest)||obj.paused!==(obj.zone==='sanctuary')||(obj.paused&&obj.challenge))throw Error('Invalid checkpoint');
 return {...initial(),active:true,zone:obj.zone,collected:[...completed],bounty:obj.challenge,paused:obj.paused,notice:'Fictional checkpoint restored. Optional ally signal remains off.'};
}
function checkpoint(s){return {schema:'loptrlab.synthetic-checkpoint.v1',story:'gerryland-after-hours',version:1,zone:s.zone,completed:[...s.collected],challenge:s.bounty,paused:s.paused};}
if(typeof module!=='undefined')module.exports={initial,reduce,checkpoint,restore,zones};
if(!root||!root.document)return;
const $=id=>root.document.getElementById(id);let state=initial();
const stops=[...root.document.querySelectorAll('[data-zone]')];const player=!!$('demo-social');
function render(){
 const z=zones[state.zone];$('demo-state').textContent=!state.active?'OFFLINE · JOIN WHEN READY':state.paused?'SANCTUARY · PAUSED':'ONLINE · SIMULATED';
 $('demo-title').textContent=z?z.title:'Welcome, traveler.';
 $('demo-alert').textContent=state.notice;
 $('demo-zone').textContent=z?z.label:'Not joined';
 $('demo-allies').textContent=!z?'Inactive':state.paused?'Disabled':player&&!state.social?'Off · optional':z.allies+' opted-in synthetic allies';
 $('demo-tokens').textContent=state.collected.length;
 $('demo-bounty').textContent=state.paused?'Paused':state.bounty?'Fictional bounty active':'Inactive';
 $('demo-join').disabled=state.active;$('demo-exit').disabled=!state.active;$('demo-save').disabled=!state.active;
 $('demo-collect').disabled=!state.active||state.paused||!z.quest||state.collected.includes(state.zone);
 $('demo-challenge').disabled=!state.active||state.paused;$('demo-resume').disabled=!state.active||!state.paused;
 if(player){
   $('demo-social').disabled=!state.active||state.paused;
   $('demo-local-save').disabled=!state.active;
   $('demo-social').setAttribute('aria-pressed',String(state.social));
   $('demo-social').textContent=state.social?'Disable simulated ally signal':'Enable simulated ally signal';
   $('social-status').textContent=state.social?'On · synthetic count only; no information is shared.':'Off · no player presence is shared.';
 }
 stops.forEach(b=>{b.disabled=!state.active||(state.paused&&b.dataset.zone!=='sanctuary');b.setAttribute('aria-pressed',String(state.zone===b.dataset.zone));});
}
function dispatch(e,arg){state=reduce(state,e,arg);render();}
$('demo-join').onclick=()=>dispatch('join');$('demo-exit').onclick=()=>dispatch('exit');
$('demo-collect').onclick=()=>dispatch('collect');$('demo-challenge').onclick=()=>dispatch('challenge');$('demo-resume').onclick=()=>dispatch('resume');
stops.forEach(b=>b.onclick=()=>dispatch('zone',b.dataset.zone));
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
   try{if(file.size>16384)throw Error('Too large');const candidate=restore(JSON.parse(await file.text()));state=candidate;render();$('restore-status').textContent='Checkpoint restored. Ally signal is off.';}
   catch(_){$('restore-status').textContent='Could not restore this checkpoint. Your current session is unchanged.';}
   finally{e.target.value='';}
 };
}
$('demo-save').onclick=()=>{if(!state.active)return;const blob=new Blob([JSON.stringify(checkpoint(state),null,2)],{type:'application/json'});const u=URL.createObjectURL(blob);const a=document.createElement('a'); a.href=u;a.download='gerryland-checkpoint.json';a.click();setTimeout(()=>URL.revokeObjectURL(u),1000);};
render();
})(typeof window==='undefined'?null:window);
