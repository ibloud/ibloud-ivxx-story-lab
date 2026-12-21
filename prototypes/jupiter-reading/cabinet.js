(() => {
  const opening = document.getElementById('opening');
  const table = document.getElementById('table');
  const result = document.getElementById('reading-result');
  const buttons = document.getElementById('buttons');
  const controls = document.getElementById('reading-controls');
  const status = document.getElementById('status');
  const artwork = {
    back: {src: 'assets/jupiter/back.webp', alt: 'Face down: a silver Jupiter glyph over a violet star field'},
    Book: {src: 'assets/jupiter/book.webp', alt: 'Book: an open book in grass, with a Ten of Diamonds inset'}
  };
  const cardLabels = {Heart: 'Heart · Jack of Hearts', Key: 'Key · Eight of Diamonds'};
  const positions = ['situation', 'obstacle', 'advice'];
  const names = {book: 'Book', heart: 'Heart', key: 'Key'};
  const slotFor = name => document.getElementById('slot-' + name);
  let story, activeStep = null, finished = false, reveals = 0;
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
    const prefix = ['Moral:', 'Picture:', 'Playing-card inset:'].find(word => value.startsWith(word));
    if (prefix) {
      const strong = document.createElement('strong');
      strong.textContent = prefix;
      if (prefix === 'Moral:') p.className = 'jupiter-moral';
      p.append(strong, value.slice(prefix.length));
    } else p.textContent = value;
    body.append(p);
  }
  function show(moveFocus = true) {
    const tags = new Map(), lines = [];
    while (story.canContinue) {
      const content = story.Continue().trim();
      for (const tag of story.currentTags || []) {
        const separator = tag.indexOf(':');
        if (separator !== -1) tags.set(tag.slice(0, separator).trim(), tag.slice(separator + 1).trim());
      }
      if (content) lines.push(content);
    }
    const position = tags.get('slot'), id = tags.get('card');
    const slot = position && slotFor(position);
    const isEnding = tags.get('ending') === 'yes';
    let focusTarget;
    if (slot) {
      if (positions[reveals] !== position || Number(tags.get('reveal')) !== reveals + 1 || !names[id]) throw Error('Unexpected Ink reveal');
      reveals++;
      table.querySelectorAll('.jupiter-slot').forEach(item => item.removeAttribute('data-active'));
      slot.setAttribute('data-active', 'true');
      const holder = slot.querySelector('.jupiter-card');
      holder.dataset.face = 'up';
      slot.dataset.card = id;
      art(holder, names[id], names[id]);
      const {block, heading} = section('h4', tags.get('heading'), 'details-' + position);
      lines.forEach(line => paragraph(block, line));
      slot.append(block);
      activeStep = block;
      focusTarget = heading;
    } else if (isEnding) {
      finished = true;
      const {block, heading} = section('h3', tags.get('heading'), 'reading-ending');
      lines.forEach(line => {
        if (line === 'How your answers shaped the story') {
          const h = document.createElement('h4');
          h.textContent = line;
          block.append(h);
        } else paragraph(block, line);
      });
      block.classList.add('cabinet-ticket');
      result.append(block);
      activeStep = block;
      focusTarget = heading;
    } else if (!activeStep || tags.get('intro') === 'yes') {
      const isIntro = tags.get('intro') === 'yes';
      const {block, heading} = section('h3', (isIntro ? lines.shift() : tags.get('heading')) || 'The reading', 'reading-opening');
      lines.forEach(line => paragraph(block, line));
      opening.replaceChildren(block);
      table.hidden = !isIntro;
      controls.dataset.menu = String(!isIntro);
      activeStep = block;
      focusTarget = heading;
    }
    activeStep.append(controls);
    buttons.replaceChildren();
    for (const choice of story.currentChoices) control(choice.text, () => {
      story.ChooseChoiceIndex(choice.index);
      show();
    });
    if (finished) control('Ask another question', () => reset(true));
    if (moveFocus) (focusTarget || buttons.firstElementChild)?.focus();
  }
  function reset(focus) {
    story = new inkjs.Story(data);
    table.before(controls);
    opening.replaceChildren();
    result.replaceChildren();
    reveals = 0;
    activeStep = null;
    finished = false;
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
  try { reset(false); controls.hidden = false; }
  catch (error) {status.textContent = 'Could not start the interactive reading. Open the sample ending below.';}
})();
