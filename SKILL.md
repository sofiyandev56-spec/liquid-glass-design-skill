---
name: apple-design
description: The default design skill for everything visual — websites, web apps, landing pages, dashboards, UI components, animation, PDF notes and handouts, reports, slides / PPT, posters and icons — in Apple's iOS 26 "Liquid Glass" style. Use it by DEFAULT whenever the user asks for any of these, even if they do not mention Apple, glass or a style. Also use it to review or audit a UI or screenshot, to add, fix or review motion and gestures, to make a web app feel native on a phone, and to make a design look hand-built rather than AI-generated. Combines tested web, PDF and slide kits (websites get ray-traced WebGL glass via the <liquid-glass> component) with HIG review lenses, design-engineering and motion craft, and a checker for generic-AI tells.
---

# Apple design (Liquid Glass)

Everything visual should look like it was made by a good designer working in Apple's iOS 26 /
macOS 26 language, without the user having to ask. Apply this unless they ask for another style.
Paths are relative to this skill's folder (`<skill>`). Open only what the task needs.

## 1. Pick the job

| Asked for | Start from | Read |
|---|---|---|
| Website, landing page, portfolio, product page | `assets/glass-scene-starter.html` (ray-traced `<liquid-glass>` hero); `assets/hero-editorial.html` for a product cut-out hero | **`references/webgl-glass.md`**, **`references/craft.md`**, then the web app row |
| Web app, dashboard, product UI | `assets/web-starter.html` + `assets/liquid-glass.css` + `assets/liquid-glass.js`; a `<liquid-glass>` scene wherever glass sits over an image or video | `references/web.md`, `references/webgl-glass.md` §2, `references/principles.md` §1–5, `references/tokens.md` |
| "Looks AI-made", "make it premium", redesign | audit first, then rebuild | `references/craft.md`, `scripts/slop_check.mjs` |
| Review or audit a design, screenshot or code | | `references/review/review.md` |
| Animation, transitions, gestures, drag, sheets | | §4 below, then the one file it routes to |
| Feels wrong on a phone, PWA | | `references/emil/mobile-native.md` |
| PDF, notes, handout, report | `assets/notes-template.html` + `assets/print.css`, or Markdown | §6 below, `references/tokens.md` §4 |
| PPT, slides, presentation | `assets/deck-outline.json` | §7 below |
| Icon, app icon | | `references/principles.md` §11–12 |
| SwiftUI or React Native / Expo code | | `references/native/write-swift.md`, `references/native/animate-expo.md` |
| Flutter, Tauri, Electron | | `references/review/cross-platform.md` |

## 2. The rules

1. Glass is the **navigation layer** only (toolbars, tab bars, sheets, menus, floating
   buttons). Content sits on standard material or plain space. Never glass on glass.
2. Glass **bends at the rim** and stays clear in the centre. Blur alone reads as fog. It needs
   something behind it worth bending. **On websites, draw it with `<liquid-glass>`**, the
   ray-traced WebGL component (`references/webgl-glass.md`), over a real photo, video or the
   product-coloured aurora. Use the CSS kit only where glass must show live page content
   (sticky bars over scrolling content, menus, sheets) and in PDFs and slides.
3. Thickness follows size: small controls thin, panels thicker, sheets and menus thickest. If
   text behind glass is readable, raise blur, then tint.
4. One accent, for the primary action and status. System hues are fills, not text.
5. Bold titles, size-specific tracking (tight when large), sentence case, tabular numbers.
6. Concentric corners: inner radius = outer radius − padding. Capsules for touch controls.
7. Respond on press, keep motion short and interruptible, and animate nothing used 100 times a
   day or started from the keyboard.
8. Light and dark are both first-class. Contrast ≥ 4.5:1. Targets ≥ 44 px. Honour reduced
   motion, reduced transparency and increased contrast.
9. **Never invent** a statistic, review, logo, price or spec. Missing facts get a visible
   placeholder or a question.
