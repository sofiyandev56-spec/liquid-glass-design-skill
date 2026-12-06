# Apple design principles, distilled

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

## 1. Liquid Glass: what the material is and does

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

### Variants: Regular and Clear (never mix them)
- **Regular** is the default. It blurs and adjusts the luminosity of the backdrop to keep
  text legible. Use it for anything with a lot of text: alerts, sidebars, popovers, menus.
- **Clear** is highly translucent, for controls floating over rich media (photos, video,
  maps). It needs bold, bright content on top. Over bright media, add a dimming layer of
  about 35% black behind it; over dark media, or with system playback controls, none is
  needed.
- Pick one variant per context. Regular and Clear side by side look broken.

### Scroll edge effects
- Where floating glass controls sit over scrolling content, the content blurs and fades into
  the edge instead of meeting a hard divider line. They aren't decoration, and they don't
  darken like an overlay.
- **Soft** edge (default, mostly iOS): a gentle fade. Over dark content it dims.
- **Hard** edge (mostly macOS): a more opaque band, for pinned table headers, interactive
  text or controls without backgrounds.
- One edge effect per view. Don't stack or mix the two. Only use one where floating UI
  actually sits above content.

---

## 2. Where glass goes, and where it never goes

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

## 3. The new design system: shape, hierarchy, bars, menus (WWDC25-356)

### Shape and concentricity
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

### Hierarchy and harmony
- Design every element in relation to the whole, from the smallest control to the largest
  surface. Match the system's "key", the way instruments play in the same musical key.
- **Typography is bolder and left-aligned**, especially in alerts and onboarding.
- **Hierarchy comes from layout and grouping, not decoration.** Remove custom backgrounds and
  borders from bars and buttons; the material separates them already.

### Bars and toolbars
- Group toolbar items by function and frequency; related actions share one background.
- Crowded bar: remove what isn't needed and move secondary actions into a menu (ellipsis).
- **Don't group a symbol with a text button.** Side by side, they read as one button. Give
  text buttons their own container.
- **The primary action (Done, Save) stands apart and is tinted.** On iOS that's a tinted
  checkmark; on macOS, a prominent text button.

### Tab bars
- Tab bars are for top-level navigation only, always visible, each tab with an explicit label
  and a symbol.
- **Never put actions in a tab bar.** Screen-specific actions belong with their content.
- iOS 26 gives search its own tab at the trailing end. An accessory view above the bar can
  hold persistent controls, such as a mini player.

### Sidebars and background extension
- Sidebars are inset panes of glass, with content flowing behind them.
- Full-bleed artwork (a hero image or tinted backdrop) extends under the sidebar. Apple uses a
  mirrored, blurred extension so the image appears to continue. Text and controls stay
  layered above it.

### Menus and symbols
- Use symbols in menus where they help recognition.
- Use **one symbol for a group** of closely related actions; don't tweak a symbol for each
  one. Let the text tell them apart.
- If a symbol could mislead (a pencil might mean "annotate", a checkmark "confirm"), use a
  text label instead.
- Keep each symbol consistent across the whole product and every device.

### Continuity
- Design the anatomy once, then scale it: narrow and vertical on phone, a middle layout on
  tablet, a wide canvas on desktop. Grouped content stays grouped as the layout adapts.

---

## 4. Design foundations: structure, navigation, content (WWDC25-359)

### Structure
- Every screen should answer three questions at a glance: **Where am I? What can I do?
  Where can I go next?**
- Start with information architecture:
  - List every feature and flow.
  - Cut what isn't essential.
  - Rename what's unclear.
  - Group what belongs together.
- Don't let branding stand in for orientation. A screen's title names the screen, not the
  product.

### Navigation
- **Tab bar** for the main sections only. Merge tabs that overlap; every extra tab is one
  more decision.
- **Toolbar on each screen.** Its title names the screen. It holds only that screen's
  essential actions, as symbols. It also carries the back button and sets the scrolling
  context.

### Content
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

### Visual design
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

## 5. Layout (HIG)

### Visual hierarchy
- Put the most important items at the top and leading side (reading order).
- Align elements so the page is easy to scan. Indent to show subordination.
- Group with negative space, container shapes or separators.
- Use progressive disclosure: disclosure triangles, menus, nested views, or horizontally
  scrolling sections.
