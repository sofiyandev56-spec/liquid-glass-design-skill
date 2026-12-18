# Craft: looking designed, not generated

Read this for any website, landing page, portfolio or product page, and whenever someone asks to
make a UI look less "AI". App screens, dashboards, notes and slides follow the same honesty
rules (§2: no invented numbers, no filler), but not the marketing hero recipe in §3.

Sources: three short video audits of AI-built sites and a glass demo (December 2026), written
here in our own words, and the studio method from dickwu/apple-design-skill (MIT).

## 1. Ground it in the subject first

Before any code, write five lines:

1. **Product, audience, the page's single job.**
2. **Colour:** 4–6 values with roles, light and dark, drawn from the product's own world.
3. **Type:** display, body, and (only if there is data) a utility face.
4. **Signature:** the one thing the page will be remembered by.
5. **Motion:** one moment, or none.

Then test the plan: *would I have produced this for a different product?* If yes, it is a
default. Change it. Boldness goes in one place; everything around it stays quiet.

## 2. Twenty tells of a generated site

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

## 3. Clean is still forgettable: six steps for a hero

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

## 4. Real glass is not blur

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

## 5. Copy

Buttons say what happens ("Pre-order", "Save changes"). Errors say what went wrong and what to
do. Specific beats clever. Read the page aloud: any line that could sit on a competitor's site
unchanged gets rewritten or removed.

## 6. Last look

Remove one thing. Compare the page at 390 px and 1440 px, light and dark. Run
`node scripts/slop_check.mjs <folder>`, then judge T07 and T14 by eye.
