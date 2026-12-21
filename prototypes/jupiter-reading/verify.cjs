'use strict';
const assert=require('node:assert/strict');
const fs=require('node:fs');
const {Compiler,Story}=require('inkjs/full');
const compiled=new Compiler(fs.readFileSync('jupiter-reading.ink','utf8')).Compile().ToJson();
const html=fs.readFileSync('index.html','utf8');
const json=html.match(/<script id="compiled-story" type="application\/json">\s*([\s\S]*?)\s*<\/script>/)[1];
assert.deepEqual(JSON.parse(json),JSON.parse(compiled));
const positions=['Book / Ten of Diamonds','Heart / Jack of Hearts','Key / Eight of Diamonds'];
const actions=["Ask whose story can be shared","Decide how much help she can offer","Set both boundaries before opening the box","Ask what her friend wants people to find"];
const evidence=['permission first','commitment she could keep first','both what could be shared','why the notebooks should be shared'];
const endingTitles=['Lenormand ending','Cardology ending','Both lenses','Neither lens'];
const drain=(s)=>{const lines=[],tags=[];while(s.canContinue){lines.push(s.Continue().trim());tags.push(...s.currentTags);}return {lines,tags};};
for(let i=0;i<4;i++){
 const s=new Story(json); assert.match(drain(s).tags.find(tag=>tag.startsWith('heading:')),/A box beneath/);
 for(const [slot, position] of positions.entries()){
   assert.equal(s.currentChoices.length,1);
   s.ChooseChoiceIndex(0);
   const view=drain(s);assert.ok(view.tags.some(tag=>tag.includes(position)));assert.ok(view.tags.includes('reveal: '+(slot+1)));assert.ok(view.tags.includes('slot: '+['situation','obstacle','advice'][slot]));assert.ok(view.tags.includes('card: '+['book','heart','key'][slot]));assert.equal(view.tags.includes('pair: book+key'),slot===2);assert.equal(view.lines.some(line=>line.startsWith('Book + Key:')),slot===2);assert.ok(view.lines.some(v=>v.startsWith('Picture:')));assert.ok(view.lines.some(v=>v.startsWith('Playing-card inset:')));assert.doesNotMatch(view.lines.join(' '),/Lenormand|Cardology/i);
 }
 assert.equal(s.currentChoices.length,4);assert.deepEqual(s.currentChoices.map(x=>x.text),actions);
 const state=s.state.ToJson();
 s.ChooseChoiceIndex(i);const ending=drain(s);
 assert.ok(ending.tags.some(tag=>tag.includes(endingTitles[i])));assert.ok(ending.lines[0].startsWith('In this scene, you'));assert.ok(ending.lines[0].includes(evidence[i]));assert.match(ending.lines.at(-1),/^Moral:/);assert.equal(s.currentChoices.length,0);
 s.state.LoadJson(state);assert.equal(s.currentChoices.length,4);
}
console.log('PASS: embedded Ink matches source; fixed position/card/reveal tags, both glosses, third-card-only pairing, four distinct morals and lens-state restore verified.');
