#!/usr/bin/env node
// Liquid Glass slide decks: outline JSON -> .pptx (+ optional preview PNGs and PDF).
//
//   npm i pptxgenjs            (once, in the folder you run this from)
//   node glass_deck.mjs outline.json deck.pptx [--preview] [--pdf] [--hd]
//
// How it works. Each slide is described once (panes, text boxes, shapes) and that one
// description drives two renderers:
//   1. Chrome draws the wallpaper and the glass panes with the real web kit
//      (assets/liquid-glass.css + .js: blur, lit rim, lens) into a 1920x1080 PNG,
//      which becomes the slide background.
//   2. pptxgenjs puts native, editable text and shapes on top, in SF Pro.
// So the glass looks real and every word stays editable. The panes are part of the
// background picture: to move one, change the outline and rebuild.
// --preview also renders each slide with its text in Chrome (<deck>-build/preview-NN.png)
// so you can look at it; --pdf joins those previews into <deck>.pdf for sharing.
//
// Outline:
// { "theme": "light" | "dark", "footer": "Course · Unit 2", "accent": "blue", "title": "Deck title",
//   "slides": [
//     { "layout": "title",   "eyebrow": "", "title": "", "subtitle": "" },
//     { "layout": "section", "number": "1", "title": "", "subtitle": "" },
//     { "layout": "bullets", "title": "", "subtitle": "", "bullets": ["", ""] },
//     { "layout": "two-column", "title": "", "left": {"heading": "", "hue": "green", "bullets": []}, "right": {...} },
//     { "layout": "cards",   "title": "", "cards": [{"title": "", "body": "", "hue": "green", "mark": "1"}] },  // 2-4
//     { "layout": "stats",   "title": "", "stats": [{"value": "2.25", "label": "", "hue": "blue"}] },          // 2-4
//     { "layout": "quote",   "quote": "", "by": "" },
//     { "layout": "code",    "title": "", "lang": "Python", "code": "..." },                                     // <= 14 lines
//     { "layout": "closing", "title": "", "subtitle": "" }
//   ] }
// Every slide may also have "notes" (speaker notes). Keep bullets to 6 or fewer and
// under ~80 characters: text is not auto-shrunk.

import { spawn } from "node:child_process";
import { createRequire } from "node:module";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const assets = resolve(here, "../assets");
const argv = process.argv.slice(2);
const flag = (f) => argv.includes(f);
const pos = argv.filter((a) => !a.startsWith("--"));
if (pos.length < 1) { console.error("usage: node glass_deck.mjs outline.json [deck.pptx] [--preview] [--pdf] [--hd]"); process.exit(2); }
const outlinePath = resolve(pos[0]);
const outPath = resolve(pos[1] ?? outlinePath.replace(/\.json$/i, "") + ".pptx");
const outline = JSON.parse(readFileSync(outlinePath, "utf8"));
const theme = outline.theme === "dark" ? "dark" : "light";
const dark = theme === "dark";
const scale = flag("--hd") ? 2 : 1;
const wantPreview = flag("--preview") || flag("--pdf");

function loadPptx() {
  for (const base of [join(process.cwd(), "x.js"), join(dirname(outPath), "x.js"), import.meta.url]) {
    try { return createRequire(base)("pptxgenjs"); } catch {}
  }
  console.error("pptxgenjs not found. Run `npm i pptxgenjs` in this folder and try again.");
  process.exit(1);
}

