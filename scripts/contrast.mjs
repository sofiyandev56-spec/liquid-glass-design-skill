#!/usr/bin/env node
// WCAG contrast for text/background pairs. No dependencies.
// Colour maths adapted from dickwu/apple-design-skill (scripts/contrast.mjs), MIT, (c) 2026 Peilin Wu.
//
//   node scripts/contrast.mjs "<text>" "<background>" ["<text>" "<background>" ...]
//
// Colours: #rgb, #rrggbb, rgb(), rgba(). A translucent background is laid over white, translucent
// text over its background. Exit 1 if any pair is under 4.5:1.

function parse(input) {
  const s = input.trim().toLowerCase();
  let m = s.match(/^#([0-9a-f]{3}|[0-9a-f]{6})$/);
  if (m) {
    const hex = m[1].length === 3 ? [...m[1]].map((c) => c + c).join("") : m[1];
    return { rgb: [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16)), a: 1 };
  }
  m = s.match(/^rgba?\(\s*([\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)\s*(?:[,/]\s*([\d.]+))?\s*\)$/);
  if (m) return { rgb: [+m[1], +m[2], +m[3]], a: m[4] === undefined ? 1 : +m[4] };
  throw new Error(`Unrecognised colour: ${input}`);
}

const over = (top, base) => top.rgb.map((c, i) => top.a * c + (1 - top.a) * base[i]);
const linear = (c) => (c / 255 <= 0.03928 ? c / 255 / 12.92 : ((c / 255 + 0.055) / 1.055) ** 2.4);
const luminance = ([r, g, b]) => 0.2126 * linear(r) + 0.7152 * linear(g) + 0.0722 * linear(b);

const args = process.argv.slice(2);
if (!args.length || args.length % 2) {
  console.error('usage: node contrast.mjs "<text>" "<background>" [...]');
  process.exit(2);
}
let failed = 0;
for (let i = 0; i < args.length; i += 2) {
  const bg = over(parse(args[i + 1]), [255, 255, 255]);
  const fg = over(parse(args[i]), bg);
  const [hi, lo] = [luminance(fg), luminance(bg)].sort((a, b) => b - a);
  const ratio = (hi + 0.05) / (lo + 0.05);
  if (ratio < 4.5) failed++;
  console.log(`${ratio >= 4.5 ? "pass" : "FAIL"}  ${ratio.toFixed(2)}:1  ${args[i]} on ${args[i + 1]}`);
}
process.exitCode = failed ? 1 : 0;
