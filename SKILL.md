---
name: apple-design
description: Apple / iOS 26 "Liquid Glass" design system for everything visual the user asks for — websites, web apps, dashboards, landing pages, PDF notes and handouts (syllabus notes, study guides, reports), slides / PPT / presentations, posters and icons. Use it by DEFAULT whenever the user asks for a website, a PDF, notes, a document to print, a PPT or a presentation, even if they do not mention Apple, glass or a style. It carries the distilled HIG, WWDC25 (219, 356, 220, 359) and WWDC23 10078 guidance, exact tokens, a tested web kit, a tested PDF kit, and hard-won build lessons.
---

# Apple design (Liquid Glass)

Every website, PDF and presentation should look like Apple's iOS 26 / macOS 26 design
without the user having to ask. Apply this skill unless they ask for a different style.
Paths below are relative to this skill's folder (`<skill>`).

## Pick the medium

| Asked for | Start from | Read |
|---|---|---|
| Website, web app, dashboard | `assets/web-starter.html` + `assets/liquid-glass.css` + `assets/liquid-glass.js` | `references/principles.md` §1–5, `references/tokens.md` |
| PDF, notes, handout, report, guide | `assets/notes-template.html` + `assets/print.css`, then `scripts/html_to_pdf.mjs` | `references/tokens.md` §4 (print text styles) |
| PPT / slides | see "Slides" below | `references/tokens.md` (slide text styles) |
| Icon, app icon | `references/principles.md` §11–12 | |

`references/principles.md` is the distilled HIG + WWDC guidance (glass, layout, colour, dark
mode, materials, typography, motion, SF Symbols → Lucide, app icons, accessibility).
`references/tokens.md` holds the exact colours, materials, type scales, radii and springs.

## The ten rules

1. Glass is the **navigation layer** only (toolbars, tab bars, sheets, menus, floating
   buttons). Content sits on **standard material** (frosted cards). Never glass on glass:
   things inside a card get fills.
2. Lensing at the rim, clear centre; glass materialises (scale + blur), never just fades.
3. Thickness follows size: small controls thin, panels thicker, sheets/menus thickest.
4. If text behind glass is readable, the glass is too thin: raise blur, then tint.
5. One accent, used for the primary action only. System hues are fills, not text; mix them
   toward black (light) / white (dark) for text.
6. Bold, left-aligned titles; SF type scale; sentence case; numbers in SF Pro Rounded, tabular.
7. A wallpaper of soft system-hue blooms gives the glass something to bend.
8. Springs, not easings (smooth / snappy / bouncy / gel / quick in tokens.md); nothing
   oscillating near 0.2 Hz; honour reduce motion / transparency / increase contrast.
9. Concentric corners: inner radius = outer radius − padding. Capsules for touch controls.
10. Light and dark are both first-class; check both before handing anything over.

## Hard-won lessons (do not relearn these)

- **backdrop-filter pair:** write `-webkit-backdrop-filter` FIRST with the same value as the
  `backdrop-filter` after it. Lightning CSS (Tailwind 4 / Next / Vite) keeps only the last
  line; the other order shipped with no blur in Chrome, Edge and Firefox.
- **Lens `url()` goes LAST** in the backdrop-filter list, after the blur, or sharp text leaks
  through the rim in Chrome.
- **Turbopack cache** can serve stale CSS: `rm -rf .next/cache/turbopack` and rebuild. Keep one
  `@layer components` block (Turbopack drops a second).
- **PDF via Chrome:** `-apple-system` is unknown to Chrome → name the fonts ("SF Pro Text"…).
  No blurred box-shadows, no gradients with transparency on cards/chips (they become tiled
  bitmaps that show seams in Preview) — use flat translucent fills with a lit rim. `@page`
  margin 0 top/sides + fixed `.wallpaper` = full bleed; an 11 mm bottom margin keeps Chrome's
  page counters; `box-decoration-break: clone` repeats padding on every page. All of this is
  already in `assets/print.css`.
- `file://` previews in the app's browser are static snapshots; serve over HTTP to run JS.

## PDF workflow

1. Copy `assets/print.css` and `assets/notes-template.html` into the output folder.
2. Replace the content, keeping the parts: cover, contents, cards by kind (`k-def` definition,
   `k-key` key idea, `k-eg` example, `k-warn` trap, `k-tip` exam tip, `k-formula`, `k-note`,
   `k-sum`, `k-q`), tables, `pre` code with Xcode colours, SVG figures using the `node`/`bar`/
   `edge` classes, summary ticks, practice questions with `.answer`.
3. Set the running footer in the page's `<style>` (see the comment at the top of print.css).
4. `node <skill>/scripts/html_to_pdf.mjs notes.html notes.pdf --png`
5. LOOK at the page PNGs (`notes-pages/`), fix orphans (`.with-next`, `.new-page`), re-render.
   Themes: `<html class="dark">` (night reading), `class="paper"` (ink saver), `no-answers`.

## Slides

`scripts/glass_deck.mjs` is not written yet. Until then: build the deck with pptxgenjs (see the
pptx skill), 16:9, SF Pro Display / Text, slide text styles from tokens.md. Use a wallpaper of
blooms as the background picture and frosted panes (white ~75%, lit 1pt rim, 0.2–0.28 in
radius); planned approach: render each slide's wallpaper + glass panes in Chrome with
liquid-glass.css (`--screenshot`, 1920×1080) as the slide background, and put native
editable text on top.

## Before handing over

Light and dark checked · contrast ≥ 4.5:1 for text · one accent · no glass on glass ·
backdrop-filter pairs in the right order · fonts named for print · looked at the rendered
output, not just the code.
