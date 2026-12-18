# Liquid Glass design skill

An agent skill that makes AI coding agents (Claude Code, Google Antigravity and others that
read `SKILL.md`) build in the style of Apple's iOS 26 / macOS 26 **Liquid Glass** design:
websites, PDF study notes and handouts, and PowerPoint slides.

It packs the design guidance (Human Interface Guidelines and WWDC25 sessions, paraphrased),
exact tokens, a tested web kit and a tested print kit, so the agent does not have to research
them again on every project.

Version 2 merges three skills and one component into one:

| From | Brings |
|---|---|
| This project | Liquid Glass web, PDF and slide kits, tokens, distilled HIG and WWDC guidance |
| [emilkowalski/skills](https://github.com/emilkowalski/skills) (MIT) | Motion, gestures, animation review and performance, mobile polish, SwiftUI and Expo |
| [dickwu/apple-design-skill](https://github.com/dickwu/apple-design-skill) (MIT) | Design review method, code audit, cross-platform translation, contrast maths |
| [zerowing liquid-glass](https://github.com/MuhammadaliMS/liquid-glass) (MIT) | Ray-traced WebGL glass for websites: the `<liquid-glass>` component and its backdrops |

It also adds a guide to making a site look designed rather than AI-generated, a checker for
the common tells, and an editorial product hero. See [NOTICE.md](NOTICE.md).

## What's inside

| Path | What it is |
|---|---|
| `GUIDE.md` / `GUIDE.pdf` | Everything below in one file, to hand to any agent (or read) before a project |
| `SKILL.md` | Entry point: when to use it, ten rules, hard-won lessons, workflows |
| `references/web.md` | Using the web kit, Tailwind 4 / Next.js notes, a table of traps, motion recipes |
| `references/principles.md` | Distilled design guidance: glass, layout, colour, dark mode, materials, type, motion, icons, accessibility |
| `references/tokens.md` | Exact colours (iOS 26 system palette, light/dark/increased contrast), materials, type scales for screen, print and slides, radii, springs |
| `references/webgl-glass.md` + `assets/glass-scene-starter.html` | **The default glass for websites:** zerowing's ray-traced `<liquid-glass>` web component (vendored in `assets/vendor/`, MIT), how to map Apple's material onto it, accessibility additions, Next.js recipe, traps |
| `assets/liquid-glass.css` + `liquid-glass.js` | Framework-free web kit: glass, material cards, toolbar, tab bar, switch, segmented control, slider, stepper, theme switch, lens effect in Chromium |
| `assets/web-starter.html` | Demo page using the kit |
| `assets/print.css` + `notes-template.html` | PDF notes kit: full-bleed wallpaper, glass cards by kind (definition, example, exam tip…), tables, code, diagrams, light / dark / ink-saver themes |
| `scripts/html_to_pdf.mjs` | HTML → PDF with headless Chrome (or Playwright) |
| `scripts/md_to_pdf.mjs` | Markdown → Liquid Glass PDF with cover, contents and glass cards (`npm i marked`) |
| `scripts/glass_deck.mjs` + `assets/deck-outline.json` | Outline JSON → `.pptx`: Chrome renders the real glass as each slide's background, text stays native and editable (`npm i pptxgenjs`) |
| `scripts/pdf_to_png.swift` | Renders PDF pages to PNG on macOS, to check the result |
| `references/craft.md` + `assets/hero-editorial.html` | The 20 tells of an AI-built site, a six-step premium hero, real glass versus blur |
| `scripts/slop_check.mjs` | Flags those tells and the worst motion mistakes in HTML, CSS and component files |
| `scripts/contrast.mjs` | WCAG contrast for text and background pairs |
| `references/review/` | Design review lenses, code audit, cross-platform translation, glass checklist |
| `references/emil/`, `references/native/` | Motion and interaction craft, SwiftUI and Expo |

## Install

Copy or clone this repository as a folder named `apple-design` into your agent's skills folder:

```bash
git clone https://github.com/sofiyandev56-spec/liquid-glass-design-skill ~/.claude/skills/apple-design
```

- **Claude Code:** `~/.claude/skills/apple-design/` (all projects) or `.claude/skills/apple-design/` (one project)
- **Google Antigravity:** a project's `.agent/skills/apple-design/` (see Antigravity's Skills docs for the global folder)

Keep the whole folder: `SKILL.md` loads the files next to it.

## Try it

```bash
node scripts/html_to_pdf.mjs assets/notes-template.html notes.pdf      # PDF notes
npm i pptxgenjs marked
node scripts/glass_deck.mjs assets/deck-outline.json deck.pptx --pdf   # slides
node scripts/md_to_pdf.mjs GUIDE.md guide.pdf                           # any Markdown
```

Open `assets/glass-scene-starter.html` and `assets/web-starter.html` over a local server (`python3 -m http.server` in `assets/`) to see the WebGL glass and the CSS kit.

Needs Google Chrome (or Chromium/Edge) for PDFs and Node 18+.

## Notes

- **Fonts:** no Apple fonts are included or redistributed. The kits name SF Pro if it is
  installed (macOS; free from developer.apple.com/fonts for design use) and fall back to
  `system-ui` / Inter elsewhere.
- **Icons:** the kit uses Lucide-style outline icons (ISC licence), not SF Symbols, which
  may not be used outside Apple platforms.
- **Slides:** the glass panes are part of each slide's background picture (that is how
  they get real blur); the text on them is native and editable. Change the outline and
  rebuild to move a pane.

## Disclaimer

This is an independent project. It is not affiliated with, endorsed by or sponsored by Apple
Inc. Apple, iOS, macOS, SF Pro and Liquid Glass are trademarks of Apple Inc. Our own guidance
in `references/` is written in our own words from public Apple documentation and talks; the
files under `references/emil/`, `native/` and `review/` are their authors' (see
[NOTICE.md](NOTICE.md)). No copy of Apple's guideline pages is included.

## License

MIT. See [LICENSE](LICENSE). Contributions welcome.
