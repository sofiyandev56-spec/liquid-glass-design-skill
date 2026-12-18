# Web: building with the kit

How to use `assets/liquid-glass.css` and `assets/liquid-glass.js` in a plain page or a
framework app, and the traps that cost real time.

On websites, glass over a hero image, video or other backdrop is drawn by `<liquid-glass>`
(ray-traced WebGL): see `webgl-glass.md`. This kit covers the rest: glass that must show the
live page (sticky bars over scrolling content, menus, sheets), material, and the controls'
wiring.

## 1. Page anatomy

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

## 2. Tailwind 4 / Next.js

- Put the tokens in `:root` (from `tokens.md`) and map them in `@theme` so `bg-material`,
  `text-muted` and `rounded-card` exist.
- Keep **one** `@layer components` block. Turbopack silently dropped a second one.
- Render the wallpaper once in the root layout, and the lens engine once in a client
  component that runs the same code as `liquid-glass.js`.
- Radix / shadcn dialogs: give the content `glass glass-raised`, and the overlay a 25% (light)
  / 45% (dark) black dim.

## 3. Traps (each one shipped once)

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

## 4. Motion recipes

- **Materialise:** scale 0.92 → 1 and blur 8px → 0 with `snappy` (menus and dialogs carry no
  momentum, so no visible bounce); never a plain fade.
- **Selection platter** (segmented, tabs): slide with `snappy`, stretch 6–10% in the
  direction of travel with `gel`.
- **Press:** scale 1.09 on glass controls, 0.97 on material, with `quick`.
- **Value change** (stepper, totals): the old value slides out the way it came, the new one
  slides in from the other side (`stepTo`).
- **Theme switch:** a circle grows from the toggle (View Transitions) over 600 ms.
- Respect `prefers-reduced-motion`: swap movement for a 150 ms cross-fade.

## 5. Checklist

Light and dark · reduce transparency (glass becomes solid) · increase contrast · keyboard
focus rings visible on glass · 44px hit targets · nothing animates by itself near 0.2 Hz ·
built CSS checked for both backdrop-filter lines.
