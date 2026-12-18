# Notice

This skill combines our own work with three MIT-licensed projects. Their licence texts are in
`licenses/`, and each imported file names its source and commit in its first line.

## emilkowalski/skills

<https://github.com/emilkowalski/skills>, commit `8191efe`, MIT, © 2026 Emil Kowalski.

- `references/emil/` and `references/native/`. Each former skill is now one reference file:
  front matter and stand-alone greetings removed, links between files rewritten.
  `apple-design` is `fluid-interfaces.md`; `emil-design-eng` is `design-engineering.md`.
- Not included: `ask-emil` (it only routes between the other skills; `SKILL.md` does that here).

## dickwu/apple-design-skill

<https://github.com/dickwu/apple-design-skill>, commit `244c446`, MIT, © 2026 Peilin Wu.

- `references/review/`: review method, code audit, cross-platform notes, Liquid Glass checklist,
  adapted to this folder layout.
- `scripts/contrast.mjs`: colour maths, with a new command line.
- The "ground it in the subject" method in `references/craft.md`.
- Not included: Apple's guideline pages in its `references/hig/`. That text is Apple's and the
  MIT licence does not cover it. Also left out: Portuguese copy notes, evaluations, the page
  generator and the plugin manifests.

To review against Apple's wording, you may keep your own local copy of those pages in
`references/hig/`. The folder is git-ignored.

## zerowing/liquid-glass

<https://github.com/MuhammadaliMS/liquid-glass> (demo: zerowing.in/glass), tag `v1.1.1`, commit
`32cd7f8`, MIT, © 2026 zerowing.

- `assets/vendor/zerowing-liquid-glass.js`: the built `dist/liquid-glass.js`, unmodified, with a
  one-line attribution comment added at the top.
- `assets/vendor/backdrops/*.webp`: the demo site's backdrop images.
- `references/webgl-glass.md` and `assets/glass-scene-starter.html` are ours, written from its
  README and source.
- To update: build or download a newer tagged `dist/liquid-glass.js`, read it, replace the file
  and bump the version here and in the reference.

## Videos

The list of AI tells, the six-step hero and the glass-versus-blur point in `references/craft.md`
come from short social videos about AI-built websites, restated in our own words. No footage,
artwork or branding from them is included.
