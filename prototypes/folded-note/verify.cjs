const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const {Compiler, Story} = require('inkjs/full');
const program = fs.readFileSync(path.join(__dirname, 'the-folded-note.ink'), 'utf8');
const compiled = new Compiler(program).Compile().ToJson();
const build = () => new Story(compiled);
function page(story) {
  const text = story.ContinueMaximally();
  assert.equal(story.currentErrors?.length ?? 0, 0);
  return {text, labels: story.currentChoices.map(c => c.text)};
}
function pick(story, regex) {
  const matches=story.currentChoices.filter(c=>regex.test(c.text));
  assert.equal(matches.length,1,String(regex));
  story.ChooseChoiceIndex(matches[0].index);
  return page(story);
}
const decks=[
 [/Choose Solo/, /Switch to Features/, ['The Mirror', 'The Cost', 'The Believer']],
 [/Choose Features/, /Switch to Solo/, ['The Ambassador', 'The Pivot', 'The Declaration']]
];
const orders=[[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]];
for(const [choose,switchDeck,names] of decks) for(const order of orders){
 const story=build();
 assert.match(page(story).text,/no money changes hands/);
 pick(story,/Keep my question/);
 let p=pick(story,choose);
 for(const [seen,index] of order.entries()){
   assert.equal(p.labels.filter(l=>l.startsWith('Turn over')).length,3-seen);
   p=pick(story,new RegExp('Turn over the '+['left','middle','right'][index]));
   assert.ok(p.text.includes(names[index]));
   assert.match(pick(story,/Ask for a clarifier/).text,/Clarifier/);
   p=pick(story,/Choose the next card/);
 }
 assert.equal(p.labels.filter(l=>l.startsWith('Turn over')).length,0);
 assert.equal(p.labels.filter(l=>l.startsWith('Revisit')).length,3);
 pick(story,/Ask a new question/);
 p=pick(story,/What limit/);
 assert.match(p.text,/Your lens: What limit/);
 assert.equal(p.labels.filter(l=>l.startsWith('Revisit')).length,3);
 p=pick(story,switchDeck);
 assert.equal(p.labels.filter(l=>l.startsWith('Turn over')).length,3);
 pick(story,/Turn over the middle/); 
 pick(story,/Choose the next card/);
 p=pick(story,/Switch to/);
 assert.equal(p.labels.filter(l=>l.startsWith('Turn over')).length,0);
 p=pick(story,/Leave the table/);
 assert.match(p.text,/No bet, no debt/);
 assert.deepEqual(p.labels,[]);
}
for(const edge of ['question','menu','card','clarifier']){
 const story=build(); page(story);
 if(edge!=='question') {pick(story,/What is worth/);pick(story,/Choose Solo/);}
 if(edge==='card'||edge==='clarifier') pick(story,/Turn over the right/);
 if(edge==='clarifier') pick(story,/Ask for a clarifier/);
 assert.deepEqual(pick(story,/Leave the table/).labels,[]);
}
fs.writeFileSync(path.join(__dirname,'compiled.json'),compiled);
console.log('PASS: both decks × all six reveal orders, clarifiers, exits, switching, and no redraw after changing questions.');
