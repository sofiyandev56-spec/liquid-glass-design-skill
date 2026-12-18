# WebGL glass: the default glass for websites

Websites draw their Liquid Glass with `<liquid-glass>`, the ray-traced web component by zerowing
(`assets/vendor/zerowing-liquid-glass.js`, v1.1.1, MIT; demo at zerowing.in/glass). Each glass
element is traced as a solid, curved slab: the rim magnifies, flips and bends the backdrop, the
face catches a light that follows the pointer, and controls swell with a spring when pressed.
It is the closest thing to Apple's material that runs in a browser, and it renders the same in
Chromium, Safari and Firefox. `assets/glass-scene-starter.html` is a working page.

The CSS kit (`liquid-glass.css` / `.js`) stays for everything the component cannot do (§2).

## 1. How it works, and the one limit that shapes every page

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

## 2. Which glass, where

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

## 3. Mapping Apple's material onto the component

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

## 4. API, in brief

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

## 5. Accessibility (add these; the component does not)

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

## 6. Frameworks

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

## 7. Traps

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

## 8. Check before handing over

Look at it in Chromium **and** Safari, at 390 px and desktop, light and dark system appearance,
with reduced motion, reduced transparency and increased contrast. Press every glass control.
