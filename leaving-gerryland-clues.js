(() => {
  const root = document.getElementById('clue-pilot');
  const data = document.getElementById('clue-story');
  const controls = document.getElementById('clue-controls');
  const narrative = document.getElementById('clue-narrative');
  const choices = document.getElementById('clue-choices');
  const reveals = document.getElementById('clue-reveals');
  const reward = document.getElementById('clue-reward');
  if (!root || !data || !window.inkjs) return;
  const cards = {
    original: ['2015 · Tumblr Girls — G-Eazy featuring Christoph Andersson', '3WxQgvuT6ZI'],
    sequel: ['2021 · Running Wild (Tumblr Girls 2) — G-Eazy featuring Kossisko', 'f0uOJCotU8o'],
    remix: ['2026 · Tumblr Girls (Remix) — G-Eazy × TWINSICK featuring Christoph Andersson', 'nK1Sbf0m-W4']
  };
  let story;
  const seen = new Set();
  function reveal(key) {
    if (seen.has(key) || !Object.hasOwn(cards, key)) return;
    seen.add(key);
    const [label, id] = cards[key];
    const article = document.createElement('article');
    article.className = 'card';
    const title = document.createElement('h4');
    title.textContent = label;
    const link = document.createElement('a');
    link.href = 'https://www.youtube.com/watch?v=' + id;
    link.textContent = 'Watch on YouTube: ' + label;
    article.append(title, link);
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = 'Load official video';
    button.addEventListener('click', () => {
      const frame = document.createElement('iframe');
      frame.title = label;
      frame.src = 'https://www.youtube-nocookie.com/embed/' + id;
      frame.width = '640';
      frame.height = '360';
      frame.loading = 'lazy';
      frame.referrerPolicy = 'strict-origin-when-cross-origin';
      frame.allowFullscreen = true;
      const wrapper = document.createElement('div');
      wrapper.className = 'oracle-video';
      wrapper.append(frame);
      article.append(wrapper);
      button.disabled = true;
      frame.focus();
    }, {once:true});
    article.append(document.createElement('br'), button);
    reveals.append(article);
  }
  function unlockPitch() {
    if (seen.size !== Object.keys(cards).length || !reward.hidden) return;
    const heading = document.createElement('h3');
    heading.textContent = 'You found the invitation.';
    const description = document.createElement('p');
    description.textContent = 'Now you have the production pitch. Share it if you wish, or simply take your next step.';
    const download = document.createElement('a');
    download.className = 'cta lab-primary';
    download.href = 'assets/editorial/the-signal-between-us-pitch-and-pilot.pdf';
    download.download = 'the-signal-between-us-pitch-and-pilot.pdf';
    download.textContent = 'Download the pitch & pilot brief (PDF, 2 pages)';
    const alternative = document.createElement('a');
    alternative.href = 'PITCH-ONE-SHEET.html';
    alternative.textContent = 'Read the accessible HTML story pitch';
    const paragraph = document.createElement('p');
    paragraph.append(alternative);
    const invitation = document.createElement('p');
    const inquiry = document.createElement('a');
    inquiry.href = 'COLLABORATION.html';
    inquiry.textContent = 'Suggest a 15-minute conversation or leave feedback';
    invitation.append('See a fit? ', inquiry, '. The response is entirely optional.');
    reward.append(heading, description, download, paragraph, invitation);
    reward.hidden = false;
  }
  function advance() {
    narrative.replaceChildren();
    choices.replaceChildren();
    while (story.canContinue) {
      const line = story.Continue().trim();
      if (line) {
        const p = document.createElement('p');
        p.textContent = line;
        narrative.append(p);
      }
      for (const tag of story.currentTags || []) {
        if (tag.startsWith('reveal:')) reveal(tag.slice(7));
        if (tag === 'reward:pitch') unlockPitch();
      }
    }
    for (const choice of story.currentChoices) {
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = choice.text;
      button.addEventListener('click', () => { story.ChooseChoiceIndex(choice.index); advance(); narrative.focus(); });
      choices.append(button);
    }
  }
  function reset() {
    story = new inkjs.Story(JSON.parse(data.textContent));
    seen.clear();
    reveals.replaceChildren();
    reward.replaceChildren();
    reward.hidden = true;
    advance();
    narrative.focus();
  }
  try {
    story = new inkjs.Story(JSON.parse(data.textContent));
    controls.hidden = false;
    document.getElementById('clue-reset').addEventListener('click', reset);
    advance();
  } catch {
    controls.hidden = true;
  }
})();
