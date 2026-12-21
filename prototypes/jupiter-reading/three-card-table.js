(() => {
  const opening = document.getElementById('opening');
  const table = document.getElementById('table');
  const result = document.getElementById('reading-result');
  const buttons = document.getElementById('buttons');
  const controls = document.getElementById('reading-controls');
  const status = document.getElementById('status');
  const artwork = {
    back: {src: '../../assets/jupiter/back.webp', alt: 'Face down: a silver Jupiter glyph over a violet star field'},
    Book: {src: '../../assets/jupiter/book.webp', alt: 'Book: an open book in grass, with a Ten of Diamonds inset'}
  };
  const cardLabels = {Heart: 'Heart · Jack of Hearts', Key: 'Key · Eight of Diamonds'};
  const positions = ['situation', 'obstacle', 'advice'];
  const names = {book: 'Book', heart: 'Heart', key: 'Key'};
  const slotFor = name => document.getElementById('slot-' + name);
  let story, lensSnapshot = null, endingBlock = null, reveals = 0;
  const data = JSON.parse(document.getElementById('compiled-story').textContent);

  function art(holder, key, label) {
    holder.replaceChildren();
    const asset = artwork[key];
    const fallback = () => {
      const text = document.createElement('span');
      text.textContent = cardLabels[key] || label;
      holder.replaceChildren(text);
    };
    if (!asset || typeof asset.src !== 'string' || typeof asset.alt !== 'string') return fallback();
    const img = document.createElement('img');
    img.src = asset.src;
    img.alt = asset.alt;
    img.addEventListener('error', fallback, {once: true});
    holder.append(img);
  }
  function control(label, action) {
    const element = document.createElement('button');
    element.className = 'cta';
    element.type = 'button';
    element.textContent = label;
    element.addEventListener('click', action);
    buttons.append(element);
  }
  function section(level, title, id) {
    const block = document.createElement('section');
    block.className = 'jupiter-step';
    const heading = document.createElement(level);
    heading.id = id;
    heading.tabIndex = -1;
    heading.textContent = title;
    block.setAttribute('aria-labelledby', id);
    block.append(heading);
    return {block, heading};
  }
  function paragraph(body, value) {
    const p = document.createElement('p');
    const prefix = ['Moral:', 'Lenormand picture:', 'Cardology inset:'].find(word => value.startsWith(word));
    if (prefix) {
      const strong = document.createElement('strong');
      strong.textContent = prefix;
      p.append(strong, value.slice(prefix.length));
    } else p.textContent = value;
    body.append(p);
  }
  function show(moveFocus = true) {
    const tags = new Map();
    const lines = [];
    let pairLine = null;
    while (story.canContinue) {
      const content = story.Continue().trim();
      let pairTurn = false;
      for (const tag of story.currentTags || []) {
        const separator = tag.indexOf(':');
        if (separator === -1) continue;
        const key = tag.slice(0, separator).trim();
        tags.set(key, tag.slice(separator + 1).trim());
        if (key === 'pair') pairTurn = true;
      }
      if (content && pairTurn) pairLine = content;
      else if (content) lines.push(content);
    }
    const slotName = tags.get('slot'), cardId = tags.get('card');
    const slot = slotName && slotFor(slotName);
    const stepId = slot ? 'details-' + slotName : lensSnapshot ? 'reading-ending' : 'reading-opening';
    const {block, heading} = section(slot ? 'h3' : 'h2', tags.get('heading') || 'The reading', stepId);
    const pairQuestion = pairLine ? lines.pop() : null;
    lines.forEach(line => paragraph(block, line));
    if (slot) {
      if (positions[reveals] !== slotName || Number(tags.get('reveal')) !== reveals + 1 || !names[cardId]) throw Error('Unexpected Ink reveal');
      reveals++;
      table.querySelectorAll('.jupiter-slot').forEach(item => item.removeAttribute('data-active'));
      slot.setAttribute('data-active', 'true');
      const holder = slot.querySelector('.jupiter-card');
      holder.dataset.face = 'up';
      slot.dataset.card = cardId;
      art(holder, names[cardId], names[cardId]);
      slot.append(block);
      if (pairLine) {
        const pairedIds = tags.get('pair').split('+');
        if (reveals !== 3 || pairedIds.length !== 2 || pairedIds.some(id => !table.querySelector('[data-card="' + id + '"]'))) throw Error('Unexpected Ink pair');
        const paired = section('h2', 'Book + Key', 'reading-pair');
        paragraph(paired.block, pairLine.replace(/^Book \+ Key:\s*/, ''));
        paragraph(paired.block, pairQuestion);
        result.append(paired.block);
        pairedIds.forEach(id => {
          const badge = document.createElement('p');
          badge.className = 'jupiter-pair-label';
          badge.textContent = 'Pair: Book + Key';
          table.querySelector('[data-card="' + id + '"]').append(badge);
        });
      }
    } else if (lensSnapshot) {
      endingBlock = block;
      result.append(block);
    } else opening.append(block);
    (slot && pairLine ? result.lastElementChild : block).append(controls);
    drawControls();
    if (moveFocus) heading.focus();
  }
  function drawControls() {
    buttons.replaceChildren();
    const choices = story.currentChoices;
    if (reveals === 3 && choices.length === 4) lensSnapshot = story.state.ToJson();
    for (const choice of choices) control(choice.text, () => { story.ChooseChoiceIndex(choice.index); show(); });
    if (!choices.length && endingBlock) control('Return to the lens choices', () => {
      result.querySelector('[aria-labelledby="reading-pair"]').append(controls);
      endingBlock.remove();
      endingBlock = null;
      story.state.LoadJson(lensSnapshot);
      drawControls();
      buttons.firstElementChild.focus();
      status.textContent = 'The same three cards are still on the table. Choose another lens.';
    });
    control('Start over', () => reset(true));
    status.textContent = '';
  }
  function reset(focus) {
    story = new inkjs.Story(data);
    opening.replaceChildren();
    result.replaceChildren();
    reveals = 0;
    lensSnapshot = endingBlock = null;
    positions.forEach(position => {
      const slot = slotFor(position);
      slot.removeAttribute('data-active');
      delete slot.dataset.card;
      slot.querySelectorAll('.jupiter-step, .jupiter-pair-label').forEach(item => item.remove());
      const holder = slot.querySelector('.jupiter-card');
      holder.dataset.face = 'down';
      art(holder, 'back', 'Face down');
    });
    show(focus);
  }
  try { reset(false); table.hidden = false; controls.hidden = false; }
  catch (error) {status.textContent = 'Could not start the interactive reading. Open “Read the sample without interaction” below.';}
})();
