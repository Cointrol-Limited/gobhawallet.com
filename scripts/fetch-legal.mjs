#!/usr/bin/env node
// Snapshot of the four legal pages on cointrol.co for the legal_guide agent (plan §6.8).
// Writes public/agents/legal-snapshot.json. Fails if a page can't be fetched; reports changes.
import { readFile, writeFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import { createHash } from "node:crypto";

const product = JSON.parse(await readFile(new URL("../src/data/product.json", import.meta.url), "utf8"));
const outFile = new URL("../public/agents/legal-snapshot.json", import.meta.url);
const pages = [
  ["Terms and Conditions", product.legal.terms],
  ["Privacy Policy", product.legal.privacy],
  ["Risk Disclosure", product.legal.risk],
  ["Non-Custodial Disclosure", product.legal.nonCustodial],
];
const prev = existsSync(outFile) ? JSON.parse(await readFile(outFile, "utf8")) : null;
const decode = (s) => s.replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;|&#x27;|&rsquo;|&lsquo;/g, "'").replace(/&ldquo;|&rdquo;/g, '"').replace(/&mdash;/g, "—").replace(/&ndash;/g, "–");
const clean = (h) => decode(h.replace(/<(script|style|svg|noscript)[\s\S]*?<\/\1>/g, " ").replace(/<br\s*\/?>/g, "\n").replace(/<\/(p|li|div)>/g, "\n").replace(/<[^>]+>/g, " ")).replace(/[ \t]+/g, " ").replace(/\n\s*\n+/g, "\n").trim();

const result = { fetched: new Date().toISOString().slice(0, 10), source: "cointrol.co", pages: [] };
let changed = [];
for (const [title, url] of pages) {
  const r = await fetch(url, { headers: { "User-Agent": "gobhawallet.com legal snapshot" } });
  if (!r.ok) { console.error(`FAIL ${title}: ${url} answered ${r.status}`); process.exit(1); }
  const html = await r.text();
  const body = (html.match(/<body[^>]*>([\s\S]*)<\/body>/) ?? [, html])[1];
  // Split on headings; keep only sections with real text.
  const chunks = body.split(/(?=<h[1-4][\s>])/);
  const sections = [];
  for (const c of chunks) {
    const heading = clean((c.match(/<h[1-4][^>]*>([\s\S]*?)<\/h[1-4]>/) ?? [, ""])[1]);
    // The last section would otherwise carry the site's footer menu and copyright line.
    const text = clean(c.replace(/<h[1-4][^>]*>[\s\S]*?<\/h[1-4]>/, ""))
      .split(/\n\s*Stablecoins Explained\s*\n\s*Gobha Wallet\b/)[0].trim();
    // Skip the site's navigation (no heading) and GoDaddy's cookie banner ("This website uses
    // cookies."), but not policy sections such as "Cookies and Local Storage".
    if (!heading || /^this website uses cookies/i.test(heading)) continue;
    if (text.length > 40) sections.push({ heading, text: text.slice(0, 6000) });
  }
  const updated = (clean(body).match(/last updated[:\s]*(\d{4}-\d{2}-\d{2}|\d{1,2} \w+ \d{4}|\w+ \d{1,2},? \d{4})/i) ?? [])[1] ?? null;
  const hash = createHash("sha256").update(sections.map((s) => s.heading + s.text).join("\n")).digest("hex");
  const old = prev?.pages.find((p) => p.url === url);
  if (old && old.hash !== hash) changed.push(title);
  result.pages.push({ title, url, lastUpdated: updated, hash, sections });
  console.log(`${title}: ${sections.length} sections${updated ? `, last updated ${updated}` : ""}`);
}
await writeFile(outFile, JSON.stringify(result, null, 1) + "\n");
console.log(changed.length ? `Changed since the last snapshot: ${changed.join(", ")}` : "No changes since the last snapshot.");
