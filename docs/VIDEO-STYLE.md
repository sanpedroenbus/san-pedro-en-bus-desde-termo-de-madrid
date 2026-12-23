# Video style

How San Pedro en Bus videos look, read and sound, so the next one matches the last. Based on the 19.5-second reel made on 2026-12-23. Site colors and components live in [DESIGN.md](../DESIGN.md); product rules in [PRODUCT.md](../PRODUCT.md). Where they disagree with this file, they win.

## Story

One idea per scene, five scenes at most:

1. **Hook:** a question a rider answers "yes" to. "¿Te pasó hoy?"
2. **Reveal:** the name and the mission line.
3. **In use:** the real app doing the real thing, one tap at a time.
4. **Proof:** what becomes public because of it.
5. **Close:** why it matters, then the web address, @sanpedroenbus and the disclaimer.

## Prose

- Costa Rican Spanish with voseo: "Reportá", "Seguinos", "contanos".
- Short statements a rider would say out loud, up to about six words on screen. "Anónimo. Sin cuenta." "Y queda a la vista."
- Sentence case with a full stop. Capitals only for a flyer-style headline.
- Direct and civic. No satire, and no jokes at the expense of drivers, passengers or anyone else.
- Never name the bus company, and never look affiliated with one.
- Reuse the app's own words (problem names, mission, success message) from `src/lib/i18n/messages/es.ts` instead of rewriting them.
- The close always shows: `Proyecto ciudadano, no afiliado a ninguna empresa de transporte`.
- The post text repeats the hook, says what the app does, gives the address and disclaimer, and ends with a few local hashtags.

## Honesty

- Show real screens, recorded again whenever the site's design changes.
- Show only real counts, with their dates. If a number is small, show it small.
- Never submit a report to the live site to film it. Record against a server with the live credentials blanked (see `playwright.config.ts`) and recreate the success message with the app's own text.
- No faces, plates or personal data that identify a rider or driver.

## Look

Canvas: 1080×1920, 30 fps.

| Piece | Value |
|---|---|
| Lime | `#d2de24`, only with ink on it, never white text |
| Ink | `#11110f` |
| White | `#ffffff`, text on dark scenes |
| Font | Anton Regular for all video text. Never bolder: it has one weight |
| Text inside app screens | Whatever the app uses; do not restyle it |

Text sizes that fill the width without touching the edges:

| Text | Size |
|---|---|
| Hook, two short lines | 230 px |
| Closing line, three lines | 152 px |
| App name | 138 px |
| One-line headline, about 20 characters | 126 px |
| One-line headline, about 23 characters | 96 px |
| Mission line, Instagram handle | 72 px |
| Web address | 66 px |
| Problem labels | 46 px |
| Disclaimer | 40 px, the minimum |

- **Dark scenes** open and close the video: blurred street footage at night under a dark layer, white text, lime details.
- **Light scenes** sit in the middle: flat lime, ink text, no gradients or textures.
- Keep text at least 60 px from the sides, and out of the top and bottom 220 px, where Instagram puts its own buttons.
- The logo is lime with an ink bus on dark scenes, and inverted on lime, where the normal one disappears.
- The phone is a plain black frame 760 px wide. Taps are a lime circle with an ink outline.
- Problem labels tilt 1 to 3 degrees. Nothing else is tilted at rest.
- Route colors only identify routes, as on the site.

## Rhythm

- Find the music's tempo first and lay the scenes on it. Every cut falls on the first beat of a bar.
- Small things (labels, taps) land on drum hits.
- The strongest musical change goes with the change from dark to lime.
- Text enters in about 0.3 s, sliding up a little or popping in, then stays still to be read.
- Leave the web address on screen for at least 1.5 s.

Reference timing at 78 BPM, 4 beats per bar:

| Scene | Bars | Seconds |
|---|---|---|
| Hook, drums only | 1 | 0.0–3.1 |
| Reveal, full band enters | 1 | 3.1–6.2 |
| In use | 2 | 6.2–12.3 |
| Proof | 1 | 12.3–15.4 |
| Close, and the final hit rings out | 1 + tail | 15.4–19.5 |

## Sound

- One groove with drums, low and steady. No voice-over so far.
- Cut on the bar and prefer one long unbroken stretch to many joins. End on the track's own ending, not a fade in the middle of a phrase.
- Loudness about −14 LUFS, peaks below −1 dBFS.
- Before posting, know who made the track and whether it can be used. Put any credit its licence requires in the post text.

## Before posting

- [ ] Watched once with sound, on a phone.
- [ ] No headline wraps, touches an edge or hides behind the phone.
- [ ] App screens match the current site.
- [ ] Disclaimer, address and handle are readable.
- [ ] A cover image is chosen; the first frame is nearly empty.
- [ ] Music credit checked.

## Where the files are

Videos, their source and their sound stay on the owner's PC in `brag-output*/`, which git ignores there. Do not commit them: this repository is public, and the music may not be ours to share.
