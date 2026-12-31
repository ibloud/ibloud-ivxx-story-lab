# Story Lab brand guidelines

Owner direction recorded 25 December 2026. Scope: the existing IBLoud IVXX Story Lab, not the independent artists and third-party brands researched within it. Read [AGENTS.md](AGENTS.md) and the [shared ecosystem instructions](https://github.com/ibloud/ibloud.github.io/blob/main/docs/ECOSYSTEM_INSTRUCTIONS.md) first.

## Identity: enter a story, not a technical manual

The visitor should feel they have entered a music-led cinematic world, then be able to decide what to watch, play, read or develop. Dominique Devereaux / IBLoud IVXX is the creative director. Use the existing ink, jade, deep-blue and violet identity, three-pulse signal motif, and locally hosted Fraunces display type with readable system-text roles. GerryLand's independent lounge-lizard/nightlife-noir treatment and the teal NYE business comparison remain distinct scoped experiences; neither replaces Story Lab's overall theme. **Owner correction, 30 December 2026:** use neutral black and white with restrained red accents inspired by the bellboy; no brown, brass, western/saloon treatment, invented wordmark or duplicated After Hours signage. The former black/cream/brass proposal was assistant-selected, not owner direction. Reference the [2022 BEDWIN campaign](https://bedwintokyo.com/en/blogs/journal/when-youre-here-youre-home-gerryland-hotel) and [2024 jacket archive](https://gerryland.tumblr.com/post/755564134348865536/join-my-broadcast-channel-gotham). Keep the actual gothic lettering in credited editorial reference imagery; use clean, bold sans-serif live text for the independent interface, not a substitute artist mark. Preserve original source artwork colors. Use the existing artwork, verified references, and credits. No artist endorsement, likeness clearance, brand affiliation, or private claims inferred from a visual or public source.

## Material 3, adapted to our own identity

Use [Material Web's token approach](https://github.com/material-components/material-web/blob/main/docs/theming/README.md), [color pairing](https://github.com/material-components/material-web/blob/main/docs/theming/color.md), [typography](https://github.com/material-components/material-web/blob/main/docs/theming/typography.md) and [button hierarchy](https://github.com/material-components/material-web/blob/main/docs/components/button.md) as design references; do not copy another product's theme, fonts, or assets. Existing `story-lab.css` is the single maintained source. It already maps semantic surface/container, primary/on-primary, outline and shape roles. No new stylesheet, framework, theme or service is needed to apply the principles.

- One purposeful visual focal point per hero or feature. Use approved cinematic stills, intimate photography, artwork or a labeled video reference where it helps the visitor feel the story. Keep copy as live selectable text; supporting technical content belongs in appropriate production records.
- Organize by audience and task: watch/listen/play; filmmakers developing work; business/venue operators evaluating use cases; music/decks; research and source records. Lead with what the visitor can do. Preserve the existing five-item Primary navigation in its established order and use dedicated pages for distinct experiences and deck browsing. Avoid confusing them with duplicated choices or long dropdowns.
- Use a prominent primary action with a precise label and visibly distinct secondary actions. Provide a wide, readable card/grid shell with left-aligned copy, balanced spacing, adaptive columns and proportionate media; video references may sit upper right alongside deck introductions at wide widths and stack logically on narrow widths. A functional action is not a heading. Adjust columns, spacing or proportions, rather than shrinking text to fit. Keep original GerryLand play and the NYE comparison separate.
- Maintain 20px equivalent default editorial text (1.25rem at a 16px root), unitless 1.7 line height, responsive 32–48px reading titles, visible focus, 48px control targets where applicable, semantic landmarks, contrast, reduced motion and logical reading order. Display heroes, navigation and game controls have distinct roles. Test 320px, phone, tablet and desktop at normal and 200% text size; never make readability depend on a fixed height, tiny type or color alone.

## Featured event pattern

The owner approved the placement and hierarchy of the NYE invitation above “Experience our original projects” on [the Story Lab homepage](https://mreazy.loptrlab.com/#featured-nye), implemented in [PR #39](https://github.com/ibloud/ibloud-ivxx-story-lab/pull/39). The case demonstrates how to make a current invitation discoverable without displacing the original catalogue. Use the existing card and action styles, succinct event context, and clear separate labels for the free independent demo and the organizer's own RSVP. No implied affiliation or purchase required for testing.

For any date-limited feature, verify the actual event source, show the local date/time zone, make the cutoff explicit (the 2026 example closes December 31 at 9 p.m. Pacific, January 1 05:00 UTC), hide the promotion after the cutoff, and preserve its stable historical case-study URL. Test active, exact expiry, expired, open-tab timer and restored-page states. Keep date-sensitive promotion hidden by default when its availability cannot be established; retain a descriptive archive link.

## Acceptance before publication

Read the actual repo guidance and approved references; inspect the affected page, existing components and overlapping PRs. Ask before changing palette, art, character traits, scope or hosting. Make the smallest coherent correction, run `python scripts/check-site-continuity.py` for HTML/CSS/navigation changes, test real links and interaction states, and inspect rendered small/mobile, tablet and desktop layouts at normal/enlarged type. Report the exact results, including any blockers; physical iPad/Safari/VoiceOver acceptance is separate tester work. Preserve GitHub Pages at [mreazy.loptrlab.com](https://mreazy.loptrlab.com/) as production; Vercel is review-only. Avoid unnecessary previews and use an existing exact-commit review build when required. Do not merge or change infrastructure without the owner's explicit approval.


### Ghost in the Machine case (31 December 2026)
The Bellhop's approved black/white/red concept belongs only to GerryLand's game
mode. Keep the illustration proportional, the full character sheet accessible
by its image link, and its caption visible. Do not use the sheet title as a new
site wordmark. Reuse a single stylesheet and matched action groups: the new
case's primary play button and secondary story link have equal geometry, 48px
minimum targets, a 1rem gap, and stack at enlarged text. Keep Guest Mode,
existing cases, saved-pass behavior and free exit intact. Test
`node scripts/verify-gerryland-player.cjs`, site continuity, and the optional
`scripts/verify-gerryland-ghost-browser.cjs` with existing Playwright/Chromium.
No new runtime or package dependency.

### Bellhop house spots (31 December 2026)
Owner requested two fictional parody ads in actual spare game-page space, after
mission status and checkpoint controls: Mayhem-Lite jokes about the Bellhop's
borrowed confidence, and One More Encore? makes the free exit explicit. Keep
the original rubber-hose figure, taped headset, black/white/crimson palette,
and proportionate 3:2 imagery with live captions and accessible equivalent
links. Do not turn them into fake sponsor offers, gameplay controls, overlays,
or merchandise listings. Guest Mode and the separate Story Lab section stay
unchanged. Linked ads point to the existing Phuck pitch and roadbook exit.

Entry layout: pair the mode chooser and safety/help panels in one equal-width
row at tablet/desktop sizes (owner direction after viewing the iPad preview);
stack in reading order at narrow widths or enlarged text. Both panels use
matching heading hierarchy, flexible buttons and independent anchors; help
remains available in both modes and is never subordinated to gameplay.