// ---------- tokens (from references/tokens.md) ----------
const HUES = {
  red: ["#ff383c", "#ff4245"], orange: ["#ff8d28", "#ff9230"], yellow: ["#ffcc00", "#ffd600"],
  green: ["#34c759", "#30d158"], mint: ["#00c8b3", "#00dac3"], teal: ["#00c3d0", "#00d2e0"],
  cyan: ["#00c0e8", "#3cd3fe"], blue: ["#0088ff", "#0091ff"], indigo: ["#6155f5", "#6d7cff"],
  purple: ["#cb30e0", "#db34f2"], pink: ["#ff2d55", "#ff375f"], brown: ["#ac7f5e", "#b78a66"], gray: ["#8e8e93", "#8e8e93"],
};
const hue = (name) => (HUES[name] ?? HUES.blue)[dark ? 1 : 0];
const mix = (hex, to, amt) => { // amt = share of hex
  const a = hex.match(/\w\w/g).map((h) => parseInt(h, 16)), b = to.match(/\w\w/g).map((h) => parseInt(h, 16));
  return "#" + a.map((v, i) => Math.round(v * amt + b[i] * (1 - amt)).toString(16).padStart(2, "0")).join("");
};
const hueText = (name) => (dark ? mix(hue(name), "#ffffff", 0.72) : mix(hue(name), "#000000", 0.62));
const COLORS = { label: dark ? "#f5f5f7" : "#1d1d1f", muted: dark ? "#aeaeb2" : "#636366" };
const color = (c) => (typeof c === "string" && c.startsWith("#") ? c : COLORS[c] ?? COLORS.label);
const accent = outline.accent ?? "blue";
const FONTS = {
  // [PowerPoint face, CSS stack]. Single quotes only: the stack goes into a style="" attribute.
  display: ["SF Pro Display", "'SF Pro Display', system-ui, 'Inter', sans-serif"],
  text: ["SF Pro Text", "'SF Pro Text', system-ui, 'Inter', sans-serif"],
  rounded: ["SF Pro Rounded", "'SF Pro Rounded', 'SF Pro Display', system-ui, sans-serif"],
  mono: ["SF Mono", "'SF Mono', ui-monospace, Menlo, monospace"],
};

// ---------- geometry (inches, 16:9) ----------
const W = 13.333, H = 7.5, M = 0.75, BOTTOM = H - 0.95, PX = 144; // 1in = 144px at 1920 wide; 1pt = 2px

function header(s, it) {
  it.texts.push({ x: M, y: 0.55, w: W - 2 * M, h: 0.85, text: s.title ?? "", size: 36, font: "display", bold: true, tracking: -0.4 });
  if (s.subtitle) {
    it.texts.push({ x: M, y: 1.38, w: W - 2 * M, h: 0.5, text: s.subtitle, size: 20, font: "text", color: "muted" });
    return 2.15;
  }
  return 1.75;
}
const row = (n, top, gap = 0.3) => {
  const w = (W - 2 * M - gap * (n - 1)) / n;
  return Array.from({ length: n }, (_, i) => ({ x: M + i * (w + gap), y: top, w, h: BOTTOM - top }));
};

