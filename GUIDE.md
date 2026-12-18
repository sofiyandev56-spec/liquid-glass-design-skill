# Liquid Glass Design Guide

Everything needed to build websites, PDF notes and slides in Apple's iOS 26 / macOS 26 Liquid Glass style: the rules, the build lessons, how to avoid the AI-generated look, the distilled Human Interface Guidelines and WWDC25 guidance, and the exact tokens. Give this file to an AI agent before starting a project. The motion and review libraries are separate files in the repository.

## How to use this guide

Everything visual should look like it was made by a good designer working in Apple's iOS 26 /
macOS 26 language, without the user having to ask. Apply this unless they ask for another style.
Paths are relative to this skill's folder (`<skill>`). Open only what the task needs.

### 1. Pick the job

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

### 2. The rules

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

### 3. Not looking AI-generated

Before designing a page, write: the product's single job, 4–6 colours from its world, the type,
**one** signature element. If the same plan would suit another product, change it.

Do not ship: arrows on buttons, dots between words, eyebrows everywhere, cream backgrounds, an
italic accent word, sparkles, card soup, "seamless / elevate / unlock", 01-02-03 on
non-sequences, pulsing dots, pastel glow blobs, Instrument Serif, coloured left borders, three
icon cards, a pill over the headline, invented stats, two-word sentences, fade-up on every
section, dithered photos. Table with replacements and the six-step premium hero:
`references/craft.md`.

### 4. Motion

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

### 5. When the sources disagree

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

### 6. PDF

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

### 7. Slides

1. Write an outline JSON (copy `assets/deck-outline.json`). Layouts: `title`, `section`,
   `bullets`, `two-column`, `cards` (2–4), `stats` (2–4), `quote`, `code`, `closing`; any slide
   may carry `notes`. Theme `light` or `dark`, one `accent`, a `footer`.
2. `npm i pptxgenjs`, then `node <skill>/scripts/glass_deck.mjs outline.json deck.pptx --pdf`
3. LOOK at `deck-build/preview-NN.png`. Text is not auto-shrunk: at most 6 bullets of ~80
   characters, card bodies ~20 words.

Glass panes are part of each slide's background picture; text stays native and editable.

### 8. Build lessons (do not relearn these)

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

### 9. Before handing over

- Looked at the rendered output, not only the code: 390 px and desktop, light and dark.
- `node <skill>/scripts/slop_check.mjs <folder>` on web UI (fix, or mark `slop-ok` with a reason).
- `node <skill>/scripts/contrast.mjs "<text>" "<background>"` for any colour you introduced.
- No glass on glass, one accent, backdrop-filter pairs in order, every number real.
- `<liquid-glass>` pages: pressed every glass control, checked Safari as well as Chromium, and
  checked text contrast over the lightest part of the backdrop (`references/webgl-glass.md` §8).

## Looking designed, not generated

Read this for any website, landing page, portfolio or product page, and whenever someone asks to
make a UI look less "AI". App screens, dashboards, notes and slides follow the same honesty
rules (§2: no invented numbers, no filler), but not the marketing hero recipe in §3.

Sources: three short video audits of AI-built sites and a glass demo (December 2026), written
here in our own words, and the studio method from dickwu/apple-design-skill (MIT).

### 1. Ground it in the subject first

Before any code, write five lines:

1. **Product, audience, the page's single job.**
2. **Colour:** 4–6 values with roles, light and dark, drawn from the product's own world.
3. **Type:** display, body, and (only if there is data) a utility face.
4. **Signature:** the one thing the page will be remembered by.
5. **Motion:** one moment, or none.

Then test the plan: *would I have produced this for a different product?* If yes, it is a
default. Change it. Boldness goes in one place; everything around it stays quiet.

### 2. Twenty tells of a generated site

Removing them is the floor, not the finish. `scripts/slop_check.mjs` finds most of them.

| # | Tell | Do instead |
|---|---|---|
| T01 | Arrows on every button and link (`Shop now →`, `Explore ↗`) | A verb is enough. Arrow only where direction or "leaves the site" is the information |
| T02 | Dots between words (`Swiss · Automatic · 1987`) | A sentence, a list, or real columns |
| T03 | Tiny tracked capitals above every heading | Let the heading stand. An eyebrow only when it says something true (a date, a category) |
| T04 | Warm cream background (`#F5EFE3`, `#F4F1EA`) | White, a system grouped background, or a colour that comes from the product |
| T05 | One italic "emotional" word in the headline | One voice for the whole headline |
| T06 | Sparkle icons and ✨ on things that are not AI | An icon that names the action, or none |
| T07 | Everything boxed in a bordered card | Space and alignment group things; a card only for a separate object |
| T08 | "Seamless", "elevate", "unlock", "quiet", "effortless" | Say what the thing does, in the customer's words |
| T09 | `01 / 02 / 03` on things that are not a sequence | Number only real steps or chapters |
| T10 | Pulsing green "live" dot on a static page | Show status only when something is live |
| T11 | Blurred pastel blobs behind the hero | Light with a direction: one key light, or a real image |
| T12 | Instrument Serif "editorial" headline | Choose a face for this product; the system face is a fine answer |
| T13 | Thick coloured left border on quotes and callouts | Type size, indent and space |
| T14 | Three icon–title–two-lines cards in a row | Show the product doing it; vary the layout with the content |
| T15 | "New" or "v2.0" pill above the headline | Put real news in the nav or in the copy |
| T16 | "Real craft. Real results." | Delete "real"; give the evidence |
| T17 | Round invented stats (`99.9%`, `4.9★`, `50K+`) | Real specifications from the source, or nothing. **Never invent a number** |
| T18 | Two-word sentences (`Pure sound. Every moment.`) | One full sentence that says something |
| T19 | Every section slides up and fades in on scroll | Content is just there. At most one authored reveal |
| T20 | Dithered or grainy "crafted" photo filter | Good photography, shown clean |

### 3. Clean is still forgettable: six steps for a hero

A page with no tells can still be anonymous. For a product or brand hero
(`assets/hero-editorial.html` is a working start):

1. **Monumental type.** One bold word or name, edge to edge: `clamp(5rem, 24vw, 20rem)`,
   tracking `-0.04em`, line-height `0.85`.
2. **Break the z-axis.** The product (a transparent cut-out) sits centred *over* the headline.
   Keep enough of each letter visible to read it, and keep the real `h1` text in the DOM.
3. **One key light, a real shadow.** A single off-centre radial light on the backdrop and a
   contact shadow under the product that agrees with it.
4. **Grid and air.** About 60% empty space. A few *real* specs pinned to the corners.
5. **One glass dock.** Name, price, one primary action, on a single floating Liquid Glass bar.
   Nothing else floats.
6. **One living moment.** One thing moves because the product would (a hand, a reflection that
   follows the pointer). Everything else is still. Off under reduced motion.

These are techniques, not a palette. The videos show them on near-black with an acid accent,
which is itself becoming a template. Take colour from §1. Where a brand already has an identity
the user wants kept, it wins. Without a product, use the brand's own object (logo, interface,
photograph) and never invent specifications to fill the corners.

On phones the type stays huge, specs move below the product, and the dock spans the bottom.

### 4. Real glass is not blur

`backdrop-filter: blur()` alone reads as fog: soft edges, nothing bends. Liquid Glass bends
what is behind it at the rim and stays sharp enough to show it.

- Use the kit's `.glass` with `liquid-glass.js`: it adds an SVG displacement lens in Chromium.
  Safari and Firefox get a frosted rim with a lit edge; say so, do not promise refraction there.
- The lens needs something to bend: imagery, type or a pattern behind the control. On a plain
  white page, glass is invisible and a solid control is better.
- Over imagery or giant type use `.glass.glass-clear`: it barely blurs, so the bend reads.
  Regular glass blurs by design for legibility, and its bend is faint.
- To check: put wide stripes (about 50 px) behind a clear panel. Lines should curve at the rim.
- For one showpiece, add `.glass-prism` for a colour fringe at the rim (`web.md` §1).
- **On websites the real thing is `<liquid-glass>`** (`webgl-glass.md`): ray-traced slabs that
  magnify and flip the backdrop at the rim, in every browser. It is the default for nav bars,
  buttons and controls over a hero image or video. The CSS lens above remains for glass that
  must show the live page (sticky bars over content, menus, sheets).
- Its scene paints its own backdrop, so the backdrop *is* the design: the product's photograph
  or video, dimmed with `dim` until white text passes contrast. The default rainbow `aurora`
  on a marketing hero is T11 by another name.