10. Structure must carry information. A card, number, eyebrow, icon or arrow that says nothing
    is removed.

## 3. Not looking AI-generated

Before designing a page, write: the product's single job, 4–6 colours from its world, the type,
**one** signature element. If the same plan would suit another product, change it.

Do not ship: arrows on buttons, dots between words, eyebrows everywhere, cream backgrounds, an
italic accent word, sparkles, card soup, "seamless / elevate / unlock", 01-02-03 on
non-sequences, pulsing dots, pastel glow blobs, Instrument Serif, coloured left borders, three
icon cards, a pill over the headline, invented stats, two-word sentences, fade-up on every
section, dithered photos. Table with replacements and the six-step premium hero:
`references/craft.md`.

## 4. Motion

Decide in this order: should it move at all (how often is it seen)? what is the purpose? Then:

| Motion | Use |
|---|---|
| Press | at once on press-down. Plain controls `scale(0.97)`, 100–160 ms; Liquid Glass controls swell on a spring (built into `<liquid-glass>`; `.glass-interactive` in the CSS kit) |
| Enter and exit | `cubic-bezier(0.23, 1, 0.32, 1)`; menus 150–250 ms; sheets and drawers up to 500 ms; exit faster than enter |
| Move on screen | `cubic-bezier(0.77, 0, 0.175, 1)` |
| Drag, swipe, flick, anything grabbed | spring, hand off release velocity. Bounce **only** after momentum |
| Popover, menu | grows from its trigger; never from `scale(0)` |

Animate `transform` and `opacity`. No `ease-in`, no `transition: all`. Hover effects sit inside
`@media (hover: hover) and (pointer: fine)`.

Route to one file in `references/emil/`:

| Task | File |
|---|---|
| Build an animation | `animate.md` (+ `animate-recipes.md`) |
| Gesture physics, springs, momentum, rubber-banding | `fluid-interfaces.md`, `gestures.md` |
| Review motion code | `review-animations.md` (+ `review-animations-standards.md`) |
| Several elements entering together | `choreograph.md` |
| Janky, dropping frames | `animation-performance.md` |
| Jumps when interrupted | `interrupt-ui.md` |
| Too much motion / not enough / audit a codebase | `remove-animations.md`, `find-animation-opportunities.md`, `improve-animations.md` |
| "What is that effect called?" | `animation-vocabulary.md` |
| Component polish (popover, tooltip, toast, clip-path) | `design-engineering.md`, `ui-cheatsheet.md` |
| Content jumping on load | `fix-layout-shift.md` |
| Stress with long names, empty and huge data | `break-ui.md` |
| Choosing a library | `pick-ui-library.md`, `ask-sonner.md` |
| Compare several versions | `prototype.md` |
| Save the user's corrections as rules | `learn-taste.md` |

## 5. When the sources disagree

This skill merges several authors. In order:

1. The user's request and the project's existing design system.
2. Accessibility floors (rule 8).
3. The rules here. The files under `references/emil/` and `references/review/` were written as
   separate skills: where they say "this skill", read "this file", and where they conflict with
   this page, this page wins.

Settled conflicts:

- **Wallpaper blooms** (`.ambient`): fine behind app screens, slides and notes, so glass has
  something to bend. Never behind a marketing hero; use imagery and one directional light.
  The same goes for `<liquid-glass>`'s `aurora` backdrop: a marketing scene gets the product's
  photo or video; the aurora, recoloured with `colors`, is for app screens and demos.
- **Which glass engine:** `<liquid-glass>` (WebGL) for every website glass element over a
  backdrop it can paint; the CSS kit where the glass must show the page itself. Never both on
  one element. `craft.md` §4's old "WebGL is never for ordinary controls" no longer applies.
- **Glass beyond navigation:** the component's demos put glass on notifications and players.
  Floating ones are fine (iOS draws them in glass); cards in the page's flow stay material.
- **Springs vs curves:** curves for ordinary enter and exit, springs for anything touched.
  The kit's `linear()` springs are for its glass controls.
