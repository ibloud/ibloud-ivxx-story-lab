const { readFileSync } = require('node:fs');
const assert = require('node:assert/strict');
const { Compiler } = require('inkjs/full');
const source = readFileSync(new URL('./jupiter-reading.ink', 'file://' + __filename), 'utf8');
const html = readFileSync(new URL('../../jupiter-lenormand.html', 'file://' + __filename), 'utf8');
const data = JSON.parse(html.match(/<script id="compiled-story" type="application\/json">([\s\S]*?)<\/script>/)[1]);
const story = new Compiler(source).Compile();
assert.deepEqual(JSON.parse(story.ToJson()), data);
function continueText() {
  const lines = [];
  while (story.canContinue) lines.push(story.Continue());
  return lines.join('\n');
}
const endings = new Set();
for (let question = 0; question < 4; question++) {
  for (let choices = 0; choices < 8; choices++) {
    story.ResetState();
    continueText();
    assert.equal(story.currentChoices.length, 4);
    story.ChooseChoiceIndex(question);
    continueText();
    for (let card = 0; card < 3; card++) {
      assert.equal(story.currentChoices.length, 1);
      story.ChooseChoiceIndex(0);
      const reveal = continueText();
      assert.doesNotMatch(reveal, /Moral:|This reading leaned/);
      assert.equal(story.currentChoices.length, 2);
      for (const choice of story.currentChoices) assert.doesNotMatch(choice.text, /Cardology|Lenormand/i);
      story.ChooseChoiceIndex((choices >> card) & 1);
      if (card < 2) continueText();
    }
    const ending = continueText();
    assert.match(ending, /Moral:/);
    assert.match(ending, /This reading leaned (Cardology|Lenormand): [23] of 3/);
    endings.add(ending);
  }
}
assert.equal(endings.size, 32);
assert.equal((html.match(/rel="stylesheet"/g) || []).length, 1);
console.log('PASS: compiled Ink, 32 distinct endings, late lens disclosure, one stylesheet.');
