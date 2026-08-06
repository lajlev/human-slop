#!/usr/bin/env node
/**
 * Human Slop - strip consistency check
 *
 * js/data.js is the single source of truth. Every strip page and every index
 * card must agree with it. Run before committing a new strip:
 *
 *   node scripts/validate-strips.mjs
 *
 * Exits non-zero and prints every mismatch if anything has drifted.
 */

import { readFileSync, existsSync } from 'node:fs';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const COMICS = require('../js/data.js');

const errors = [];
const fail = (msg) => errors.push(msg);

const read = (p) => readFileSync(p, 'utf8');
const first = (html, re) => (html.match(re) || [])[1]?.trim();

/* --- 1. Registry integrity -------------------------------------------- */

const numbers = COMICS.map((c) => c.number);
const ids = COMICS.map((c) => c.id);

if (new Set(numbers).size !== numbers.length) fail('data.js: duplicate strip numbers');
if (new Set(ids).size !== ids.length) fail('data.js: duplicate ids');

// Newest first, contiguous run down to 1
const expected = [...numbers].sort((a, b) => b - a);
if (JSON.stringify(numbers) !== JSON.stringify(expected)) {
  fail(`data.js: entries must be ordered newest-first, got [${numbers}]`);
}
if (Math.max(...numbers) !== COMICS.length || Math.min(...numbers) !== 1) {
  fail(`data.js: numbers must run 1..${COMICS.length} with no gaps, got [${numbers}]`);
}

const shape = JSON.stringify(Object.keys(COMICS[0]));
for (const c of COMICS) {
  if (JSON.stringify(Object.keys(c)) !== shape) fail(`#${c.number} ${c.title}: field set differs from the other entries`);
  if (c.pageUrl !== `strips/${c.id}.html`) fail(`#${c.number} ${c.title}: pageUrl should be strips/${c.id}.html`);
  if (!existsSync(c.image)) fail(`#${c.number} ${c.title}: missing image ${c.image}`);
  if (!existsSync(c.pageUrl)) fail(`#${c.number} ${c.title}: missing page ${c.pageUrl}`);
}

/* --- 2. Each strip page agrees with the registry ---------------------- */

for (const c of COMICS) {
  if (!existsSync(c.pageUrl)) continue;
  const html = read(c.pageUrl);
  const where = `${c.pageUrl}`;

  const badge = first(html, /strip-number-badge">\s*([^<]+)</);
  if (badge !== `STRIP #${c.number}`) fail(`${where}: badge is "${badge}", expected "STRIP #${c.number}"`);

  const title = first(html, /<title>([^<]+)<\/title>/);
  if (!title?.includes(`(Strip #${c.number})`)) fail(`${where}: <title> "${title}" should contain "(Strip #${c.number})"`);

  const h1 = first(html, /class="strip-title">\s*([^<]+)</);
  if (h1?.toUpperCase() !== c.title.toUpperCase()) fail(`${where}: h1 is "${h1}", expected "${c.title.toUpperCase()}"`);

  for (const [label, re] of [
    ['canonical', /rel="canonical" href="([^"]+)"/],
    ['og:url', /property="og:url" content="([^"]+)"/],
  ]) {
    const got = first(html, re);
    if (got && !got.endsWith(`/${c.pageUrl}`)) fail(`${where}: ${label} "${got}" does not end with /${c.pageUrl}`);
  }

  const ogImg = first(html, /property="og:image" content="([^"]+)"/);
  if (ogImg && !ogImg.endsWith(`/${c.image}`)) fail(`${where}: og:image "${ogImg}" does not match ${c.image}`);

  // Footer must link every issue exactly once
  for (const other of COMICS) {
    const needle = `<a href="./${other.id}.html">Issue #${other.number}</a>`;
    const n = html.split(needle).length - 1;
    if (n !== 1) fail(`${where}: footer should link "Issue #${other.number}" exactly once, found ${n}`);
  }

  // Prev/next chain follows the numbering
  const prev = COMICS.find((x) => x.number === c.number - 1);
  const next = COMICS.find((x) => x.number === c.number + 1);

  const prevHref = first(html, /href="\.\/([a-z0-9-]+\.html)" class="nav-btn nav-btn-prev"/);
  if (prev && prevHref !== `${prev.id}.html`) fail(`${where}: prev should be ${prev.id}.html, got ${prevHref ?? '[none]'}`);
  if (!prev && prevHref) fail(`${where}: oldest strip should have no prev link, got ${prevHref}`);

  const nextHref = first(html, /href="\.\/([a-z0-9-]+\.html)" class="nav-btn nav-btn-next"/);
  if (next && nextHref !== `${next.id}.html`) fail(`${where}: next should be ${next.id}.html, got ${nextHref ?? '[disabled]'}`);
  if (!next && nextHref) fail(`${where}: newest strip should have next disabled, got ${nextHref}`);
}

/* --- 3. Index cards agree with the registry --------------------------- */

const index = read('index.html');
const cards = [...index.matchAll(
  /<a href="\.\/strips\/([a-z0-9-]+)\.html" class="comic-card"[\s\S]*?comic-badge">STRIP #(\d+)<[\s\S]*?comic-card-meta">Issue #(\d+)[\s\S]*?comic-card-title">([^<]+)</g
)];

if (cards.length !== COMICS.length) {
  fail(`index.html: found ${cards.length} cards, expected ${COMICS.length}`);
}

cards.forEach(([, id, badge, meta, title], i) => {
  const c = COMICS[i];
  if (!c) return;
  if (id !== c.id) fail(`index.html card ${i + 1}: links ${id}, expected ${c.id} (cards must be newest-first)`);
  if (+badge !== c.number) fail(`index.html card for ${id}: badge STRIP #${badge}, expected #${c.number}`);
  if (+meta !== c.number) fail(`index.html card for ${id}: meta Issue #${meta}, expected #${c.number}`);
  if (title.trim().toUpperCase() !== c.title.toUpperCase()) fail(`index.html card for ${id}: title "${title.trim()}", expected "${c.title.toUpperCase()}"`);
});

for (const c of COMICS) {
  const needle = `<a href="./strips/${c.id}.html">Issue #${c.number}</a>`;
  const n = index.split(needle).length - 1;
  if (n !== 1) fail(`index.html: footer should link "Issue #${c.number}" exactly once, found ${n}`);
}

/* --- Report ----------------------------------------------------------- */

if (errors.length) {
  console.error(`\n✗ ${errors.length} inconsistenc${errors.length === 1 ? 'y' : 'ies'}:\n`);
  for (const e of errors) console.error(`  - ${e}`);
  console.error('');
  process.exit(1);
}

console.log(`✓ ${COMICS.length} strips consistent across data.js, index.html, and every strip page`);
