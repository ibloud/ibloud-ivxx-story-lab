/* Synthetic game reducer; no network, location, identity or permission accesses. */
(function(root){
const zones={
 gate:{label:'Arrival gate',title:'Welcome to the grid.',message:'Your optional assignment begins here. Choose a cultural stop or take the accessible manual route.',allies:0,quest:false},
 market:{label:'Fremont East',title:'Quest nearby.',message:'A fictional venue signal offers a local-business clue. Complete it at your own pace.',allies:1,quest:true},
 museum:{label:'Neon history stop',title:'A piece of the past.',message:'Discover the story behind a historic sign. You can complete this clue remotely.',allies:1,quest:true},
 lounge:{label:'Listening room',title:'Opt-in allies nearby.',message:'Three synthetic teammates have checked into this venue. No identity or position is exposed.',allies:3,quest:true},
 sanctuary:{label:'Staffed sanctuary',title:'Gameplay paused.',message:'Challenge alerts are disabled. Rest or choose to leave. This is only a simulated pause, not a physical safety guarantee.',allies:0,quest:false}
};
function initial(){return {active:false,zone:null,collected:[],bounty:false,paused:false,notice:'Start the simulation.'}}
function reduce(s,event,arg){
 if(event==='join')return s.active?s:{...initial(),active:true,zone:'gate',notice:zones.gate.message};
 if(event==='exit')return {...initial(),notice:'Session ended. Presence and challenge cleared. No information was transmitted.'};
 if(!s.active)return s;
 if(event==='zone'&&zones[arg]){
   if(s.paused&&arg!=='sanctuary')return {...s,notice:'Session paused. Resume first or leave.'};
   return {...s,zone:arg,bounty:arg==='sanctuary'?false:s.bounty,paused:arg==='sanctuary',notice:zones[arg].message};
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
function checkpoint(s){return {schema:'loptrlab.synthetic-checkpoint.v1',story:'gerryland-after-hours',version:1,zone:s.zone,completed:[...s.collected],challenge:s.bounty,paused:s.paused};}
if(typeof module!=='undefined')module.exports={initial,reduce,checkpoint,zones};
if(!root||!root.document)return;
const $=id=>root.document.getElementById(id);let state=initial();
const stops=[...root.document.querySelectorAll('[data-zone]')];
function render(){
 const z=zones[state.zone];$('demo-state').textContent=!state.active?'OFFLINE · JOIN WHEN READY':state.paused?'SANCTUARY · PAUSED':'ONLINE · SIMULATED';
 $('demo-title').textContent=z?z.title:'Welcome, traveler.';
 $('demo-alert').textContent=state.notice;
 $('demo-zone').textContent=z?z.label:'Not joined';
 $('demo-allies').textContent=!z?'Inactive':state.paused?'Disabled':z.allies+' opted-in synthetic allies';
 $('demo-tokens').textContent=state.collected.length;
 $('demo-bounty').textContent=state.paused?'Paused':state.bounty?'Fictional bounty active':'Inactive';
 $('demo-join').disabled=state.active;$('demo-exit').disabled=!state.active;$('demo-save').disabled=!state.active;
 $('demo-collect').disabled=!state.active||state.paused||!z.quest||state.collected.includes(state.zone);
 $('demo-challenge').disabled=!state.active||state.paused;$('demo-resume').disabled=!state.active||!state.paused;
 stops.forEach(b=>{b.disabled=!state.active||(state.paused&&b.dataset.zone!=='sanctuary');b.setAttribute('aria-pressed',String(state.zone===b.dataset.zone));});
}
function dispatch(e,arg){state=reduce(state,e,arg);render();}
$('demo-join').onclick=()=>dispatch('join');$('demo-exit').onclick=()=>dispatch('exit');
$('demo-collect').onclick=()=>dispatch('collect');$('demo-challenge').onclick=()=>dispatch('challenge');$('demo-resume').onclick=()=>dispatch('resume');
stops.forEach(b=>b.onclick=()=>dispatch('zone',b.dataset.zone));
$('demo-save').onclick=()=>{if(!state.active)return;const blob=new Blob([JSON.stringify(checkpoint(state),null,2)],{type:'application/json'});const u=URL.createObjectURL(blob);const a=document.createElement('a'); a.href=u;a.download='gerryland-checkpoint.json';a.click();setTimeout(()=>URL.revokeObjectURL(u),1000);};
render();
})(typeof window==='undefined'?null:window);
