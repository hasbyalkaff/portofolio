#!/usr/bin/env node
/**
 * First-load budget check. Run after `next build`.
 *
 * Reads the prerendered HTML for `/` and measures only what a MODERN browser
 * actually downloads — scripts marked `noModule` are the legacy polyfill
 * bundle and are excluded, because no browser we target fetches both.
 *
 * Ref: docs/architecture.md §9.1
 */
import { readFileSync, existsSync } from "node:fs";
import { gzipSync } from "node:zlib";
import { join } from "node:path";

const HTML = ".next/server/app/index.html";
const BUDGET_KB = Number(process.env.JS_BUDGET_KB ?? 160);

if (!existsSync(HTML)) {
  console.error(`✗ ${HTML} not found — run \`npm run build\` first.`);
  process.exit(1);
}

const html = readFileSync(HTML, "utf8");
const gz = (rel) => {
  const p = join(".next", rel.replace("/_next/", ""));
  return existsSync(p) ? gzipSync(readFileSync(p)).length : 0;
};

let modern = 0;
let legacy = 0;
const rows = [];

for (const [tag, src] of html.matchAll(/<script[^>]*src="([^"]+)"[^>]*>/g)) {
  const size = gz(src);
  const isLegacy = /\bnoModule\b/i.test(tag);
  if (isLegacy) legacy += size;
  else modern += size;
  rows.push({ src, size, isLegacy });
}

let css = 0;
for (const [, href] of html.matchAll(
  /<link[^>]*rel="stylesheet"[^>]*href="([^"]+)"/g,
)) {
  css += gz(href);
}

const kb = (b) => (b / 1024).toFixed(1).padStart(6);

console.log("\nFirst-load assets for /\n");
for (const r of rows) {
  console.log(
    `  ${kb(r.size)} KB  ${r.isLegacy ? "[legacy, not counted] " : "                      "}${r.src}`,
  );
}
console.log(`\n  ${kb(css)} KB  CSS`);
console.log(`  ${kb(gzipSync(html).length)} KB  HTML`);
console.log(`\n  ${kb(modern)} KB  JS (modern browsers)  — budget ${BUDGET_KB} KB`);
if (legacy) console.log(`  ${kb(legacy)} KB  JS (legacy noModule fallback, excluded)`);

const overBudget = modern / 1024 > BUDGET_KB;
console.log(
  overBudget
    ? `\n✗ OVER BUDGET by ${((modern / 1024 - BUDGET_KB)).toFixed(1)} KB\n`
    : `\n✓ within budget (${(BUDGET_KB - modern / 1024).toFixed(1)} KB headroom)\n`,
);
process.exit(overBudget ? 1 : 0);