- **Appearance switch:** websites may offer one (default: follow the system). Native Apple apps
  should not.
- **Scroll reveals:** one authored reveal at most, never on every section.
- **Eyebrows, numbering, dot separators:** allowed in documents and app screens where they carry
  real information (a date, a unit, an ordered step). The tells are about decoration.

## 6. PDF

1. Copy `assets/print.css` and `assets/notes-template.html` into the output folder.
2. Replace the content, keeping the parts: cover, contents, cards by kind (`k-def`, `k-key`,
   `k-eg`, `k-warn`, `k-tip`, `k-formula`, `k-note`, `k-sum`, `k-q`), tables, `pre` code, SVG
   figures (`node`/`bar`/`edge`), summary ticks, practice questions with `.answer`.
3. Set the running footer in the page's `<style>` (see the top of `assets/print.css`).
4. `node <skill>/scripts/html_to_pdf.mjs notes.html notes.pdf --png`
5. LOOK at the page PNGs, fix orphans (`.with-next`, `.new-page`), re-render. Themes:
   `<html class="dark">`, `class="paper"` (ink saver), `no-answers`.

From Markdown: `npm i marked`, then
`node <skill>/scripts/md_to_pdf.mjs notes.md notes.pdf --footer "Course · Unit"`. `##` headings
become numbered sections; `> **Definition** …` (also Example, Exam tip, Watch out, Formula, Key
idea, Summary) becomes the matching card.

## 7. Slides

1. Write an outline JSON (copy `assets/deck-outline.json`). Layouts: `title`, `section`,
   `bullets`, `two-column`, `cards` (2–4), `stats` (2–4), `quote`, `code`, `closing`; any slide
   may carry `notes`. Theme `light` or `dark`, one `accent`, a `footer`.
2. `npm i pptxgenjs`, then `node <skill>/scripts/glass_deck.mjs outline.json deck.pptx --pdf`
3. LOOK at `deck-build/preview-NN.png`. Text is not auto-shrunk: at most 6 bullets of ~80
   characters, card bodies ~20 words.

Glass panes are part of each slide's background picture; text stays native and editable.

## 8. Build lessons (do not relearn these)

- Write `-webkit-backdrop-filter` FIRST, then `backdrop-filter`, same value. Lightning CSS
  keeps only the last line.
- The lens `url()` goes LAST in the filter list, after the blur.
- Turbopack can serve stale CSS (`rm -rf .next/cache/turbopack`); keep one `@layer components`.
- PDF via Chrome: name the fonts (`-apple-system` is unknown); no blurred shadows or
  transparent gradients on cards (seams in Preview). `assets/print.css` already does this.
- A later `.btn { color }` beats a single-class tint colour; check tinted buttons in light mode.
- `file://` previews in an app's browser may be static; serve over HTTP to run JS. A
  `<liquid-glass>` backdrop image also needs HTTP (and same origin or CORS), or it falls back
  to the aurora.
- `<liquid-glass>` touches `document` on import: in Next.js load it in `useEffect`, never
  during server rendering. In JSX write `glass=""`. Pin v1.1.1, not the CDN's `@1`.
- `[glass]` elements stay transparent: no `.glass` class, `backdrop-filter`, background or CSS
  press `scale` on them. Menus and tooltips go outside the scene, which clips.

## 9. Before handing over

- Looked at the rendered output, not only the code: 390 px and desktop, light and dark.
- `node <skill>/scripts/slop_check.mjs <folder>` on web UI (fix, or mark `slop-ok` with a reason).
- `node <skill>/scripts/contrast.mjs "<text>" "<background>"` for any colour you introduced.
- No glass on glass, one accent, backdrop-filter pairs in order, every number real.
- `<liquid-glass>` pages: pressed every glass control, checked Safari as well as Chromium, and
  checked text contrast over the lightest part of the backdrop (`references/webgl-glass.md` §8).