### 5. Copy

Buttons say what happens ("Pre-order", "Save changes"). Errors say what went wrong and what to
do. Specific beats clever. Read the page aloud: any line that could sit on a competitor's site
unchanged gets rewritten or removed.

### 6. Last look

Remove one thing. Compare the page at 390 px and 1440 px, light and dark. Run
`node scripts/slop_check.mjs <folder>`, then judge T07 and T14 by eye.

## Web: ray-traced glass for websites

Websites draw their Liquid Glass with `<liquid-glass>`, the ray-traced web component by zerowing
(`assets/vendor/zerowing-liquid-glass.js`, v1.1.1, MIT; demo at zerowing.in/glass). Each glass
element is traced as a solid, curved slab: the rim magnifies, flips and bends the backdrop, the
face catches a light that follows the pointer, and controls swell with a spring when pressed.
It is the closest thing to Apple's material that runs in a browser, and it renders the same in
Chromium, Safari and Firefox. `assets/glass-scene-starter.html` is a working page.

The CSS kit (`liquid-glass.css` / `.js`) stays for everything the component cannot do (§2).

### 1. How it works, and the one limit that shapes every page

```html
<script type="module" src="vendor/zerowing-liquid-glass.js"></script>

<liquid-glass backdrop="hero.webp" dim=".25" style="height: 100svh">
  <nav glass class="nav">…</nav>
  <h1>…</h1>
  <a glass href="/book" class="btn primary">Book a lane</a>
</liquid-glass>
```

- `<liquid-glass>` is a **scene**: it paints its own backdrop (an image, a looping muted video, or
  the animated `aurora`) into one WebGL canvas, and every descendant with the `glass` attribute
  becomes glass at that element's live size, position and `border-radius`.
- Your HTML and CSS keep the layout. Text, links and inputs on glass stay real, selectable,
  accessible DOM. The canvas is `aria-hidden`.
- **The glass bends the scene's backdrop, not the page.** WebGL cannot read the DOM, so a glass
  element shows only what its scene painted. Text, cards or other sections under it are not seen.

### 2. Which glass, where

| Situation | Use |
|---|---|
| Hero, header, banner, a full-bleed section with a photo or video | `<liquid-glass>` scene: nav, buttons, segmented control, a player or notification card on glass |
| A screen of an app or demo with no product imagery | Scene with `backdrop="aurora"` and `colors` from the product (never the default rainbow on a marketing page: craft T11) |
| A magnifier or showpiece lens | `glass-drag` with `--glass-depth: 2; --glass-dome: 2` |
| Sticky header or tab bar **over scrolling page content** | CSS kit `.toolbar.glass` / `.tab-bar.glass`: the content under it must show through |
| Menus, popovers, sheets, dialogs | CSS kit (`.glass-raised`), rendered **outside** the scene: the scene clips with `overflow: hidden` |
| Cards, lists, articles, pricing tables | Standard material (`.surface`). Never glass, in either kit |
| PDF and slides | Their own kits. The component needs a live browser |

Apple's layering still decides *what* may be glass (`SKILL.md` §2): navigation and controls that
float, plus floating notifications and players. A paragraph-filled glass panel is still wrong.

### 3. Mapping Apple's material onto the component

