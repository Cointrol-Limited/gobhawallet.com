#!/usr/bin/env node
// Adds a sha256 hash for every inline <script> in dist/ to the script-src of the CSP in
// dist/.htaccess, so the header can stay strict ('self' plus exact hashes, no 'unsafe-inline').
// JSON-LD blocks aren't executed and need no hash.
import { readFile, writeFile, readdir } from "node:fs/promises";
import { createHash } from "node:crypto";
import path from "node:path";

const dist = path.resolve(new URL("../dist", import.meta.url).pathname);
async function* html(dir) {
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) yield* html(p);
    else if (e.name.endsWith(".html")) yield p;
  }
}
const hashes = new Set();
for await (const f of html(dist)) {
  if (f.includes(`${path.sep}agents${path.sep}bridge${path.sep}`)) continue;
  const s = await readFile(f, "utf8");
  for (const m of s.matchAll(/<script(?![^>]*\bsrc=)([^>]*)>([\s\S]*?)<\/script>/g)) {
    if (/type="application\/ld\+json"/.test(m[1]) || !m[2].trim()) continue;
    hashes.add(`'sha256-${createHash("sha256").update(m[2]).digest("base64")}'`);
  }
}
const file = path.join(dist, ".htaccess");
let ht = await readFile(file, "utf8");
ht = ht.replace(/script-src 'self'[^;]*;/, `script-src 'self' 'wasm-unsafe-eval' ${[...hashes].sort().join(" ")};`);
await writeFile(file, ht);
console.log(`CSP: ${hashes.size} inline script hash(es) added to dist/.htaccess`);
