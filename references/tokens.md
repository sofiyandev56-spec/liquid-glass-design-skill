# Design tokens

The exact values. They are copied into `assets/liquid-glass.css` (web) and `assets/print.css`
(PDF), and used by `scripts/glass_deck.mjs` (slides). The CSS is the source of truth if
these two ever disagree.

## 1. iOS 26 system colours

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

## 2. Semantic colours (the grouped set)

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

### Accent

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

### Status colours (text-safe on white)

- Success: #0a7238 (dark: #30d158).
- Danger: #c01b2e (dark: #ff8e92).
- Warning: #8a5200 (dark: #ffd60a).

Their fills are the system green, red and orange.

### Chart series order

green, blue, orange, purple, mint, pink, yellow, indigo.

## 3. Materials and glass

### Standard material (content layer: cards, panels, lists)

| | Light | Dark |
|---|---|---|
| Background | rgb(255 255 255/.76) | rgb(28 28 30/.72) |
| Backdrop filter | blur(28px) saturate(1.7) | same |
| Shadow | 0 .5px 1px rgb(0 0 0/.04), 0 6px 20px -10px rgb(0 0 0/.10) | 0 0 0 .5px rgb(255 255 255/.06), 0 8px 24px -12px rgb(0 0 0/.6) |

### Liquid Glass (navigation layer)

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

### Wallpaper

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

## 4. Typography

### Font stacks (never ship SF font files; Apple's licence forbids it)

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

### Screen text styles (iOS Large default, with SF's tracking)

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

### Print text styles (A4/Letter PDF, in pt: Apple's ratios scaled so Body = 10.5pt)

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

### Slide text styles (16:9 at 13.333 × 7.5 in, in pt)

| Style | pt | Weight | Use |
|---|---|---|---|
| Hero | 60–72 | 700 | title slide, section openers, one-line statements |
| Title | 36–40 | 700 | slide title, left-aligned, sentence case |
| Subtitle | 20–24 | 500, muted | under titles |
| Body | 18–20 | 400 | at most ~6 lines a slide |
| Stat | 72–96 | 600 rounded | the one big number |
| Caption | 12–14 | 500, muted | sources, labels |

## 5. Shape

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

## 6. Spacing and sizing

- Work on a 4-pt grid: 4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80.
- **Minimum hit target:** 44 × 44 px. On desktop, 28px is acceptable for dense controls if
  their spacing compensates.
- **Page gutters:** 16px on phone, 20–24px on tablet, 32px or more on desktop. Content max
  width is about 1100–1200px, and text measure 60–75 characters.
- **Bars:** toolbars 52–56px, tab bar capsule 62–64px tall with 10px bottom inset, buttons on
  glass 36–44px.

## 7. Motion

### Springs (Apple's duration-and-bounce model)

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

### Other curves

- **`--ease-out: cubic-bezier(0.32, 0.72, 0, 1)`**, Apple's standard deceleration. Use it for
  opacity and colour, where springs make no sense.
- **Exits:** fast and plain, 0.2–0.28s with `cubic-bezier(0.4, 0, 1, 1)`. They never bounce.
- **Durations:** micro feedback 120–250ms; state change 300–500ms; settle up to ~900ms with a
  spring. Nothing blocks input.
- **Stagger** related items by 30–40ms.
