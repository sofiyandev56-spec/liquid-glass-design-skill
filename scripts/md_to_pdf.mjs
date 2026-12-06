#!/usr/bin/env node
// Markdown -> Liquid Glass PDF (cover, contents, glass cards), using assets/print.css.
//
//   npm i marked              (once, in the folder you run this from)
//   node md_to_pdf.mjs notes.md [notes.pdf] [--title "…"] [--eyebrow "…"] [--lede "…"]
//                     [--footer "…"] [--theme light|dark|paper] [--no-cover] [--png]
//
// Mapping:
// - Each "## " heading becomes a numbered section and a row in the contents.
// - A blockquote whose first words are bold picks a card kind:
//     > **Definition** …   > **Key idea** …   > **Example** …   > **Watch out** …
//     > **Exam tip** …     > **Formula** …    > **Summary** …   > **Note** … (anything else)
// - Tables are put on a glass card; fenced code becomes a code well.
// - With no --title, the first "# " heading is the cover title and the paragraph after it
//   the lede.

import { createRequire } from "node:module";
import { spawnSync } from "node:child_process";
import { readFileSync, writeFileSync, copyFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const argv = process.argv.slice(2);
const valued = new Set(["title", "eyebrow", "lede", "footer", "theme"]);
const opt = (k, d) => { const i = argv.indexOf(`--${k}`); return i >= 0 ? argv[i + 1] : d; };
const has = (k) => argv.includes(`--${k}`);
const pos = argv.filter((a, i) => !a.startsWith("--") && !(i > 0 && valued.has(argv[i - 1].slice(2))));
if (!pos.length) { console.error("usage: node md_to_pdf.mjs in.md [out.pdf] [--title …] [--footer …] [--theme light|dark|paper]"); process.exit(2); }
const input = resolve(pos[0]);
const output = resolve(pos[1] ?? input.replace(/\.md$/i, "") + ".pdf");

let marked;
for (const base of [join(process.cwd(), "x.js"), join(dirname(input), "x.js"), import.meta.url]) {
  try { ({ marked } = createRequire(base)("marked")); break; } catch {}
}
if (!marked) { console.error("marked not found. Run `npm i marked` here and try again."); process.exit(1); }

let md = readFileSync(input, "utf8").replace(/^---\n[\s\S]*?\n---\n/, "");
let title = opt("title"), lede = opt("lede");
if (!title) {
  const m = md.match(/^# (.+)\n+([^#\n][^\n]*)?/m);
  if (m) { title = m[1].trim(); if (!lede && m[2]) lede = m[2].trim(); md = md.replace(m[0], ""); }
}
const esc = (t) => String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const HUES = ["blue", "indigo", "teal", "green", "orange", "mint", "pink", "purple", "cyan", "red"];
const KINDS = [[/^definition/i, "k-def"], [/^key/i, "k-key"], [/^(example|e\.g)/i, "k-eg"], [/^(watch out|warning|trap|careful)/i, "k-warn"],
  [/^(exam tip|tip)/i, "k-tip"], [/^formula/i, "k-formula"], [/^(summary|remember)/i, "k-sum"], [/^(question|practice)/i, "k-q"]];

const sections = [];
let body = marked.parse(md, { gfm: true });
body = body.replace(/<h2>(.*?)<\/h2>/g, (_, t) => {
  const i = sections.length, hue = HUES[i % HUES.length];
  sections.push({ t: t.replace(/<[^>]+>/g, ""), hue });
  return `<h2 id="s${i + 1}" style="--hue:var(--sys-${hue})"><span class="sec">${i + 1}</span>${t}</h2>`;
});
body = body.replace(/<blockquote>\s*<p><strong>(.*?)<\/strong>[.:]?\s*([\s\S]*?)<\/blockquote>/g, (_, label, rest) => {
  const kind = (KINDS.find(([re]) => re.test(label)) ?? [0, "k-note"])[1];
  return `<div class="card ${kind}"><p class="label">${label}</p><p>${rest}</div>`;
});
body = body.replace(/<blockquote>([\s\S]*?)<\/blockquote>/g, `<div class="card k-note tint">$1</div>`);
body = body.replace(/<table>([\s\S]*?)<\/table>/g, `<div class="card flow"><table>$1</table></div>`);
body = body.replace(/<pre><code class="language-([\w+-]+)">/g, `<pre data-lang="$1"><code>`);

const theme = opt("theme", "light");
const footer = opt("footer", title ?? "");
const cover = has("no-cover") || !title ? "" : `
<section class="cover">
  ${opt("eyebrow") ? `<p class="eyebrow" style="--hue:var(--sys-blue)">${esc(opt("eyebrow"))}</p>` : ""}
  <h1 class="display">${esc(title)}</h1>
  ${lede ? `<p class="lede">${esc(lede)}</p>` : ""}
  ${sections.length ? `<div class="chips">${sections.slice(0, 6).map((s) => `<span class="chip glass"><span class="dot" style="--hue:var(--sys-${s.hue})"></span>${esc(s.t)}</span>`).join("")}</div>` : ""}
</section>`;
const toc = sections.length > 2 ? `<h1>Contents</h1><div class="card"><ol class="toc">${sections.map((s, i) =>
  `<li><span class="tile" style="--hue:var(--sys-${s.hue})">${i + 1}</span><a class="t" href="#s${i + 1}">${esc(s.t)}</a></li>`).join("")}</ol></div><div class="new-page"></div>` : "";

const page = `<!DOCTYPE html><html lang="en" class="${theme === "light" ? "" : esc(theme)}"><head><meta charset="utf-8">
<title>${esc(title ?? "Document")}</title><link rel="stylesheet" href="print.css">
<style>
@page { @bottom-left { content: "${footer.replace(/["\\]/g, "")}"; } }
@page cover { @bottom-left { content: none; } }
@page cover-dark { @bottom-left { content: none; } }
@page cover-paper { @bottom-left { content: none; } }
</style></head><body><div class="wallpaper" aria-hidden="true"></div><main class="sheet">${cover}${toc}${body}</main></body></html>`;

const htmlOut = output.replace(/\.pdf$/i, "") + ".html";
writeFileSync(htmlOut, page);
copyFileSync(join(here, "../assets/print.css"), join(dirname(htmlOut), "print.css"));
const r = spawnSync(process.execPath, [join(here, "html_to_pdf.mjs"), htmlOut, output, ...(has("png") ? ["--png"] : [])], { stdio: "inherit" });
process.exit(r.status ?? 1);
