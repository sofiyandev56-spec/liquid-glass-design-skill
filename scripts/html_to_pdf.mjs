#!/usr/bin/env node
// HTML -> PDF with Chrome, for pages styled with assets/print.css.
//
//   node html_to_pdf.mjs notes.html [notes.pdf] [--png [scale]] [--wait ms]
//
// - Uses an installed Chrome/Chromium/Edge/Brave in headless mode (no npm install).
//   Set CHROME_PATH to pick one. Falls back to Playwright if it is importable.
// - --png also renders every page to <pdf-name>-pages/page-NN.png (macOS, via
//   pdf_to_png.swift) so you can LOOK at the result before handing it over.
// - --wait gives scripts and web fonts time to settle (default 3000 ms).
//
// Chrome is used because it supports everything print.css relies on: @page margin
// boxes with counter(pages), box-decoration-break: clone, named pages, mask-image,
// color-mix(). Safari's "Export as PDF" does not do margin boxes.

import { spawnSync } from "node:child_process";
import { existsSync, readFileSync, statSync } from "node:fs";
import { dirname, resolve, basename, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const args = process.argv.slice(2);
if (!args.length || args.includes("-h") || args.includes("--help")) {
  console.log("usage: node html_to_pdf.mjs in.html [out.pdf] [--png [scale]] [--wait ms]");
  process.exit(args.length ? 0 : 2);
}

const positional = [];
let png = false, scale = "1.5", wait = 3000;
for (let i = 0; i < args.length; i++) {
  const a = args[i];
  if (a === "--png") { png = true; if (args[i + 1] && /^[\d.]+$/.test(args[i + 1])) scale = args[++i]; }
  else if (a === "--wait") wait = Number(args[++i]) || wait;
  else positional.push(a);
}
const input = resolve(positional[0]);
const output = resolve(positional[1] ?? input.replace(/\.html?$/i, "") + ".pdf");
if (!existsSync(input)) { console.error(`not found: ${input}`); process.exit(1); }
const url = pathToFileURL(input).href;

function findChrome() {
  const candidates = [
    process.env.CHROME_PATH,
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    "/Applications/Chromium.app/Contents/MacOS/Chromium",
    "/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge",
    "/Applications/Brave Browser.app/Contents/MacOS/Brave Browser",
    "/Applications/Google Chrome Canary.app/Contents/MacOS/Google Chrome Canary",
  ].filter(Boolean);
  for (const c of candidates) if (existsSync(c)) return c;
  for (const name of ["google-chrome", "google-chrome-stable", "chromium", "chromium-browser", "microsoft-edge"]) {
    const r = spawnSync("which", [name], { encoding: "utf8" });
    if (r.status === 0 && r.stdout.trim()) return r.stdout.trim();
  }
  return null;
}

async function withPlaywright() {
  let chromium;
  try { ({ chromium } = await import("playwright")); } catch { return false; }
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto(url, { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(Math.min(wait, 2000));
  await page.pdf({ path: output, preferCSSPageSize: true, printBackground: true, outline: true, tagged: true });
  await browser.close();
  return true;
}

let ok = false;
const chrome = findChrome();
if (chrome) {
  const flags = [
    "--headless=new", "--disable-gpu", "--no-pdf-header-footer", "--hide-scrollbars",
    "--generate-pdf-document-outline", "--run-all-compositor-stages-before-draw",
    `--virtual-time-budget=${wait}`, `--print-to-pdf=${output}`,
  ];
  if (process.platform === "linux") flags.push("--no-sandbox");
  const r = spawnSync(chrome, [...flags, url], { encoding: "utf8", timeout: 120000 });
  ok = r.status === 0 && existsSync(output) && statSync(output).mtimeMs > Date.now() - 120000;
  if (!ok) console.error((r.stderr || "").split("\n").filter((l) => !/^\[\d+/.test(l)).join("\n").trim());
}
if (!ok) ok = await withPlaywright();
if (!ok) {
  console.error("No Chrome-family browser or Playwright found. Install Chrome, or `npm i -D playwright && npx playwright install chromium`.");
  process.exit(1);
}

// Rough page count: Chrome writes one /Type /Page object per page.
const bytes = readFileSync(output).toString("latin1");
const pages = (bytes.match(/\/Type\s*\/Page(?!s)/g) || []).length;
console.log(`${output}  (${pages || "?"} pages, ${(statSync(output).size / 1024).toFixed(0)} KB)`);

if (png) {
  const outDir = join(dirname(output), basename(output, ".pdf") + "-pages");
  const swift = join(here, "pdf_to_png.swift");
  if (process.platform !== "darwin") console.error("--png needs macOS (PDFKit). Skipped.");
  else {
    const r = spawnSync("swift", [swift, output, outDir, scale], { encoding: "utf8", timeout: 300000 });
    if (r.status === 0) console.log(`page images: ${outDir}`);
    else console.error(r.stderr);
  }
}
