#!/usr/bin/env node
// Finds the mechanical "an AI built this" tells (references/craft.md §2) and the worst motion
// mistakes in HTML, CSS and component source. No dependencies.
//
//   node scripts/slop_check.mjs <file-or-folder> [...]
//
// Exit 1 when something is found. A line containing `slop-ok` is skipped: use it, with a
// reason, where the pattern carries real information (a measured uptime, a real sequence).
import { readFileSync, readdirSync, statSync } from "node:fs";
import { extname, join } from "node:path";
import { fileURLToPath } from "node:url";

const EXTENSIONS = new Set([".html", ".htm", ".css", ".scss", ".js", ".jsx", ".ts", ".tsx", ".vue", ".svelte", ".astro"]);
const SKIP_DIRS = new Set(["node_modules", ".git", ".next", "dist", "build", "out", "coverage", "vendor"]);

// Rules that read the source line.
const SOURCE_RULES = [
  ["T01", "arrow on a button or link", /<(button|a|Button|Link)\b[^>]*>[^<]*([→↗➜⟶»]|&rarr;)|([→↗➜⟶»]|&rarr;)\s*<\/(button|a|Button|Link)>|<Arrow(Up)?Right\b/],
  ["T06", "sparkle decoration", /[✦✨✧]|<Sparkles?\b|\bSparkles?Icon\b|import[^;]*\bSparkles?\b/],
  ["T10", "pulsing status dot", /animate-ping|animate-pulse[^"']*rounded-full|rounded-full[^"']*animate-pulse|\b(live|pulse)-dot\b/],
  ["T11", "blurred glow blob", /(?<![-\w])filter\s*:\s*blur\(\s*([4-9]\d|\d{3,})px|(?<![-\w])blur-(2xl|3xl|\[([4-9]\d|\d{3,})px\])/],
  ["T12", "Instrument Serif", /Instrument[ _+]Serif/],
  ["T13", "thick coloured left border", /border-(left|inline-start)\s*:\s*([3-9]|\d{2,})px\s+solid(?!\s+transparent)|\bborder-[ls]-(4|8|\[[3-9]px\])/],
  ["T19", "fade-in on scroll", /whileInView|data-aos|animation-timeline\s*:\s*view\(|\b(scroll-reveal|reveal-on-scroll|fade-in-up)\b/],
  ["T20", "dither filter", /\bdither/i],
  ["M01", "transition: all", /transition\s*:\s*all\b|\btransition-all\b/],
  ["M02", "animates from scale(0)", /scale\(\s*0\s*\)|(?<![-\w])scale\s*:\s*0\s*[;,}]/],
  ["M03", "ease-in on UI motion", /(?<![-\w])ease-in(?![-\w])/],
];

// Rules that read only the words a visitor sees.
const COPY_RULES = [
  ["T02", "dots between words", /\S\s*(\s[·•]\s|&middot;)\s*\S/],
  ["T08", "filler word", /\b(seamless(ly)?|elevate[sd]?|unlock(s|ing)?|effortless(ly)?|supercharge[sd]?|quiet(ly)?)\b/i],
  ["T09", "section numbered 01/02/03", /^\s*0[1-9]\s*([—–/-]|$)/],
  ["T16", '"Real …." claim', /\bReal [a-z]+\./],
  ["T17", "round or unsourced statistic", /\b99\.9+\s?%|\b4\.[6-9]\s?(★|\/\s?5|stars?\b)|\b\d+(\.\d+)?[KMB]\+/],
];

const lineOf = (text, index) => text.slice(0, index).split("\n").length;
const blank = (text, pattern) => text.replace(pattern, (m) => m.replace(/[^\n]/g, " "));

// Visible words on a line: text between tags, quoted phrases, and bare prose lines.
function copyOf(line) {
  const parts = [...line.matchAll(/>([^<>{}]+)(?=<|$)/g)].map((m) => m[1]);
  for (const m of line.matchAll(/(["'`])((?:(?!\1)[^<>{}])*\s(?:(?!\1)[^<>{}])*)\1/g)) parts.push(m[2]);
  if (/^\s*[A-Z][^<>{}=;]*[.!?]\s*$/.test(line)) parts.push(line.trim());
  return parts;
}

function isCream(hex) {
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16));
  return r >= g && g >= b && r >= 240 && g >= 232 && r - b >= 6 && r - b <= 35;
}

const twoWordSentences = (text) => {
  const sentences = text.trim().split(/[.!]+(?:\s+|$)/).filter(Boolean);
  return sentences.length >= 2 && /[.!]$/.test(text.trim()) && sentences.every((s) => {
    const words = s.trim().split(/\s+/).length;
    return words >= 2 && words <= 3;
  });
};

export function check(source, file) {
  const raw = source.split("\n");
  const text = blank(blank(source, /\/\*[\s\S]*?\*\//g), /<!--[\s\S]*?-->/g);
  const findings = [];
  const add = (id, label, line) => {
    if (raw[line - 1]?.includes("slop-ok")) return;
    if (findings.some((f) => f.id === id && f.line === line)) return;
    findings.push({ file, line, id, label, snippet: raw[line - 1].trim().slice(0, 100) });
  };

  text.split("\n").forEach((line, i) => {
    const n = i + 1;
    for (const [id, label, re] of SOURCE_RULES) if (re.test(line)) add(id, label, n);
    for (const part of copyOf(line)) {
      for (const [id, label, re] of COPY_RULES) if (re.test(part)) add(id, label, n);
      if (twoWordSentences(part)) add("T18", "chopped two-word sentences", n);
    }
    for (const m of line.matchAll(/(?:background(?:-color)?|--(?:bg|background)[\w-]*)\s*:\s*#([0-9a-f]{6})\b|bg-\[#([0-9a-f]{6})\]/gi)) {
      if (isCream(m[1] ?? m[2])) add("T04", "warm cream background", n);
    }
    if (/\bbg-(amber|orange)-50\b/.test(line)) add("T04", "warm cream background", n);
  });

  const everywhere = (id, label, re) => {
    for (const m of text.matchAll(re)) add(id, label, lineOf(text, m.index));
  };
  everywhere("T05", "italic word in the headline", /<h[12]\b[^>]*>(?:(?!<\/h[12]>)[\s\S])*?<(em|i\b|span[^>]*\bitalic\b)/g);
  everywhere("T15", "pill above the headline", /class(?:Name)?=["'][^"']*\b(pill|badge|chip|rounded-full)\b[^>]*>[^<]*<\/\w+>\s*<h1\b/g);

  const eyebrows = [...text.matchAll(/class(?:Name)?=["'](?=[^"']*(\beyebrow\b|t-eyebrow|\buppercase\b[^"']*\btracking-|\btracking-[^"']*\buppercase\b))/g)];
  if (eyebrows.length >= 2) for (const m of eyebrows) add("T03", "eyebrows on every heading", lineOf(text, m.index));

  return findings.sort((a, b) => a.line - b.line || a.id.localeCompare(b.id));
}

function* walk(path) {
  if (statSync(path).isDirectory()) {
    for (const name of readdirSync(path)) {
      if (!SKIP_DIRS.has(name)) yield* walk(join(path, name));
    }
  } else if (EXTENSIONS.has(extname(path)) && !/\.(min|test|spec)\./.test(path)) {
    yield path;
  }
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const paths = process.argv.slice(2);
  if (!paths.length) {
    console.error("usage: node slop_check.mjs <file-or-folder> [...]");
    process.exit(2);
  }
  let files = 0;
  const found = [];
  for (const root of paths) {
    for (const file of walk(root)) {
      files++;
      found.push(...check(readFileSync(file, "utf8"), file));
    }
  }
  for (const f of found) console.log(`${f.file}:${f.line}  ${f.id} ${f.label}\n    ${f.snippet}`);
  console.log(`\n${found.length} finding(s) in ${files} file(s). Judge T07 (everything in a card) and T14 (three icon cards) by eye.`);
  process.exitCode = found.length ? 1 : 0;
}
