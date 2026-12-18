#!/usr/bin/env node
// Rebuilds GUIDE.md, the single-file version of our own guidance, from the files it repeats.
//   node scripts/build_guide.mjs
//   node scripts/md_to_pdf.mjs GUIDE.md GUIDE.pdf     (needs `npm i marked`)
import { readFileSync, writeFileSync } from "node:fs";

const root = new URL("../", import.meta.url);
const read = (path) => readFileSync(new URL(path, root), "utf8");

// Drop front matter and the file's own H1, and push every heading down one level.
function section(title, path) {
  let fenced = false;
  const body = read(path)
    .replace(/^---\n[\s\S]*?\n---\n/, "")
    .replace(/^\s*# .*\n/, "")
    .split("\n")
    .map((line) => {
      if (line.startsWith("```")) fenced = !fenced;
      return !fenced && /^#{2,5} /.test(line) ? `#${line}` : line;
    })
    .join("\n")
    .trim();
  return `## ${title}\n\n${body}`;
}

const guide = [
  "# Liquid Glass Design Guide",
  "Everything needed to build websites, PDF notes and slides in Apple's iOS 26 / macOS 26 Liquid Glass style: the rules, the build lessons, how to avoid the AI-generated look, the distilled Human Interface Guidelines and WWDC25 guidance, and the exact tokens. Give this file to an AI agent before starting a project. The motion and review libraries are separate files in the repository.",
  section("How to use this guide", "SKILL.md"),
  section("Looking designed, not generated", "references/craft.md"),
  section("Web: ray-traced glass for websites", "references/webgl-glass.md"),
  section("Web: building with the kit", "references/web.md"),
  section("Apple design principles, distilled", "references/principles.md"),
  section("Design tokens", "references/tokens.md"),
].join("\n\n");

writeFileSync(new URL("GUIDE.md", root), `${guide}\n`);
console.log(`GUIDE.md: ${guide.split("\n").length} lines`);