- **Set controls apart from content with the material** (Liquid Glass) and a scroll edge
  effect, not with a solid or semi-opaque bar background.
- Extend full-screen backgrounds under sidebars, toolbars and tab bars.

### Adaptability
- Respect safe areas, margins and layout guides.
- Support larger text: adjacent items stack vertically, rows grow, nothing is cropped.
- Decide layout by available space (size classes, or breakpoints on the web), not by device
  type or orientation.
- Keep functionality the same at every size. Only how much is visible changes; for example, a
  tab bar can become a sidebar on wide screens.
- Scale background art to fill; never distort its aspect ratio.

### Grids
- Keep spacing consistent; inconsistent gaps stop it reading as a grid.
- Give titled rows extra vertical space.
- Content partly hidden at the edges should be cut off by the same amount on both sides.

### macOS
- Keep critical controls away from a window's bottom edge, since people drag windows partly
  off-screen.

---

## 6. Color (HIG)

### Best practices
- **One colour, one meaning.** If the brand colour marks interactive things, don't also use it
  for plain, non-interactive text.
- **Every colour needs light, dark and increased-contrast versions**, even in a single-theme
  product. (Glass adapts to all of them.)
- Test in bright sunlight and dim rooms, and on different displays. Colours look darker and
  more muted in bright surroundings, and brighter and more saturated in dark ones.
- Remember that translucency changes how nearby colours look.

### Inclusive colour
- **Never rely on colour alone** for state, interactivity or meaning. Add a label, a symbol
  shape or a pattern.
- Mind cultural meaning: red signals danger in some places and good fortune or gains in
  others.

### System colours
- Use system colours by role, not by appearance:
  - Background levels: primary, secondary, tertiary.
  - Label levels: primary to quaternary.
  - Separator and link.
- Don't repurpose a semantic colour; for example, never use the separator colour for text.
- Use the grouped background set for grouped lists and the plain set elsewhere. Primary is
  for the whole view, secondary groups content within it, and tertiary groups within that.
- Exact values are in `tokens.md`.

### Liquid Glass colour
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

### Colour management
- Use sRGB as the safe default. Display P3 gives richer colour on wide-gamut screens (export
  16-bit PNG with the profile embedded).
- P3 gradients can clip on sRGB displays, so check both.

---

## 7. Dark Mode (HIG)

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

## 8. Materials (the content layer)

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

## 9. Typography (HIG)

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

## 10. Motion (HIG + WWDC23-10078)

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

## 11. Interface icons and SF Symbols

### Interface icons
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

### SF Symbols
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

### Apple's standard symbols, with their Lucide equivalents for the web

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

## 12. App icons (HIG + WWDC25-220)

### Layers
- One background layer plus one or more foreground layers, on a **1024 px square canvas**.
- Supply square, unmasked artwork; the system masks it to the rounded shape. On iOS 26 the
  corner is rounder and concentric with the hardware.
- Keep the main content centred.

### Style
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

### Don't bake in effects
- Leave out drop shadows, bevels, gloss, blur and glows. The system adds specular highlights,
  frost, translucency and per-layer shadows, and its versions are dynamic.

### Background
- Use a **soft light-to-dark gradient** or a solid colour.
- Prefer Apple's System Light and Dark gradients to pure white or black.
- Coloured backgrounds keep the light and dark variants distinct.

### Appearance variants
- Each icon has **light, dark, clear and tinted** versions.
- Keep the same features in every version; don't swap elements between them.
- Base the dark icon on the light one, with subdued and complementary colours.
- Clear and tinted versions are even more muted.

### Tools
- Build in **Icon Composer**, which comes with Xcode.

### For web favicons and PWA icons (ours)
- Same rules. Draw it as an SVG on a 32-unit grid, with:
  - A light-to-dark brand gradient.
  - White foreground shapes at varied opacity (55%, 78%, 100%) for depth.
- Export the sizes from one SVG:
  - 180 px full-bleed apple-touch-icon.
  - 192 px and 512 px with a rounded-rectangle radius of about 22.4%.
  - A 512 px maskable version with the mark inside the central 80%.

---

## 13. System experiences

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

## 14. Accessibility, in one place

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