function layout(s) {
  const it = { panes: [], texts: [], shapes: [], chrome: true };
  const L = s.layout ?? "bullets";
  if (L === "title" || L === "closing") {
    it.chrome = false;
    if (L === "title") {
      it.panes.push({ x: W - 4.75, y: 1.3, w: 3.6, h: 3.6, kind: "orb" });
      it.panes.push({ x: W - 2.6, y: 4.1, w: 1.5, h: 1.5, kind: "orb-small" });
      if (s.eyebrow) it.texts.push({ x: M, y: 2.2, w: 8, h: 0.4, text: s.eyebrow, size: 15, font: "text", bold: true, caps: true, tracking: 1.5, color: hueText(accent) });
      it.texts.push({ x: M, y: 2.65, w: 7.2, h: 2.2, text: s.title ?? "", size: 66, font: "display", bold: true, tracking: -1.2, lineH: 0.98 });
      if (s.subtitle) it.texts.push({ x: M, y: 4.95, w: 7.6, h: 1.1, text: s.subtitle, size: 22, font: "text", color: "muted", lineH: 1.2 });
    } else {
      it.texts.push({ x: M, y: 2.55, w: W - 2 * M, h: 1.25, text: s.title ?? "Thank you", size: 66, font: "display", bold: true, align: "center", tracking: -1.2 });
      if (s.subtitle) it.texts.push({ x: M + 1.5, y: 3.95, w: W - 2 * M - 3, h: 1, text: s.subtitle, size: 22, font: "text", color: "muted", align: "center", lineH: 1.2 });
    }
    return it;
  }
  if (L === "section") {
    it.panes.push({ x: M, y: 2.3, w: 2.5, h: 2.5, kind: "orb" });
    it.texts.push({ x: M, y: 2.3, w: 2.5, h: 2.5, text: String(s.number ?? ""), size: 88, font: "rounded", bold: true, align: "center", valign: "middle", color: hueText(accent) });
    it.texts.push({ x: M + 3.0, y: 2.65, w: W - 2 * M - 3.0, h: 1.0, text: s.title ?? "", size: 52, font: "display", bold: true, tracking: -0.8 });
    if (s.subtitle) it.texts.push({ x: M + 3.0, y: 3.7, w: W - 2 * M - 3.0, h: 0.9, text: s.subtitle, size: 22, font: "text", color: "muted", lineH: 1.2 });
    return it;
  }
  if (L === "quote") {
    const p = { x: 1.5, y: 1.25, w: W - 3, h: 4.9, kind: "pane" }; it.panes.push(p);
    it.texts.push({ x: p.x + 0.55, y: p.y + 0.2, w: 1.2, h: 1.2, text: "“", size: 110, font: "display", bold: true, color: hueText(accent) });
    it.texts.push({ x: p.x + 0.8, y: p.y + 1.25, w: p.w - 1.6, h: p.h - 2.3, text: s.quote ?? "", size: 30, font: "display", lineH: 1.2, tracking: -0.3 });
    if (s.by) it.texts.push({ x: p.x + 0.8, y: p.y + p.h - 0.95, w: p.w - 1.6, h: 0.5, text: "— " + s.by, size: 17, font: "text", color: "muted" });
    return it;
  }
  const top = header(s, it);
  if (L === "two-column") {
    row(2, top, 0.35).forEach((p, k) => {
      const c = (k ? s.right : s.left) ?? {};
      it.panes.push({ ...p, kind: "pane" });
      if (c.heading) it.texts.push({ x: p.x + 0.45, y: p.y + 0.38, w: p.w - 0.9, h: 0.55, text: c.heading, size: 24, font: "display", bold: true, color: c.hue ? hueText(c.hue) : "label" });
      it.texts.push({ x: p.x + 0.45, y: p.y + (c.heading ? 1.05 : 0.4), w: p.w - 0.9, h: p.h - 1.4, bullets: c.bullets ?? [], size: 18, font: "text", lineH: 1.2, paraAfter: 10 });
    });
  } else if (L === "cards" || L === "stats") {
    const list = (L === "cards" ? s.cards : s.stats) ?? [];
    row(Math.max(1, list.length), top).forEach((p, k) => {
      const c = list[k] ?? {}, h = c.hue ?? accent;
      it.panes.push({ ...p, kind: "pane", hue: c.hue ? hue(h) : null });
      if (L === "cards") {
        it.shapes.push({ x: p.x + 0.42, y: p.y + 0.42, w: 0.62, h: 0.62, r: 0.15, fill: hue(h) });
        it.texts.push({ x: p.x + 0.42, y: p.y + 0.42, w: 0.62, h: 0.62, text: String(c.mark ?? k + 1), size: 20, font: "rounded", bold: true, align: "center", valign: "middle", color: "#ffffff" });
        it.texts.push({ x: p.x + 0.42, y: p.y + 1.3, w: p.w - 0.84, h: 0.95, text: c.title ?? "", size: 24, font: "display", bold: true, lineH: 1.05 });
        it.texts.push({ x: p.x + 0.42, y: p.y + 2.25, w: p.w - 0.84, h: p.h - 2.6, text: c.body ?? "", size: 16, font: "text", color: "muted", lineH: 1.3 });
      } else {
        const mid = p.y + p.h / 2;
        it.texts.push({ x: p.x + 0.3, y: mid - 1.05, w: p.w - 0.6, h: 1.3, text: String(c.value ?? ""), size: list.length > 3 ? 60 : 72, font: "rounded", bold: true, align: "center", valign: "bottom", color: hueText(h), tracking: -1 });
        it.texts.push({ x: p.x + 0.35, y: mid + 0.35, w: p.w - 0.7, h: 1.2, text: c.label ?? "", size: 17, font: "text", color: "muted", align: "center", lineH: 1.25 });
      }
    });
  } else if (L === "code") {
    const p = { x: M, y: top, w: W - 2 * M, h: BOTTOM - top, kind: "pane" }; it.panes.push(p);
    if (s.lang) it.texts.push({ x: p.x + 0.5, y: p.y + 0.32, w: 4, h: 0.3, text: s.lang, size: 11, font: "text", bold: true, caps: true, tracking: 1.4, color: "muted" });
    it.texts.push({ x: p.x + 0.5, y: p.y + 0.75, w: p.w - 1, h: p.h - 1.0, text: s.code ?? "", size: 15, font: "mono", lineH: 1.3, pre: true });
  } else { // bullets
    const p = { x: M, y: top, w: W - 2 * M, h: BOTTOM - top, kind: "pane" }; it.panes.push(p);
    const b = s.bullets ?? [];
    it.texts.push({ x: p.x + 0.5, y: p.y + 0.42, w: p.w - 1, h: p.h - 0.8, bullets: b, size: b.length > 5 ? 20 : 22, font: "text", lineH: 1.18, paraAfter: 12 });
  }
  return it;
}
const chromeTexts = (i, n) => {
  const t = [{ x: W - M - 1.15, y: H - 0.66, w: 1.15, h: 0.4, text: `${i + 1} / ${n}`, size: 11, font: "rounded", bold: true, align: "center", valign: "middle", color: "muted" }];
  if (outline.footer) t.push({ x: M, y: H - 0.66, w: 7, h: 0.4, text: outline.footer, size: 11, font: "text", color: "muted", valign: "middle" });
  return t;
};