| Apple | Component |
|---|---|
| Small controls are thin; panels thicker; lenses thickest | Leave `--glass-depth` at `1` (it already scales with the element's size). `0.8` for a slim nav bar, `2` for a lens |
| Clear glass over rich media | Default (`--glass-frost: 0`) |
| Labels dark over light content, light over dark | Over a bright photo the glass catches a milky highlight that sinks white labels: give every glass element a neutral dark tint (`liquid-glass [glass] { --glass-tint: rgb(8 24 52 / .34) }`); the primary keeps its accent |
| Regular glass, or text that the backdrop makes hard to read | Raise `--glass-frost` to `0.35`–`0.6`, then the tint's alpha, then `dim` on the scene (the starter needed `.45` for its lede to pass 4.5:1 over bright caustics) |
| Dimming layer for bright media (about 35%) | `dim=".25"` to `".4"` on the scene |
| One accent, on the primary action's background | `--glass-tint: rgb(<accent> / .55)` on that one button only; labels stay white |
| Glass control lifts and glows on press | Built in (`--glass-press`, default `1.045`). Do not add a CSS `scale` on top |
| A control's knob on its own track | Allowed: later `glass` elements sit on top. This is the only glass on glass |
| Concentric corners, capsules for touch | Set `border-radius` as usual; the glass reads it every frame |

Leave glass elements' own `background` transparent. Give them padding, a height of at least
44 px and a `:focus-visible` outline (it draws above the glass).

### 4. API, in brief

Scene attributes: `backdrop` (`aurora` default, image URL, or `.mp4`/`.webm`), `dim` (0–0.9),
`colors` (up to four, for the aurora), `inner-light` (glows on its own), `reduce-motion`.

Element attributes: `glass` (up to 16 per scene; fewer on small GPUs; later ones on top),
`glass-drag`.

CSS custom properties on a glass element: `--glass-tint`, `--glass-depth` (1), `--glass-dome`
(1), `--glass-ior` (1.38), `--glass-frost` (0), `--glass-pull` (px the rim bulges toward the
pointer; 0 off), `--glass-lens` ("x y r", a raised disc), `--glass-glow` (1), `--glass-press`
(1.045; 1 off), `--glass-shadow` (1), `--glass-chroma` (0.008, the rim's colour split).

JavaScript: `scene.backdrop = url`; `scene.startMicrophone()` / `stopMicrophone()` (from a click
only), `scene.listen(audioNode)`, `scene.setAudio({ bands: [6 numbers], level })`, and the
`microphone-change` event. Styles are read again on any DOM mutation and every 30 frames, so
media queries and class changes apply on their own.

### 5. Accessibility (add these; the component does not)

The component already honours `prefers-reduced-motion` (everything holds still) and falls back
to frosted CSS without WebGL. Add:

```css
@media (prefers-reduced-transparency: reduce) {
  liquid-glass [glass] { background: rgb(28 28 30 / 0.94); }   /* solid, drawn over the glass */
}
@media (prefers-contrast: more) {
  liquid-glass [glass] { --glass-frost: 1; outline: 1px solid rgb(255 255 255 / 0.75); }
}
```

- Text over a scene is white by default (`color: #fff` on the host). Check contrast against the
  **lightest** part of the backdrop behind each line (`scripts/contrast.mjs`), not the average,
  and raise `dim` until it passes.
- The microphone: only from a visible control the visitor pressed, with the reason shown. Never
  on load. The component records and uploads nothing.
- `inner-light` and video backdrops are motion: one per page at most. They stop under reduced
  motion.

### 6. Frameworks

Plain HTML: one `<script type="module">`, then the markup.

**Next.js / React.** The module touches `document` when it loads, so importing it during server
rendering fails with `document is not defined`. Load it in the browser only:

```tsx
'use client';
import { useEffect } from 'react';

export function GlassScene(props: React.HTMLAttributes<HTMLElement> & { backdrop?: string; dim?: string }) {
  useEffect(() => { import('@zerowing/liquid-glass'); }, []);
  return <liquid-glass {...props} />;
}

// types/liquid-glass.d.ts
declare namespace React.JSX {
  interface IntrinsicElements {
    'liquid-glass': React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement> & {
      backdrop?: string; dim?: string; colors?: string; 'inner-light'?: string; 'reduce-motion'?: string;
    };
  }
}
```

In JSX write `glass=""` (and `glass-drag=""`), not bare `glass`. Install a pinned copy:
`npm install github:MuhammadaliMS/liquid-glass#v1.1.1`, or copy the vendored file into
`public/`. Do not load the floating CDN tag (`@1`) in production; pin `@1.1.1`.

Vue, Svelte, Astro: it is a standard custom element. Tell Vue it is one
(`compilerOptions.isCustomElement`); in Astro import it in a client `<script>`.

### 7. Traps

| Symptom | Cause | Fix |
|---|---|---|
| Backdrop shows the aurora instead of the photo | Image on another origin without CORS, or the page opened from `file://` | Serve over HTTP from the same origin, or add CORS headers |
| Glass looks doubled, foggy and too bright | A CSS kit `.glass` class (or any `backdrop-filter` / background) on a `[glass]` element | One kit per element. `[glass]` elements stay transparent |
| Glass grows twice on press | CSS `:active { transform: scale() }` on a `[glass]` element | Remove it; tune `--glass-press` |
| Menu or tooltip cut off at the hero's edge | The scene has `overflow: hidden` | Render it outside the scene (portal), in the CSS kit |
| A glass element is missing | Over 16 in the scene, or outside the scene's box | Fewer glass elements; split into scenes |
| Several heroes go blank on a phone | Too many WebGL contexts | At most three scenes per page (they pause off-screen anyway) |
| Scene stays 120 px tall when empty, or will not shrink | Built-in `min-height: 120px` | Set `min-height: 0` with your height |
| Server build fails, `document is not defined` | Imported during server rendering | §6: import in `useEffect` |
| A dark flash before the photo appears | The scene's default background (`#0a0818`) shows while the canvas fades in | Give the scene a `background` near the photo's average colour |

### 8. Check before handing over

Look at it in Chromium **and** Safari, at 390 px and desktop, light and dark system appearance,
with reduced motion, reduced transparency and increased contrast. Press every glass control.

## Web: building with the kit

How to use `assets/liquid-glass.css` and `assets/liquid-glass.js` in a plain page or a
framework app, and the traps that cost real time.

On websites, glass over a hero image, video or other backdrop is drawn by `<liquid-glass>`
(ray-traced WebGL): see `webgl-glass.md`. This kit covers the rest: glass that must show the
live page (sticky bars over scrolling content, menus, sheets), material, and the controls'
wiring.

### 1. Page anatomy

```html
<html class="light">            <!-- or "dark"; omit to follow the system -->
<link rel="stylesheet" href="liquid-glass.css">
<script src="liquid-glass.js" defer></script>
<body>
  <div class="ambient"></div>             <!-- wallpaper: the light the glass bends -->
  <header class="toolbar glass">…</header> <!-- navigation layer: Liquid Glass -->
  <main>
    <article class="surface">…</article>   <!-- content layer: standard material -->
    <ul class="list"><li class="list-row">…</li></ul>
  </main>
  <nav class="tab-bar glass" data-lg="tabs">…</nav>
</body>
```

- **Glass** (`.glass`): toolbars, tab bars, sidebars, sheets, menus, popovers, floating
  buttons. Variants: `.glass-control` (thin, capsule), `.glass-raised` (thick: sheets and
  menus), `.glass-clear` (over media, with a dim layer), `.glass-tint` (primary action only),
  `.glass-interactive` (press scale and glow).
- **Material** (`.surface`, `.list`): cards, lists and panels. Controls inside them become
  fills (`.field`, `.btn-plain`, `.surface-inset`), never more glass.
- **Controls** are wired by `data-lg`: `segmented`, `slider`, `switch`, `theme`, `tabs`,
  `stepper`. See `assets/web-starter.html` for the markup of each.
- `window.LiquidGlass` exposes `start`, `wireAll(scope)` (call after inserting markup),
  `spring(duration, bounce)` returning `{easing, duration}` for the Web Animations API,
  `stepTo(el, text, dir)`, and `lensSupported()`.

- **Rim colour split** (`.glass-prism`, opt-in): the lens bends red, green and blue by
  different amounts, so the rim shows a prism fringe like real glass while the centre is
  unchanged. It only reads with little blur (set `--glass-blur` near 0.5–4px over busy
  media), so keep it to one showpiece element and keep text on it large. Chromium only,
  like the lens; elsewhere it falls back to ordinary glass. It costs three displacement
  passes, so do not put it on anything that scrolls or animates continuously.

### 2. Tailwind 4 / Next.js

- Put the tokens in `:root` (from `tokens.md`) and map them in `@theme` so `bg-material`,
  `text-muted` and `rounded-card` exist.
- Keep **one** `@layer components` block. Turbopack silently dropped a second one.
- Render the wallpaper once in the root layout, and the lens engine once in a client
  component that runs the same code as `liquid-glass.js`.
- Radix / shadcn dialogs: give the content `glass glass-raised`, and the overlay a 25% (light)
  / 45% (dark) black dim.

### 3. Traps (each one shipped once)

| Symptom | Cause | Fix |
|---|---|---|
| No blur in Chrome, Edge and Firefox, in production only | Lightning CSS merged the pair and kept only the last line, `-webkit-backdrop-filter` | Write `-webkit-backdrop-filter` first, then `backdrop-filter`, with identical values |
| Sharp text visible through the rim of glass in Chrome | The lens `url()` came before the blur | Lens last: `blur() saturate() brightness() var(--lg-lens,)` |
| Text behind a menu sheet competes with the menu | Glass too thin | Thick tint 0.84 / 0.80 and blur 30px for raised glass; blur 12px regular |
| CSS edits do not show after rebuild | Turbopack's persistent cache | `rm -rf .next/cache/turbopack` |
| Blur does nothing inside a transformed or filtered parent | The parent became the Backdrop Root | Keep glass out of elements with `filter`, `opacity < 1`, `mask` or `will-change` |
| SVG gradients vanish | Two inline SVGs share a gradient `id` | Unique ids per SVG |
| Animations freeze in a background tab or preview | `requestAnimationFrame` is throttled there | Test in a visible tab; never keep state in rAF |
| Text in a hue fails contrast | Vivid hues are fills | Text: hue 62% + black (light), hue 72% + white (dark) |

### 4. Motion recipes

- **Materialise:** scale 0.92 → 1 and blur 8px → 0 with `snappy` (menus and dialogs carry no
  momentum, so no visible bounce); never a plain fade.
- **Selection platter** (segmented, tabs): slide with `snappy`, stretch 6–10% in the
  direction of travel with `gel`.
- **Press:** scale 1.09 on glass controls, 0.97 on material, with `quick`.
- **Value change** (stepper, totals): the old value slides out the way it came, the new one
  slides in from the other side (`stepTo`).
- **Theme switch:** a circle grows from the toggle (View Transitions) over 600 ms.
- Respect `prefers-reduced-motion`: swap movement for a 150 ms cross-fade.

### 5. Checklist

Light and dark · reduce transparency (glass becomes solid) · increase contrast · keyboard
focus rings visible on glass · 44px hit targets · nothing animates by itself near 0.2 Hz ·
built CSS checked for both backdrop-filter lines.

## Apple design principles, distilled

Everything here comes from Apple's own material: the Human Interface Guidelines pages (Color,
Dark Mode, Layout, Materials, Motion, Typography, Icons, SF Symbols, App Icons, System
Experiences) and the WWDC sessions *Meet Liquid Glass* (WWDC25-219), *Get to know the new
design system* (WWDC25-356), *Design foundations from idea to interface* (WWDC25-359), *Say
hello to the new look of app icons* (WWDC25-220) and *Design considerations for vision and
motion* (WWDC23-10078). It is paraphrased, not quoted. Where a rule was learned in practice
rather than taken from Apple, it says so.

Contents
1. Liquid Glass: what the material is and does
2. Where glass goes, and where it never goes
3. The new design system: shape, hierarchy, bars, menus
4. Design foundations: structure, navigation, content
5. Layout
6. Color
7. Dark Mode
8. Materials (the content layer)
9. Typography
10. Motion
11. Interface icons and SF Symbols
12. App icons
13. System experiences
14. Accessibility, in one place

---

### 1. Liquid Glass: what the material is and does

- **It bends light; it doesn't scatter it.** Older materials frosted what was behind them.
  Liquid Glass *lenses* it: the centre stays clear, and the bend lives in a thin bezel at the
  rim, where content is pulled and magnified. That rim refraction is what makes it read as a
  physical object rather than a blurred rectangle.
- **It appears by lensing, not fading.** Glass materialises: the bend and frost build up as
  it grows into place, and it dissolves the same way. A plain opacity fade looks wrong.
- **Highlights respond to light.** A specular rim catches a light source that moves with the
  device (and, on the web, with the pointer). The brightest points are where light enters and
  where it bounces out of the opposite edge.
- **Shadows adapt.** The shadow is stronger over text (to separate glass from it) and lighter
  over plain, light backgrounds.
- **Touch makes it glow.** Pressing glass lights it from within, starting under the finger
  and spreading outward, even to nearby glass elements.
- **It's flexible, like gel.** Interactive glass grows a little under the finger, flexes
  toward the drag, and springs back. Controls *lift into glass* while held: a switch knob or
  slider thumb turns into a clear lens and swells, so you can see the value beneath it.
- **Controls morph.** One control can turn into another (a button into the menu it opens; a
  tab bar into a smaller accessory on scroll). Menus pop open *from* their button, not from
  the screen edge.
- **Thickness scales with size.** Larger glass (menus, sheets, sidebars) behaves as thicker:
  deeper shadow, stronger lensing, softer light scattering. Small glass (toolbar buttons) is
  thin.
- **It adapts to what's behind it.** Small elements such as bars flip between a light and
  dark look depending on the content under them, so their symbols stay legible. Large
  elements (menus, sidebars) don't flip; they stay more opaque instead.
- **It has no colour of its own.** It takes colour from whatever is behind it. Tint is
  allowed, sparingly, as *coloured glass* (see section 6).

#### Variants: Regular and Clear (never mix them)
- **Regular** is the default. It blurs and adjusts the luminosity of the backdrop to keep
  text legible. Use it for anything with a lot of text: alerts, sidebars, popovers, menus.
- **Clear** is highly translucent, for controls floating over rich media (photos, video,
  maps). It needs bold, bright content on top. Over bright media, add a dimming layer of
  about 35% black behind it; over dark media, or with system playback controls, none is
  needed.
- Pick one variant per context. Regular and Clear side by side look broken.

#### Scroll edge effects
- Where floating glass controls sit over scrolling content, the content blurs and fades into
  the edge instead of meeting a hard divider line. They aren't decoration, and they don't
  darken like an overlay.
- **Soft** edge (default, mostly iOS): a gentle fade. Over dark content it dims.
- **Hard** edge (mostly macOS): a more opaque band, for pinned table headers, interactive
  text or controls without backgrounds.
- One edge effect per view. Don't stack or mix the two. Only use one where floating UI
  actually sits above content.

---

### 2. Where glass goes, and where it never goes

- **Glass is the navigation layer.** Tab bars, toolbars, sidebars, floating buttons, menus,
  popovers, sheets and alerts. It floats above the content without stealing attention from
  it.
- **Never put glass in the content layer.** Cards, list rows, table cells and page backgrounds
  use standard materials or plain surfaces. The one exception: a slider or toggle in content
  takes on glass *while it's being dragged*.
- **Never put glass on glass.** A control sitting on a pane of glass is a *fill* (a
  translucent grey shape), a tint, or a vibrant label, not a second pane. Stacked glass loses
  its hierarchy and muddies the backdrop.
- **Use it sparingly.** Limit custom glass to the most important functional elements. Too
  much glass distracts from the content it exists to serve.
- **Apply it to the control itself, not to its inner views.**
- **Avoid content/glass collisions at rest.** Content may scroll under glass, but the resting
  state (top of the page) should have nothing important hidden or crowded behind it.
- **Modal sheets** get glass plus a dimming layer behind them. Parallel tasks get natural
  separation instead of a dim. Dragging a sheet upward makes it more opaque and slightly
  larger.

---

### 3. The new design system: shape, hierarchy, bars, menus (WWDC25-356)

#### Shape and concentricity
- Three shape types:
  - **Fixed**: a constant corner radius.
  - **Capsule**: radius = half the height.
  - **Concentric**: radius = parent radius − padding between them.
- Nested shapes must be concentric, or their corners look *pinched* (inner radius too big) or
  *flared* (inner radius too small).
- On phones, controls near the screen edge are capsules with generous margin. On iPad and
  Mac, use concentric shapes aligned to the window edge.
- Capsules suit touch. In dense desktop UI, keep small controls as rounded rectangles and
  reserve capsules for standout actions.
- Centre things mathematically where it works. Where it doesn't, offset them slightly for
  optical balance.

#### Hierarchy and harmony
- Design every element in relation to the whole, from the smallest control to the largest
  surface. Match the system's "key", the way instruments play in the same musical key.
- **Typography is bolder and left-aligned**, especially in alerts and onboarding.
- **Hierarchy comes from layout and grouping, not decoration.** Remove custom backgrounds and
  borders from bars and buttons; the material separates them already.

#### Bars and toolbars
- Group toolbar items by function and frequency; related actions share one background.
- Crowded bar: remove what isn't needed and move secondary actions into a menu (ellipsis).
- **Don't group a symbol with a text button.** Side by side, they read as one button. Give
  text buttons their own container.
- **The primary action (Done, Save) stands apart and is tinted.** On iOS that's a tinted
  checkmark; on macOS, a prominent text button.

#### Tab bars
- Tab bars are for top-level navigation only, always visible, each tab with an explicit label
  and a symbol.
- **Never put actions in a tab bar.** Screen-specific actions belong with their content.
- iOS 26 gives search its own tab at the trailing end. An accessory view above the bar can
  hold persistent controls, such as a mini player.

#### Sidebars and background extension
- Sidebars are inset panes of glass, with content flowing behind them.
- Full-bleed artwork (a hero image or tinted backdrop) extends under the sidebar. Apple uses a
  mirrored, blurred extension so the image appears to continue. Text and controls stay
  layered above it.

#### Menus and symbols
- Use symbols in menus where they help recognition.
- Use **one symbol for a group** of closely related actions; don't tweak a symbol for each
  one. Let the text tell them apart.
- If a symbol could mislead (a pencil might mean "annotate", a checkmark "confirm"), use a
  text label instead.
- Keep each symbol consistent across the whole product and every device.

#### Continuity
- Design the anatomy once, then scale it: narrow and vertical on phone, a middle layout on
  tablet, a wide canvas on desktop. Grouped content stays grouped as the layout adapts.

---

### 4. Design foundations: structure, navigation, content (WWDC25-359)

#### Structure
- Every screen should answer three questions at a glance: **Where am I? What can I do?
  Where can I go next?**
- Start with information architecture:
  - List every feature and flow.
  - Cut what isn't essential.
  - Rename what's unclear.
  - Group what belongs together.
- Don't let branding stand in for orientation. A screen's title names the screen, not the
  product.

#### Navigation
- **Tab bar** for the main sections only. Merge tabs that overlap; every extra tab is one
  more decision.
- **Toolbar on each screen.** Its title names the screen. It holds only that screen's
  essential actions, as symbols. It also carries the back button and sets the scrolling
  context.

#### Content
- **Don't mix content types** in one list. Split them into sections.
- **Progressive disclosure:**
  - Show a few items, plus a disclosure control beside the section title.
  - The expanded view keeps the same layout, so it feels like an expansion, not a new place.
- **Lists beat grids** for structured items with text. They scan faster and fit more. Use
  grids or collections for image-led sets (photos, products), with even spacing and minimal
  text per cell.
- **Group to reduce choice overload:**
  - By **time**: recent, seasonal, this week.
  - By **progress**: drafts, in progress, incomplete.
  - By **pattern**: related, same style, same genre.

#### Visual design
- **The most important element is the heaviest** (larger, bolder or higher-contrast). Test by
  squinting at the screen.
- **Use the system text styles**, not hand-picked sizes. They keep hierarchy intact across
  text sizes and languages.
- **Text over images** needs a backing, such as a gradient or a blur.
- **Keep the palette small** (around four colours) with simple rules for combining them.
- **Use semantic colours** for backgrounds and text, so appearance changes are free.
- **Use the accent colour sparingly:** buttons, controls, selection. Never at the cost of
  legibility.
- Images in list rows help scanning, but only with a consistent visual treatment.
- **Balance system defaults with personality.** Let the system carry structure and behaviour;
  add character only where it means something.

---

### 5. Layout (HIG)

#### Visual hierarchy
- Put the most important items at the top and leading side (reading order).
- Align elements so the page is easy to scan. Indent to show subordination.
- Group with negative space, container shapes or separators.
- Use progressive disclosure: disclosure triangles, menus, nested views, or horizontally
  scrolling sections.
- **Set controls apart from content with the material** (Liquid Glass) and a scroll edge
  effect, not with a solid or semi-opaque bar background.
- Extend full-screen backgrounds under sidebars, toolbars and tab bars.

#### Adaptability
- Respect safe areas, margins and layout guides.
- Support larger text: adjacent items stack vertically, rows grow, nothing is cropped.
- Decide layout by available space (size classes, or breakpoints on the web), not by device
  type or orientation.
- Keep functionality the same at every size. Only how much is visible changes; for example, a
  tab bar can become a sidebar on wide screens.
- Scale background art to fill; never distort its aspect ratio.

#### Grids
- Keep spacing consistent; inconsistent gaps stop it reading as a grid.
- Give titled rows extra vertical space.
- Content partly hidden at the edges should be cut off by the same amount on both sides.

#### macOS
- Keep critical controls away from a window's bottom edge, since people drag windows partly
  off-screen.

---

### 6. Color (HIG)

#### Best practices
- **One colour, one meaning.** If the brand colour marks interactive things, don't also use it
  for plain, non-interactive text.
- **Every colour needs light, dark and increased-contrast versions**, even in a single-theme
  product. (Glass adapts to all of them.)
- Test in bright sunlight and dim rooms, and on different displays. Colours look darker and
  more muted in bright surroundings, and brighter and more saturated in dark ones.
- Remember that translucency changes how nearby colours look.

#### Inclusive colour
- **Never rely on colour alone** for state, interactivity or meaning. Add a label, a symbol
  shape or a pattern.
- Mind cultural meaning: red signals danger in some places and good fortune or gains in
  others.

#### System colours
- Use system colours by role, not by appearance:
  - Background levels: primary, secondary, tertiary.
  - Label levels: primary to quaternary.
  - Separator and link.
- Don't repurpose a semantic colour; for example, never use the separator colour for text.
- Use the grouped background set for grouped lists and the plain set elsewhere. Primary is
  for the whole view, secondary groups content within it, and tertiary groups within that.
- Exact values are in `tokens.md`.

#### Liquid Glass colour
- Glass has no colour; it borrows from what's behind it. You can stain it, like coloured
  glass.
- **Apply colour sparingly**, only to elements that truly need emphasis: a status indicator or
  *the* primary action.
- **To emphasise a primary action, colour its background**, not its symbol or text (as in
  Apple's Done button).
- **Never colour the backgrounds of several controls** side by side.
- Over a colourful background, use monochrome bar symbols, or pick an accent clearly
  different from the background. In an otherwise monochrome app, the brand colour makes a good
  accent.
- Keep the resting state legible: avoid similar colours in content and controls overlapping.

#### Colour management
- Use sRGB as the safe default. Display P3 gives richer colour on wide-gamut screens (export
  16-bit PNG with the profile embedded).
- P3 gradients can clip on sRGB displays, so check both.

---

### 7. Dark Mode (HIG)

- **Respect the system setting.** Don't add an app-only appearance switch unless the product
  really needs one. (On the web a toggle is common and fine, but default to the system
  setting.)
- Design and test **both** appearances, plus Increase Contrast and Reduce Transparency, alone
  and together.
- **Dark colours aren't inversions.** Backgrounds get dimmer and foregrounds brighter, and
  some hues shift.
- Contrast: **at least 4.5:1** for text; **aim for 7:1** for custom colour pairs, especially
  small text.
- Soften pure-white images in dark mode (dim them slightly) so they don't glow.
- iOS uses two background sets:
  - **Base** (dimmer) for what recedes.
  - **Elevated** (brighter) for what comes forward, such as sheets and popovers.
- Use the system label colours (primary to quaternary) for text.
- Icons that only work on one background (a full moon on white) may need a separate dark
  version, or a subtle outline.

---

### 8. Materials (the content layer)

- Two families:
  - **Liquid Glass** for the navigation layer.
  - **Standard materials** for structure within the content layer: ultraThin, thin, regular
    (the default) and thick.
- **Choose a material for its purpose, not for the colour it seems to give.** System settings
  change how it looks.
- **Thicker = more opaque**, better behind fine text. **Thinner** keeps more context visible
  behind it.
- **Put vibrant colours on materials:**
  - Labels come in four levels: label, secondary, tertiary and quaternary. Avoid quaternary on
    thin and ultraThin materials.
  - Fills come in three levels.
  - Separators have one.
  - Plain grey text on a material often fails contrast.

---

### 9. Typography (HIG)

- **System fonts:**
  - **San Francisco** (SF Pro, plus SF Compact, SF Mono and a Rounded variant) is the sans
    serif.
  - **New York** is the serif companion.
  - Both are variable fonts with optical sizes that adapt continuously to the point size.
- **Default and minimum sizes:**

  | Platform | Default | Minimum |
  |---|---|---|
  | iOS / iPadOS | 17 pt | 11 pt |
  | macOS | 13 pt | 10 pt |
  | visionOS | 17 pt | 12 pt |
  | watchOS | 16 pt | 12 pt |
  | tvOS | 29 pt | 23 pt |

- **Avoid Ultralight, Thin and Light weights.** Use Regular, Medium, Semibold and Bold.
- **Build hierarchy with weight, size and colour.** Use as few typefaces as possible,
  normally one family plus a mono.
- **Use the built-in text styles.** The iOS "Large" (default) set:

  | Style | Weight | Size / leading | Emphasised weight |
  |---|---|---|---|
  | Large Title | Regular | 34/41 | Bold |
  | Title 1 | Regular | 28/34 | Bold |
  | Title 2 | Regular | 22/28 | Bold |
  | Title 3 | Regular | 20/25 | Semibold |
  | Headline | Semibold | 17/22 | Semibold |
  | Body | Regular | 17/22 | Semibold |
  | Callout | Regular | 16/21 | Semibold |
  | Subheadline | Regular | 15/20 | Semibold |
  | Footnote | Regular | 13/18 | Semibold |
  | Caption 1 | Regular | 12/16 | Semibold |
  | Caption 2 | Regular | 11/13 | Semibold |

  In the iOS 26 look, titles use the *emphasised* (bold) weight and are left-aligned.

  The macOS styles are smaller: Large Title 26/32, Title 1 22/26, Title 2 17/22, Title 3
  15/20, Headline 13/16 bold, Body 13/16, Callout 12/15, Subheadline 11/14, Footnote 10/13,
  Caption 10/13.
- **Leading:** use loose leading for long passages and wide columns; tight leading only where
  height is constrained. Never use tight leading on three or more lines.
- **Tracking:** SF tightens tracking as size grows. Body text sits around −0.02em at 17pt;
  large titles are near 0 to −0.02em. The exact values per size are in `tokens.md`.
- **Dynamic Type:**
  - Layouts must survive the largest text sizes: stack instead of truncating, and grow rows.
  - Scale meaningful icons along with the text.
  - Keep primary content at the top even at huge sizes.
  - Not everything has to scale; tab titles needn't.
- **Custom fonts** must be legible, support Bold Text and respect the minimum sizes.

---

### 10. Motion (HIG + WWDC23-10078)

- **Add motion only when it has a purpose.** Gratuitous animation distracts and can make people
  feel physically unwell.
- **Make motion optional.** Never make it the only way something is communicated. Back it up
  with a state change, text or haptics.
- **Feedback should be realistic:** it follows the gesture and moves the way the gesture
  implies. Something revealed by sliding down is dismissed by sliding up, not sideways.
- **Keep it brief and precise.** Short, exact feedback feels light. Avoid adding motion to
  interactions people repeat constantly.
- **Let people interrupt.** Never block input until an animation finishes.
- **Animate symbols** (bounce, pulse, replace, wiggle, draw on) where they communicate
  something.
- **Comfort (WWDC23 vision and motion):**
  - Avoid sustained oscillation, especially around 0.2 Hz (one cycle every 5 s). If you can't
    avoid it, keep the amplitude low and the element semi-transparent.
  - Large objects shouldn't sweep across the view.
  - Keep the horizon stable.
  - Slow down transitions from dark scenes to bright ones.
  - Offer a Reduce Motion alternative.
- **Apple's motion model is springs**, described by *duration* and *bounce* rather than
  stiffness and damping. Bounce 0 means no overshoot. Defaults:

  | Spring | Duration | Bounce |
  |---|---|---|
  | smooth | 0.5 s | 0 |
  | snappy | 0.5 s | 0.15 |
  | bouncy | 0.5 s | 0.3 |

  The formulas and CSS versions are in `tokens.md`.
- **Reduce Motion:** remove flex, overshoot, parallax and drift. Cross-fade or cut instead.
  Changes of state must still be visible.

---

### 11. Interface icons and SF Symbols

#### Interface icons
- **Keep them simple and recognisable**, with familiar metaphors directly tied to the action.
- **Be consistent.** Every icon shares one size, level of detail, stroke weight and
  perspective.
- **Match the icon's weight to the text beside it.** Heavier text gets a heavier glyph.
- **Centre icons optically, not geometrically.** Asymmetric glyphs need a nudge.
- **Only provide a selected state when needed.** System bars handle selection themselves.
- **Use vector formats** (SVG or PDF).
- **Give icon-only buttons an accessible name.**
- **Avoid text in icons, unless the glyph *is* text** (bold, italic).
- **Never use replicas of Apple hardware.**

#### SF Symbols
- **Rendering modes:**
  - **Monochrome:** one colour.
  - **Hierarchical:** one colour at varying opacity per layer.
  - **Palette:** two or more explicit colours.
  - **Multicolor:** each symbol's intrinsic colours.
  - SF Symbols 7 adds **gradient**.
- **Variable colour** shows a changing quantity, such as signal strength or volume. Use it for
  change, never for depth.
- **Weights and scales:**
  - Nine weights match SF's text weights, so the symbol and its adjacent text weigh the same.
  - Three scales (small, medium, large) change emphasis without breaking that match.
- **Variants:**
  - **Outline** is the default, used beside text, in toolbars and in lists.
  - **Fill** gives more emphasis: tab bars, swipe actions, selected states.
  - **Enclosed** (circle or square) reads better at small sizes.
  - **Slash** means "off".
- **Animations:**
  - **Appear / Disappear** bring a symbol in or out.
  - **Bounce** gives a single elastic scale, for feedback.
  - **Scale** grows or shrinks it.
  - **Pulse** varies opacity, for in-progress states.
  - **Variable colour** fills it layer by layer.
  - **Replace** swaps one symbol for another (down-up, up-up or off-up); **Magic Replace**
    morphs related shapes.
  - **Wiggle** draws attention.
  - **Breathe** makes it feel alive.
  - **Rotate** spins it.
  - **Draw On / Off** (SF Symbols 7) draws its strokes along a path.
  - Use them sparingly, with a clear purpose, and in keeping with the app's tone.
- **Licensing:** SF Symbols may only be used in apps for Apple platforms, so they can't be
  shipped on a website. On the web, use **Lucide** (closest in spirit), styled like SF:
  - Rounded caps and joins.
  - Stroke width ~1.85 at text weight, ~2.15 beside semibold or bold text.

#### Apple's standard symbols, with their Lucide equivalents for the web

| Action | SF Symbol | Lucide |
|---|---|---|
| Add | plus | Plus |
| More | ellipsis | Ellipsis |
| Done | checkmark | Check |
| Cancel / Close | xmark | X |
| Delete | trash | Trash2 |
| Edit / Rename | pencil | Pencil |
| Compose | square.and.pencil | SquarePen |
| Share / Export | square.and.arrow.up | Share |
| Search | magnifyingglass | Search |
| Filter | line.3.horizontal.decrease | ListFilter |
| Select | checkmark.circle | CircleCheck |
| Copy | document.on.document | Copy |
| Paste | document.on.clipboard | ClipboardPaste |
| Duplicate | plus.square.on.square | CopyPlus |
| Cut | scissors | Scissors |
| Undo / Redo | arrow.uturn.backward / forward | Undo2 / Redo2 |
| Move to / Folder | folder | Folder |
| Attach | paperclip | Paperclip |
| Print | printer | Printer |
| Account | person.crop.circle | CircleUserRound |
| Archive | archivebox | Archive |
| Calendar | calendar | Calendar |
| Alarm | alarm | AlarmClock |
| Like / Dislike | hand.thumbsup / hand.thumbsdown | ThumbsUp / ThumbsDown |
| Bold / Italic / Underline | bold / italic / underline | Bold / Italic / Underline |
| Align left / centre / right / justify | text.alignleft ... | TextAlignStart / TextAlignCenter / TextAlignEnd / TextAlignJustify (older Lucide: AlignLeft and so on) |

---

### 12. App icons (HIG + WWDC25-220)

#### Layers
- One background layer plus one or more foreground layers, on a **1024 px square canvas**.
- Supply square, unmasked artwork; the system masks it to the rounded shape. On iOS 26 the
  corner is rounder and concentric with the hardware.
- Keep the main content centred.

#### Style
- **Simplicity:** one core idea in a few bold shapes. You don't need to fill the canvas.
- **Draw it frontal and flat.** Use 3D only with a clear purpose; realistic perspective fights
  the material.
- **Use rounded shapes with bold strokes.** Avoid sharp corners and thin lines; detail dies at
  small sizes, and light should travel along the edges.
- **Overlap filled shapes, and vary their opacity**, for depth.
- **Avoid soft or feathered edges** on foreground shapes.
- **Prefer illustration to photos.** Never use screenshots or copies of standard UI.
- **Leave text out** unless it's essential to the brand. A single letter can work as a
  mnemonic; never use words like "Play".

#### Don't bake in effects
- Leave out drop shadows, bevels, gloss, blur and glows. The system adds specular highlights,
  frost, translucency and per-layer shadows, and its versions are dynamic.

#### Background
- Use a **soft light-to-dark gradient** or a solid colour.
- Prefer Apple's System Light and Dark gradients to pure white or black.
- Coloured backgrounds keep the light and dark variants distinct.

#### Appearance variants
- Each icon has **light, dark, clear and tinted** versions.
- Keep the same features in every version; don't swap elements between them.
- Base the dark icon on the light one, with subdued and complementary colours.
- Clear and tinted versions are even more muted.

#### Tools
- Build in **Icon Composer**, which comes with Xcode.

#### For web favicons and PWA icons (ours)
- Same rules. Draw it as an SVG on a 32-unit grid, with:
  - A light-to-dark brand gradient.
  - White foreground shapes at varied opacity (55%, 78%, 100%) for depth.
- Export the sizes from one SVG:
  - 180 px full-bleed apple-touch-icon.
  - 192 px and 512 px with a rounded-rectangle radius of about 22.4%.
  - A 512 px maskable version with the mark inside the central 80%.

---

### 13. System experiences

These are the surfaces outside the app where it appears in Apple's systems. They're useful as
patterns even on the web (a "widget" card, a "live activity" progress strip, a "notification"
toast):

- **Widgets** show glanceable information and focused actions.
- **Live Activities** show the progress of an ongoing task or event.
- **Notifications** are timely, high-value and understandable at a glance.
- **Controls** are quick actions in Control Center or the Lock Screen.
- **App Shortcuts** and **Snippets** handle Siri and Shortcuts results and confirmations.
- **Complications** and **Watch faces** belong to Apple Watch.
- **Top Shelf** belongs to Apple TV.
- **Status bars** show device state.

The shared rule: short, glanceable, one idea per surface, with the system's materials and
type.

---

### 14. Accessibility, in one place

| Setting | What changes |
|---|---|
| Reduce Transparency | Glass and materials become frosted and nearly opaque (a solid surface colour). The wallpaper calms down or disappears. |
| Increase Contrast | Glass becomes solid black or white with a visible contrasting border. Colours switch to their increased-contrast versions. Secondary text gets darker in light mode and brighter in dark mode. |
| Reduce Motion | No elastic flex, overshoot, parallax, drift or materialise scaling. Use cross-fades or instant changes. |
| Larger Text / Dynamic Type | Layouts reflow (stacking instead of truncating). Icons scale with the text. |
| Bold Text | Custom fonts must respond to it too. |
| Colour blindness | Never use colour as the only signal. Pair it with a label, symbol or pattern. |
| VoiceOver | Every icon-only control has an accessible name. Decorative layers are hidden from assistive tech. |

Contrast floor: text at least 4.5:1, large text (≥ 24px regular or 18.66px bold) at least 3:1,
and UI component boundaries at least 3:1. Aim for 7:1 on small custom-coloured text.

## Design tokens

The exact values. They are copied into `assets/liquid-glass.css` (web) and `assets/print.css`
(PDF), and used by `scripts/glass_deck.mjs` (slides). The CSS is the source of truth if
these two ever disagree.

### 1. iOS 26 system colours

Values are hex; the CSS variable is `--sys-<name>`.

| Name | Light | Dark | Light, increased contrast | Dark, increased contrast |
|---|---|---|---|---|
| red | #ff383c | #ff4245 | #e9152d | #ff6165 |
| orange | #ff8d28 | #ff9230 | #c55300 | #ffa056 |
| yellow | #ffcc00 | #ffd600 | #a16a00 | #fedf43 |
| green | #34c759 | #30d158 | #008932 | #4ad968 |
| mint | #00c8b3 | #00dac3 | #008575 | #54dfcb |
| teal | #00c3d0 | #00d2e0 | #008198 | #3bddec |
| cyan | #00c0e8 | #3cd3fe | #007eae | #6dd9ff |
| blue | #0088ff | #0091ff | #1e6ef4 | #5cb8ff |
| indigo | #6155f5 | #6d7cff | #564ade | #a7aaff |
| purple | #cb30e0 | #db34f2 | #b02fc2 | #ea8dff |
| pink | #ff2d55 | #ff375f | #e7124d | #ff8ac4 |
| brown | #ac7f5e | #b78a66 | #956d51 | #dba679 |
| gray | #8e8e93 | #8e8e93 | #6c6c70 | #aeaeb2 |
| gray2 | #aeaeb2 | #636366 | #8e8e93 | #7c7c80 |
| gray3 | #c7c7cc | #48484a | #aeaeb2 | #545456 |
| gray4 | #d1d1d6 | #3a3a3c | #bcbcc0 | #444446 |
| gray5 | #e5e5ea | #2c2c2e | #d8d8dc | #363638 |
| gray6 | #f2f2f7 | #1c1c1e | #ebebf0 | #242426 |

These vivid hues are **fills** (dots, bars, chips, chart series, icon tiles), not text
colours. Most fail 4.5:1 as text on white. For text in a hue, mix it toward black (light
theme) or white (dark theme):

- Light: `color-mix(in srgb, var(--hue) 62%, #000)`
- Dark: `color-mix(in srgb, var(--hue) 72%, #fff)`

Older iOS (13–18) hexes still float around in data and code. Map them to the iOS 26 tokens:

| Old hex | iOS 26 token |
|---|---|
| #007aff | blue |
| #ff3b30 | red |
| #ff9500 | orange |
| #af52de | purple |
| #5856d6 | indigo |
| #00c7be | mint |
| #30b0c7 | teal |
| #32ade6 | cyan |
| #ffcc00 | yellow |
| #34c759 | green |
| #ff2d55 | pink |
| #a2845e | brown |

### 2. Semantic colours (the grouped set)

| Token | Light | Dark | Role |
|---|---|---|---|
| --bg | #f2f2f7 | #000000 | systemGroupedBackground (the page) |
| --surface | #ffffff | #1c1c1e | secondary grouped (cards, rows) |
| --surface-2 | #f2f2f7 | #2c2c2e | tertiary (wells inside a card) |
| --fg | #1d1d1f | #f5f5f7 | label |
| --muted | #636366 | #aeaeb2 | secondaryLabel. Apple's own is 60% alpha (≈3.4:1), so the increased-contrast value is used to pass AA. |
| --faint | rgb(60 60 67/.30) | rgb(235 235 245/.30) | tertiaryLabel: decoration only, never text |
| --line | rgb(60 60 67/.17) | rgb(84 84 88/.60) | separator |
| --line-strong | #c6c6c8 | #38383a | opaqueSeparator |
| --fill-1 | rgb(120 120 128/.20) | rgb(120 120 128/.36) | systemFill: thin tracks |
| --fill-2 | rgb(120 120 128/.16) | rgb(120 120 128/.32) | secondary: medium shapes |
| --fill-3 | rgb(118 118 128/.12) | rgb(118 118 128/.24) | tertiary: fields, wells, controls on glass |
| --fill-4 | rgb(116 116 128/.08) | rgb(118 118 128/.18) | quaternary: large areas |
| --link | #0066cc | #2997ff | link (apple.com's own link blues; both pass AA) |
| --ring | blue at 55% | blue at 55% | focus ring |

Under Increase Contrast:

- `--fg` becomes pure black (light) or white (dark).
- `--muted` becomes #3a3a3c (light) or #d1d1d6 (dark).
- `--line` becomes 40% alpha.

#### Accent

The accent is one brand hue, used sparingly. It needs three values:

- **`--accent`**: the vivid system hue, for fills, toggles and selection.
- **`--accent-fill`**: a deeper shade that holds white text at ≥ 4.5:1, for prominent buttons
  and tinted glass. Examples:
  - Blue: #0066cc (5.6:1).
  - Green: #0a7f36 (5.1:1).
  - Indigo: #4f46e5 (6.3:1).
  - Purple: #9b2bb0.
  - Red: #c01b2e.
  - Orange: #b35c00.
- **`--accent-text`**: the hue as text. In light mode, mix the hue toward black until it
  reaches 4.5:1. In dark mode, the vivid hue itself usually passes.

Default accent: **blue** (#0088ff, with #0066cc for buttons), unless the product has its own
brand colour.

#### Status colours (text-safe on white)

- Success: #0a7238 (dark: #30d158).
- Danger: #c01b2e (dark: #ff8e92).
- Warning: #8a5200 (dark: #ffd60a).

Their fills are the system green, red and orange.

#### Chart series order

green, blue, orange, purple, mint, pink, yellow, indigo.

### 3. Materials and glass

#### Standard material (content layer: cards, panels, lists)

| | Light | Dark |
|---|---|---|
| Background | rgb(255 255 255/.76) | rgb(28 28 30/.72) |
| Backdrop filter | blur(28px) saturate(1.7) | same |
| Shadow | 0 .5px 1px rgb(0 0 0/.04), 0 6px 20px -10px rgb(0 0 0/.10) | 0 0 0 .5px rgb(255 255 255/.06), 0 8px 24px -12px rgb(0 0 0/.6) |

#### Liquid Glass (navigation layer)

| Token | Light | Dark |
|---|---|---|
| tint, regular | rgb(255 255 255/.58) | rgb(36 36 40/.50) |
| tint, thick (sheets, menus) | rgb(255 255 255/.84) | rgb(34 34 38/.80) |
| tint, clear | rgb(255 255 255/.18) | rgb(30 30 34/.16) |
| blur | 12px (control 6px, raised 30px) | same |
| saturate / brightness | 1.8 / 1.04 | 1.7 / 1.10 |
| edge (0.5px inset ring) | rgb(255 255 255/.55) | rgb(255 255 255/.16) |
| specular rim (brightest) | rgb(255 255 255/.95) | rgb(255 255 255/.50) |
| specular rim (soft) | rgb(255 255 255/.30) | rgb(255 255 255/.10) |
| inner glow (inset 14px) | rgb(255 255 255/.32) | rgb(255 255 255/.06) |
| touch glow | rgb(255 255 255/.70) | rgb(255 255 255/.22) |
| shadow | 0 .5px 1px /.06, 0 4px 12px -4px /.10, 0 12px 32px -12px /.14 | 0 .5px 1px /.4, 0 6px 16px -6px /.5, 0 16px 40px -16px /.6 |
| raised shadow | 0 1px 2px /.06, 0 12px 28px -8px /.16, 0 36px 72px -24px /.26 | 0 1px 3px /.5, 0 16px 36px -10px /.6, 0 40px 90px -30px /.75 |

The shadow alpha values are black.

These glass values were raised after real use: at the first values (thick .78, blur 8px) text
behind a menu sheet stayed sharp enough to compete with the menu's own text. If text behind
glass is readable, the glass is too thin. Raise the blur first, then the tint.

Write every backdrop filter like this, and nothing else:

```css
-webkit-backdrop-filter: blur(var(--glass-blur)) saturate(var(--glass-sat)) brightness(var(--glass-bright)) var(--lg-lens,);
backdrop-filter: blur(var(--glass-blur)) saturate(var(--glass-sat)) brightness(var(--glass-bright)) var(--lg-lens,);
```

- **Prefixed line first, same value.** Lightning CSS (Tailwind 4, Next.js, Vite) merges the pair
  and keeps only the *last* line. With the unprefixed line first, production lost it and
  Chrome, Edge and Firefox drew no blur at all.
- **The lens `url()` goes last.** Placed first, its output stops at the pane's edge, the blur
  then pulls in transparency, and Chrome shows sharp text through the rim.

A **dimming layer** (behind modal sheets, and behind Clear
glass over bright media) is rgb(0 0 0/.34–.35).

#### Wallpaper

The light the glass bends: six radial blooms in system hues on `--bg`.

| Bloom | Colour (RGB) | Position | Strength |
|---|---|---|---|
| 1 | green 52 199 89 | 10% 6% | full |
| 2 | cyan 0 192 232 | 90% 2% | ×.75 |
| 3 | purple 203 48 224 | 84% 84% | ×.62 |
| 4 | indigo 97 85 245 | 14% 94% | ×.66 |
| 5 | mint 0 200 179 | 52% 48% | ×.3 |
| 6 | pink 255 45 85 | 98% 46% | ×.45 |

- **Alpha:** 0.30 (light) or 0.40 (dark).
- **Blur:** 40px.
- **Grain:** 3–4.5%, from an feTurbulence noise texture.
- **Drift:** 60 s, alternate, ±2%. This stays slow and small on purpose (see motion comfort in
  `principles.md`).
- Re-hue the six blooms toward the brand, but keep at least 3 distinct hues, or the glass has
  nothing to bend.

### 4. Typography

#### Font stacks (never ship SF font files; Apple's licence forbids it)

```css
--font-sans: -apple-system, BlinkMacSystemFont, "SF Pro Text", "SF Pro", "Inter", system-ui, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
--font-display: -apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro", "Inter", system-ui, sans-serif;
--font-rounded: ui-rounded, "SF Pro Rounded", -apple-system, BlinkMacSystemFont, "Inter", system-ui, sans-serif; /* numbers, money, stats */
--font-serif: ui-serif, "New York", "Iowan Old Style", Georgia, serif;
--font-mono: ui-monospace, "SF Mono", SFMono-Regular, Menlo, Consolas, "Liberation Mono", monospace;
```

- On Apple devices, `-apple-system` *is* SF, with optical sizing (`font-optical-sizing: auto`).
- Elsewhere, Inter is the closest open relative. Load it with `next/font` or a self-hosted
  woff2.
- Always set:
  - `-webkit-font-smoothing: antialiased`
  - `font-feature-settings: "tnum"` for columns of numbers.
- If SF Pro Display, SF Pro Text, SF Pro Rounded and SF Mono are installed (macOS: free from
  developer.apple.com/fonts, in `/Library/Fonts`), PPTX decks can name them directly.
- **Print and PDF use named fonts.** Chrome does not know `-apple-system` (Safari does), so a
  PDF printed from Chrome with the screen stack falls back to Times. `assets/print.css` uses
  `"SF Pro Text"`, `"SF Pro Display"`, `"SF Pro Rounded"`, `"SF Mono"`, then `system-ui`,
  `BlinkMacSystemFont`, `"Inter"`.

#### Screen text styles (iOS Large default, with SF's tracking)

| Style | px / line height | Weight | Tracking | Tailwind slot |
|---|---|---|---|---|
| Large Title | 34/41 | 700 | 0.37px → ~0 | text-3xl |
| Title 1 | 28/34 | 700 | 0.36px → ~0 | text-2xl |
| Title 2 | 22/28 | 700 | −0.01em | text-xl |
| Title 3 | 20/25 | 600 | −0.015em | text-lg |
| Headline | 17/22 | 600 | −0.02em | — |
| Body | 17/22 | 400 | −0.02em (−0.43px) | text-base |
| Callout | 16/21 | 400 | −0.02em | — |
| Subheadline | 15/20 | 400 | −0.012em | text-sm (the web app's default UI size) |
| Footnote | 13/18 | 400 | −0.005em | text-footnote |
| Caption 1 | 12/16 | 400 | 0 | text-xs |
| Caption 2 | 11/13 | 400 | 0.06px | text-caption2 (absolute minimum) |

- **Marketing display sizes** (apple.com style, for heroes): 40/44, 48/52, 56/60, 64/68,
  80/84, all 700. Tighten tracking as size grows: −0.005em at 40px down to −0.02em at 64px and
  above.
- **Desktop-dense UIs** may use the macOS set (Body 13/16).
- **Numbers:** show money and key stats in the rounded font, semibold, with tabular figures.

#### Print text styles (A4/Letter PDF, in pt: Apple's ratios scaled so Body = 10.5pt)

| Style | pt / leading | Weight | Use |
|---|---|---|---|
| Display | 30/34 | 800 | cover title |
| Large Title | 22/27 | 700 | chapter / unit opener |
| Title 1 | 17/21.5 | 700 | section |
| Title 2 | 14/18 | 700 | subsection |
| Title 3 | 12.5/16 | 600 | sub-subsection, card title |
| Headline | 10.5/14 | 600 | run-in heads, table heads |
| Body | 10.5/15.5 | 400 | prose (≈1.48 leading for reading) |
| Callout | 10/14.5 | 400 | text inside cards |
| Subheadline | 9.5/13 | 400 | captions under figures |
| Footnote | 8.5/12 | 400 | footers, sources |
| Caption | 8/10.5 | 500 | eyebrows (uppercase +0.06em), labels |

Never go below 8pt in print.

#### Slide text styles (16:9 at 13.333 × 7.5 in, in pt)

| Style | pt | Weight | Use |
|---|---|---|---|
| Hero | 60–72 | 700 | title slide, section openers, one-line statements |
| Title | 36–40 | 700 | slide title, left-aligned, sentence case |
| Subtitle | 20–24 | 500, muted | under titles |
| Body | 18–20 | 400 | at most ~6 lines a slide |
| Stat | 72–96 | 600 rounded | the one big number |
| Caption | 12–14 | 500, muted | sources, labels |

### 5. Shape

| Token | Value | Use |
|---|---|---|
| --r-sheet | 34px | sheets, dialogs, menus (thick glass) |
| --r-panel | 28px | glass panels, sidebars |
| --r-card | 24px | cards (standard material) |
| --r-control | 12px | fields, small buttons in dense UI |
| --r-chip | 8px | chips, tags, small wells |
| capsule | 999px | touch buttons, toggles, segmented controls, tab bar, search |

- **Concentric rule:** inner radius = outer radius − padding. A card with radius 24px and 8px
  padding holds wells with radius 16px.
- **Squircle:** add `corner-shape: squircle` inside `@supports (corner-shape: squircle)`. It
  works in Chromium today; elsewhere it degrades to round corners.
- **App icon corner:** about 22.4% of the side (a superellipse on device).
- **Print:** cards use radius 14–18pt and chips 6pt.
- **Slides:** cards use radius 0.18–0.28 in.

### 6. Spacing and sizing

- Work on a 4-pt grid: 4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80.
- **Minimum hit target:** 44 × 44 px. On desktop, 28px is acceptable for dense controls if
  their spacing compensates.
- **Page gutters:** 16px on phone, 20–24px on tablet, 32px or more on desktop. Content max
  width is about 1100–1200px, and text measure 60–75 characters.
- **Bars:** toolbars 52–56px, tab bar capsule 62–64px tall with 10px bottom inset, buttons on
  glass 36–44px.

### 7. Motion

#### Springs (Apple's duration-and-bounce model)

- `stiffness = (2π / duration)²`
- `damping = 4π(1 − bounce) / duration` (mass 1, bounce ≥ 0)
- `duration` is the *perceptual* duration. The settle time listed below is what CSS needs.

| Name | Duration | Bounce | Settle time | Use |
|---|---|---|---|---|
| smooth | 0.5 | 0 | 780ms | sheets, page transitions, large moves |
| snappy | 0.5 | 0.15 | 760ms | selection platters, value changes |
| bouncy | 0.5 | 0.3 | 880ms | materialise, pop-overs, knobs |
| gel | 0.45 | 0.4 | 830ms | the flex of glass, gliding platters |
| quick | 0.3 | 0.1 | 450ms | press and release, small feedback |

The CSS `linear()` strings for all five are in `assets/liquid-glass.css` (`--spring-*` and
`--dur-*`).

To make a new spring, run this, then paste `css` as the easing and `ms` as the duration:

```js
function springLinear(duration = 0.5, bounce = 0) {
  const k = (2 * Math.PI / duration) ** 2, c = (4 * Math.PI * (1 - bounce)) / duration;
  let x = 0, v = 0, t = 0; const dt = 1 / 240, pts = [[0, 0]];
  while (t < 5) { v += (-k * (x - 1) - c * v) * dt; x += v * dt; t += dt; pts.push([t, x]);
    if (t > 0.1 && Math.abs(x - 1) < 0.001 && Math.abs(v) < 0.02) break; }
  const n = 36, out = [];
  for (let i = 0; i <= n; i++) { const p = pts[Math.round((i / n) * (pts.length - 1))];
    out.push(`${+p[1].toFixed(3)} ${+((p[0] / t) * 100).toFixed(1)}%`); }
  return { css: `linear(${out.join(", ")})`, ms: Math.round(t * 1000) };
}
```

#### Other curves

- **`--ease-out: cubic-bezier(0.32, 0.72, 0, 1)`**, Apple's standard deceleration. Use it for
  opacity and colour, where springs make no sense.
- **Exits:** fast and plain, 0.2–0.28s with `cubic-bezier(0.4, 0, 1, 1)`. They never bounce.
- **Durations:** micro feedback 120–250ms; state change 300–500ms; settle up to ~900ms with a
  spring. Nothing blocks input.
- **Stagger** related items by 30–40ms.
