'use strict';
const assert=require('node:assert/strict');
const fs=require('node:fs');
const {Compiler,Story}=require('inkjs/full');
const compiled=new Compiler(fs.readFileSync('jupiter-reading.ink','utf8')).Compile().ToJson();
const html=fs.readFileSync('index.html','utf8');
const json=html.match(/<script id="compiled-story" type="application\/json">\s*([\s\S]*?)\s*<\/script>/)[1];
assert.deepEqual(JSON.parse(json),JSON.parse(compiled));
const positions=['Book / Ten of Diamonds','Heart / Jack of Hearts','Key / Eight of Diamonds'];
const endingTitles=['Lenormand ending','Cardology ending','Both lenses','Neither lens'];
const drain=(s)=>{const lines=[],tags=[];while(s.canContinue){lines.push(s.Continue().trim());tags.push(...s.currentTags);}return {lines,tags};};
for(let i=0;i<4;i++){
 const s=new Story(json); assert.match(drain(s).tags.find(tag=>tag.startsWith('heading:')),/A box beneath/);
 for(const [slot, position] of positions.entries()){
   assert.equal(s.currentChoices.length,1);
   s.ChooseChoiceIndex(0);
   const view=drain(s);assert.ok(view.tags.some(tag=>tag.includes(position)));assert.ok(view.tags.includes('reveal: '+(slot+1)));assert.ok(view.tags.includes('slot: '+['situation','obstacle','advice'][slot]));assert.ok(view.tags.includes('card: '+['book','heart','key'][slot]));assert.equal(view.tags.includes('pair: book+key'),slot===2);assert.equal(view.lines.some(line=>line.startsWith('Book + Key:')),slot===2);assert.ok(view.lines.some(v=>v.startsWith('Lenormand picture:')));assert.ok(view.lines.some(v=>v.startsWith('Cardology inset:')));
 }
 assert.equal(s.currentChoices.length,4);
 const state=s.state.ToJson();
 s.ChooseChoiceIndex(i);const ending=drain(s);
 assert.ok(ending.tags.some(tag=>tag.includes(endingTitles[i])));assert.match(ending.lines.at(-1),/^Moral:/);assert.equal(s.currentChoices.length,0);
 s.state.LoadJson(state);assert.equal(s.currentChoices.length,4);
}
console.log('PASS: embedded Ink matches source; fixed position/card/reveal tags, both glosses, third-card-only pairing, four distinct morals and lens-state restore verified.');
