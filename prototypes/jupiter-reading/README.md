# Jupiter Lenormand · A three-card reading

Private review workflow; no homepage, sitemap, credits-page, site-wide styling, or production changes. This is one authored spread, not a randomizer, commercial fortune-telling product, or universal definition of either tradition.

## Source authority

Creative direction and Jupiter deck design: Dominique Devereaux / I. B. Loud IVXX. The [public Jupiter guide](../../jupiter-lenormand.html) documents how the two lenses differ. The companion working guide gives the three positions (p. 7), Book / Ten of Diamonds (p. 15), Heart / Jack of Hearts (p. 36) and Key / Eight of Diamonds (p. 38). The underlying guide is not redistributed here. This fictional caretaker story, four alternative morals and implementation were drafted with AI assistance for review, not attributed as original deck text. No deck-face photographs, external runtime requests, data collection, or saved questions.

## Try or verify

- Open this draft's rendered `/prototypes/jupiter-reading/` route. The existing Story Lab stylesheet is the only stylesheet, and added rules are scoped to this route. The public-code preview uses placeholders. A private owner-only HTML copy can define `window.JUPITER_ARTWORK` before the player script with keys `back`, `Book`, `Heart`, `Key`, each containing `src` and `alt`; do not commit those image files or image data. Open “Read without interaction (reveals the endings)” if JavaScript is unavailable. Players choose a What-Next action before the relevant lens is named. A result reflects the decision made in this scene only; it is not a prediction, assessment, or personality type.
- For editing, open `jupiter-reading.ink` in [Inky](https://www.inklestudios.com/ink/). The JSON in `index.html` is compiled with the same inkjs 2.4.0 package as the existing Folded Note prototype. The browser includes that package's MIT-licensed runtime and copyright notice. The runtime is bundled so the route makes no third-party requests to run the demo.
- From this directory, `npm install --no-save inkjs@2.4.0` then `node verify.cjs`. It recompiles the Ink, checks the embedded JSON, checks explicit Ink `slot`, `card`, `reveal` and `pair` tags, traverses the same three reveals and all four neutral action labels, linked scene reflections and endings, and restores the lens-choice checkpoint.
- Browser keyboard and narrow viewport checks do not establish native VoiceOver acceptance. The deterministic fixture deliberately excludes full-deck shuffle, online generation, account, payments, and production release.
