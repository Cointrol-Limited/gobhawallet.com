#!/usr/bin/env node
// Builds public/agents/site-index.json (and dist/agents/site-index.json) from the built pages:
// each page's <main> split into sections by heading. search_site answers only from this text,
// so the assistant can only cite what the site actually publishes (plan §6.3).
import { readFile, writeFile, readdir, mkdir } from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";

const root = path.resolve(new URL("..", import.meta.url).pathname);
const dist = path.join(root, "dist");
if (!existsSync(dist)) { console.error("Run astro build first."); process.exit(1); }

async function* pages(dir) {
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) { if (!["_astro", "pagefind", "agents", "contracts"].includes(e.name)) yield* pages(p); }
    else if (e.name === "index.html") yield p;
  }
}
const decode = (s) => s.replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&#x27;/g, "'");
const text = (h) => decode(h.replace(/<(script|style|svg|nav)[\s\S]*?<\/\1>/g, " ").replace(/<mark class="todo"[^>]*>[\s\S]*?<\/mark>/g, " ").replace(/<[^>]+>/g, " ")).replace(/\s+/g, " ").trim();

const out = [];
for await (const file of pages(dist)) {
  const html = await readFile(file, "utf8");
  if (/<meta name="robots" content="noindex"/.test(html)) continue;
  const url = "/" + path.relative(dist, path.dirname(file)).split(path.sep).join("/") + "/";
  const title = decode((html.match(/<title>([\s\S]*?)<\/title>/) ?? [])[1] ?? url).trim();
  const main = (html.match(/<main[^>]*>([\s\S]*?)<\/main>/) ?? [])[1] ?? "";
  const parts = main.split(/(?=<h[12][\s>])/);
  for (const part of parts) {
    const heading = text((part.match(/<h[12][^>]*>([\s\S]*?)<\/h[12]>/) ?? [])[1] ?? "");
    const body = text(part);
    if (body.length < 20) continue;
    out.push({ url: url.replace(/^\/\.\/$/, "/").replace(/^\/\/$/, "/"), title, heading, text: body.slice(0, 4000) });
  }
}
out.sort((a, b) => a.url.localeCompare(b.url));
const json = JSON.stringify(out);
for (const dir of [path.join(root, "public/agents"), path.join(dist, "agents")]) {
  await mkdir(dir, { recursive: true });
  await writeFile(path.join(dir, "site-index.json"), json);
}
console.log(`site-index.json: ${out.length} sections from ${new Set(out.map((o) => o.url)).size} pages`);