// ---------- HTML (background and preview) ----------
const esc = (t) => String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const box = (o) => `left:${o.x * PX}px;top:${o.y * PX}px;width:${o.w * PX}px;height:${o.h * PX}px`;
function html(it, idx, n, withText) {
  const panes = it.panes.map((p) => {
    if (p.kind === "orb") return `<div class="glass glass-raised orb" style="${box(p)}"></div>`;
    if (p.kind === "orb-small") return `<div class="glass orb" style="${box(p)}"></div>`;
    return `<div class="pane${p.hue ? " tinted" : ""}" style="${box(p)};${p.hue ? `--pane-hue:${p.hue}` : ""}"></div>`;
  }).join("");
  const capsule = it.chrome ? `<div class="glass glass-control num" style="${box({ x: W - M - 1.15, y: H - 0.66, w: 1.15, h: 0.4 })}"></div>` : "";
  let text = "";
  if (withText) {
    const t = it.chrome ? [...it.texts, ...chromeTexts(idx, n)] : it.texts;
    text = it.shapes.map((s) => `<div style="position:absolute;${box(s)};border-radius:${s.r * PX}px;background:${s.fill}"></div>`).join("") +
      t.map((o) => {
        const st = [box(o), `font-family:${FONTS[o.font ?? "text"][1]}`, `font-size:${o.size * 2}px`, `font-weight:${o.bold ? 700 : 400}`,
          `color:${color(o.color)}`, `text-align:${o.align ?? "left"}`, `line-height:${o.lineH ?? 1.15}`,
          `letter-spacing:${(o.tracking ?? 0) * 2}px`, o.caps ? "text-transform:uppercase" : "", "position:absolute;display:flex;flex-direction:column",
          `justify-content:${{ middle: "center", bottom: "flex-end" }[o.valign] ?? "flex-start"}`, o.pre ? "white-space:pre" : ""].join(";");
        const body = o.bullets
          ? `<ul>${o.bullets.map((b) => `<li style="margin-bottom:${(o.paraAfter ?? 0) * 2}px">${esc(b)}</li>`).join("")}</ul>`
          : `<div>${o.pre ? esc(o.text) : esc(o.text).replace(/\n/g, "<br>")}</div>`;
        return `<div style="${st}">${body}</div>`;
      }).join("");
  }
  return `<!doctype html><html class="${theme}"><head><meta charset="utf-8">
<link rel="stylesheet" href="${pathToFileURL(join(assets, "liquid-glass.css")).href}">
<script src="${pathToFileURL(join(assets, "liquid-glass.js")).href}"></script>
<style>
html,body{margin:0;width:1920px;height:1080px;overflow:hidden}
.ambient::before{animation:none!important}
.pane{position:absolute;border-radius:34px;background:var(--material);
 -webkit-backdrop-filter:blur(40px) saturate(1.7);backdrop-filter:blur(40px) saturate(1.7);
 box-shadow:inset 0 0 0 1.5px light-dark(rgb(255 255 255/.75),rgb(255 255 255/.09)),
  inset 0 2px 0 light-dark(rgb(255 255 255/.95),rgb(255 255 255/.16)),
  0 2px 6px light-dark(rgb(0 0 0/.04),rgb(0 0 0/.3)), 0 30px 70px -30px light-dark(rgb(0 0 0/.22),rgb(0 0 0/.7))}
.pane.tinted{background:color-mix(in srgb,var(--pane-hue) 9%,var(--material))}
.glass{position:absolute!important}
.orb,.orb::before,.orb::after{border-radius:50%!important;corner-shape:round!important}
.num{border-radius:999px}
ul{margin:0;padding:0 0 0 1.05em;list-style:none}
li{position:relative}
li::before{content:"";position:absolute;left:-.95em;top:.5em;width:.32em;height:.32em;border-radius:50%;background:${hueText(accent)}}
</style></head><body><div class="ambient"></div>${panes}${capsule}${text}</body></html>`;
}

