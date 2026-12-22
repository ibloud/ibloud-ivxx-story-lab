const fs = require('node:fs');
const assert = require('node:assert/strict');
const { Compiler } = require('inkjs/full');
const { Story } = require('inkjs');
const html = fs.readFileSync('ENDLESS-SUMMER.html', 'utf8');
const data = JSON.parse(html.match(/<script id="clue-story" type="application\/json">([\s\S]*?)<\/script>/)[1]);
assert.deepEqual(JSON.parse(new Compiler(fs.readFileSync('leaving-gerryland-clues.ink', 'utf8')).Compile().ToJson()), data);
let paths = 0, completed = 0, exits = 0;
function visit(indices) {
  const story = new Story(data), reveals = [];
  let rewards=0;
  let output = '';
  const drain = () => {
    while (story.canContinue) {
      output += story.Continue();
      for (const tag of story.currentTags || []) { if (tag.startsWith('reveal:')) reveals.push(tag.slice(7)); if(tag==='reward:pitch') rewards++; }
    }
  };
  drain();
  assert.equal(reveals.length,0);
  for (const index of indices) { story.ChooseChoiceIndex(index); drain(); }
  assert.deepEqual(reveals, ['original','sequel','remix'].slice(0,reveals.length));
  if (story.currentChoices.length) {
    assert.equal(rewards,0);
    for (const c of story.currentChoices) visit([...indices,c.index]);
  } else {
    paths++;
    assert.match(output,/The exit is still free/);
    if (output.includes('next chapter belongs to her')) {completed++;assert.equal(reveals.length,3);assert.equal(rewards,1);} else {exits++; assert.equal(rewards,0);}
  }
}
visit([]);
assert.equal(completed,3);
assert.equal(paths,12);
assert.equal(exits,9);
console.log('PASS: all 12 paths, 3 completions, 9 optional exits, completion-only pitch rewards, ordered reveals, compiled JSON exact match');
