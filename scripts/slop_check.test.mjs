// Run: node --test scripts/slop_check.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import { check } from "./slop_check.mjs";

const ids = (text, file = "page.html") => [...new Set(check(text, file).map((f) => f.id))].sort();

const bad = {
  T01: '<button class="btn">Shop now →</button>',
  T02: "<p>Swiss · Automatic · Since 1987</p>",
  T03: '<p class="eyebrow">Craft</p>\n<h2>A</h2>\n<p class="eyebrow">Story</p>',
  T04: "body { background-color: #F5EFE3; }",
  T05: "<h1>Moments that <em>matter</em>.</h1>",
  T06: "<span>✨ Order now</span>",
  T08: "<p>A seamless way to elevate your day.</p>",
  T09: '<span class="n">01 —</span>',
  T10: '<span class="animate-ping rounded-full bg-green-500"></span>',
  T11: ".blob { filter: blur(90px); }",
  T12: "h1 { font-family: 'Instrument Serif', serif; }",
  T13: "blockquote { border-left: 4px solid #7c5cff; }",
  T15: '<span class="badge">New</span>\n<h1>Crafted for you</h1>',
  T16: "<p>Real craftsmanship. Real results.</p>",
  T17: "<p>99.9% accuracy, 50K+ wearers</p>",
  T18: "<h2>Pure sound. Every moment.</h2>",
  T19: "<motion.section whileInView={{ opacity: 1 }}>",
  T20: '<img class="dither" src="a.jpg" alt="">',
  M01: ".a { transition: all 300ms ease; }",
  M02: ".a { transform: scale(0); }",
  M03: ".a { transition: opacity 200ms ease-in; }",
};

for (const [id, sample] of Object.entries(bad)) {
  test(`flags ${id}`, () => assert.ok(ids(sample).includes(id), `${id} not found in ${ids(sample)}`));
}

test("leaves ordinary, honest markup alone", () => {
  const good = `
    <style>
      body { background: #ffffff; }
      .glass { backdrop-filter: blur(60px); -webkit-backdrop-filter: blur(60px); }
      .row { border-left: 1px solid var(--line); transition: transform 200ms ease-out, opacity 200ms ease-in-out; }
      .pop { transform: scale(0.95); }
    </style>
    <h1>Headphones tuned in Zurich so nothing colours your mix.</h1>
    <p>Each pair ships with its own measured frequency chart.</p>
    <button>Pre-order</button>
    <p>Sign in. Then pick a plan that suits the way you work.</p>
    <span class="chip">+12.3% ↗</span>`;
  assert.deepEqual(ids(good), []);
});

test("a slop-ok comment silences its line", () => {
  assert.deepEqual(ids("<p>99.9% uptime</p> <!-- slop-ok: from the SLA -->"), []);
});

test("code identifiers are not copy", () => {
  assert.deepEqual(ids("const unlockedSeat = seats.unlock();", "a.tsx"), []);
});

test("reports the line number", () => {
  assert.equal(check("<p>ok</p>\n<p>✨</p>", "a.html")[0].line, 2);
});