// ---------- Chrome ----------
const chrome = [process.env.CHROME_PATH, "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/Applications/Chromium.app/Contents/MacOS/Chromium", "/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge",
  "/usr/bin/google-chrome", "/usr/bin/chromium", "/usr/bin/chromium-browser"].filter(Boolean).find((p) => existsSync(p));
if (!chrome) { console.error("Chrome/Chromium not found (set CHROME_PATH)."); process.exit(1); }
const run = (args) => new Promise((res, rej) => {
  const p = spawn(chrome, args, { stdio: "ignore" });
  p.on("exit", (code) => (code === 0 ? res() : rej(new Error(`chrome exited ${code}`))));
});
const shot = (file, png) => run(["--headless=new", "--hide-scrollbars", "--window-size=1920,1080",
  `--force-device-scale-factor=${scale}`, "--virtual-time-budget=4000", `--screenshot=${png}`, pathToFileURL(file).href]);
async function pool(jobs, size = 4) {
  const q = jobs.slice();
  await Promise.all(Array.from({ length: size }, async () => { while (q.length) await q.shift()(); }));
}

// ---------- build ----------
const build = outPath.replace(/\.pptx$/i, "") + "-build";
mkdirSync(build, { recursive: true });
const slides = outline.slides ?? [];
const n = slides.length;
const models = slides.map(layout);
const nn = (i) => String(i + 1).padStart(2, "0");
const jobs = [];
models.forEach((it, i) => {
  writeFileSync(join(build, `bg-${nn(i)}.html`), html(it, i, n, false));
  jobs.push(() => shot(join(build, `bg-${nn(i)}.html`), join(build, `bg-${nn(i)}.png`)));
  if (wantPreview) {
    writeFileSync(join(build, `preview-${nn(i)}.html`), html(it, i, n, true));
    jobs.push(() => shot(join(build, `preview-${nn(i)}.html`), join(build, `preview-${nn(i)}.png`)));
  }
});
await pool(jobs);

const PptxGenJS = loadPptx();
const pptx = new PptxGenJS();
pptx.layout = "LAYOUT_WIDE"; // 13.333 x 7.5 in
if (outline.title) pptx.title = outline.title;
const hex = (c) => color(c).replace("#", "").toUpperCase();
const addText = (slide, o) => {
  const base = {
    x: o.x, y: o.y, w: o.w, h: o.h, margin: 0, fontFace: FONTS[o.font ?? "text"][0], fontSize: o.size,
    bold: !!o.bold, color: hex(o.color), align: o.align ?? "left", valign: o.valign ?? "top",
    lineSpacingMultiple: o.lineH ?? 1.15, charSpacing: o.tracking ?? 0,
  };
  if (o.bullets) {
    slide.addText(o.bullets.map((b) => ({ text: b, options: { bullet: { code: "25CF", indent: Math.round(o.size * 1.05) }, paraSpaceAfter: o.paraAfter ?? 0, breakLine: true } })), base);
  } else {
    slide.addText(o.caps ? String(o.text).toUpperCase() : String(o.text), base);
  }
};
models.forEach((it, i) => {
  const s = pptx.addSlide();
  s.background = { path: join(build, `bg-${nn(i)}.png`) };
  for (const sh of it.shapes) s.addShape(pptx.ShapeType.roundRect, { x: sh.x, y: sh.y, w: sh.w, h: sh.h, rectRadius: sh.r, fill: { color: sh.fill.replace("#", "") }, line: { type: "none" } });
  for (const o of it.texts) addText(s, o);
  if (it.chrome) for (const o of chromeTexts(i, n)) addText(s, o);
  if (slides[i].notes) s.addNotes(slides[i].notes);
});
await pptx.writeFile({ fileName: outPath });
console.log(`${outPath}  (${n} slides)`);

if (flag("--pdf")) {
  const pdf = outPath.replace(/\.pptx$/i, ".pdf");
  const deckHtml = join(build, "deck.html");
  writeFileSync(deckHtml, `<!doctype html><style>@page{size:13.333in 7.5in;margin:0}body{margin:0}img{display:block;width:13.333in;height:7.5in;break-after:page}</style>` +
    models.map((_, i) => `<img src="preview-${nn(i)}.png">`).join(""));
  await run(["--headless=new", "--no-pdf-header-footer", `--print-to-pdf=${pdf}`, pathToFileURL(deckHtml).href]);
  console.log(`${pdf}  (picture PDF of the previews, for sharing)`);
}
if (wantPreview) console.log(`previews: ${build}/preview-NN.png`);
