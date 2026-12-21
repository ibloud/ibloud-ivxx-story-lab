# Jupiter Reading Cabinet

The public demo lives on [the existing Jupiter deck page](../../jupiter-lenormand.html#first-draw). Four questions reuse the same three cards: Book (Situation), Heart (Obstacle), and Key (Advice). A choice on each card affects the ending; both systems stay out of the answer labels. This is an authored reflection, not a prediction, a personality score, or a shuffle.

Dominique Devereaux / I. B. Loud IVXX designed the Jupiter deck and directed this experience. The reflection scenes and implementation were developed with AI assistance; they are not original 2019 deck text. Card art shown: the already published Jupiter back and the original Book design with the matched [Victor photograph](https://www.pexels.com/photo/opened-book-448835/). Heart and Key show names and insets, not their unverified photographs; see the [source credits](../../jupiter-lenormand-credits.html). Nothing was changed in the original deck or released book.

The Ink source here compiles to the JSON in `jupiter-lenormand.html` with `inkjs@2.4.0`. The MIT notice is included in the bundled runtime. The demo makes no third-party runtime requests, collects no questions, and saves no answers. It shares `story-lab.css` with the rest of Story Lab. A written ending is available without JavaScript.

## How the reader evolved

1. **Written Heart example.** The [Little White Book excerpt](../../jupiter-lenormand.html#book-excerpt) makes the two lenses explicit on one card. No interactive choices.
2. **Three Card Table.** [Play the archived Table](https://mreazy.loptrlab.com/prototypes/jupiter-reading/three-card-table.html) · [HTML source](three-card-table.html) · [player code](three-card-table.js). This earlier prototype tested one-at-a-time reveals, a Book + Key pairing, and four options (Lenormand, Cardology, both, or neither). Returning to the options keeps the same three cards on the table.
3. **Reading Cabinet.** The [current reader](../../jupiter-lenormand.html#first-draw) asks a question after each card. Choices build a story before the system names are revealed. The four starting questions and eight choice paths per question give 32 tested paths. This is still a fixed-hand demo, not a shuffled deck.

The archive preserves the earlier Ink story and end-of-draw behavior. It reuses the current project's shared stylesheet, MIT Ink runtime, Book art, and card back; the original illustrated private preview remains unmodified. The archived page is intentionally not a second featured reader, and its unverified Heart and Key photographs are not copied into the repository.

**Archive check:** Chromium passed keyboard focus and Tab order, three distinct reveals, no Book + Key synthesis before the third card, all four endings, returning to the lens choices without a redraw, and reset. Checked reflow at 320, 390, 768, and 1,440 CSS pixels. Native iPad/Safari and VoiceOver still need tester acceptance.
