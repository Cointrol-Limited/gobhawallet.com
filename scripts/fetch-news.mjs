#!/usr/bin/env node
// Pulls Medium and Substack posts from their RSS feeds into src/data/news.json (plan §5.6, D28).
// Feeds only carry recent posts, so items already saved are kept. A feed that can't be read is
// reported and skipped: the saved posts still build. Entries with type press or media are left alone.
import { readFile, writeFile } from "node:fs/promises";

const file = new URL("../src/data/news.json", import.meta.url);
const news = JSON.parse(await readFile(file, "utf8"));

const named = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " " };
const decode = (s) => s.replace(/&(?:#x([0-9a-f]+)|#(\d+)|(\w+));/gi, (all, hex, dec, name) =>
  hex ? String.fromCodePoint(parseInt(hex, 16)) : dec ? String.fromCodePoint(Number(dec)) : named[name] ?? all);
const clean = (h) => decode(h.replace(/<[^>]+>/g, "")).replace(/\s+/g, " ").trim();
// CDATA holds the text as is; otherwise it is XML-escaped.
const field = (item, tag) => {
  const raw = (item.match(new RegExp(`<${tag}(?:\\s[^>]*)?>([\\s\\S]*?)</${tag}>`)) ?? [, ""])[1].trim();
  const cdata = raw.match(/^<!\[CDATA\[([\s\S]*)\]\]>$/);
  return cdata ? cdata[1] : decode(raw);
};
/** Whole sentences up to max characters, or words and an ellipsis if the first sentence is longer. */
function shorten(text, max = 220) {
  if (text.length <= max) return text;
  const cut = text.slice(0, max);
  const end = Math.max(...[...cut.matchAll(/[.!?](?=\s)/g)].map((m) => m.index), -1);
  return end >= 60 ? cut.slice(0, end + 1) : cut.slice(0, cut.lastIndexOf(" ")).replace(/[,;:]$/, "") + "…";
}

const items = new Map(news.items.map((i) => [i.url, i]));
for (const { source, url: feed } of news.feeds) {
  try {
    const r = await fetch(feed, { signal: AbortSignal.timeout(20_000), headers: { "User-Agent": "Mozilla/5.0 (compatible; RSS reader)" } });
    if (!r.ok) throw new Error(`answered ${r.status}`);
    const posts = [...(await r.text()).matchAll(/<item>([\s\S]*?)<\/item>/g)].map((m) => m[1]);
    if (!posts.length) throw new Error("no posts in the feed");
    let added = 0;
    for (const post of posts) {
      const link = new URL(field(post, "link"));
      if (link.protocol !== "https:") throw new Error(`unexpected link ${link}`);
      link.search = ""; link.hash = "";
      const url = link.href;
      const paragraphs = [...field(post, "content:encoded").matchAll(/<p[^>]*>([\s\S]*?)<\/p>/g)].map((m) => clean(m[1]));
      const summary = shorten(paragraphs.find((p) => p.length >= 60) ?? clean(field(post, "description")));
      if (!items.has(url)) added++;
      items.set(url, { type: "article", source, title: clean(field(post, "title")), date: new Date(field(post, "pubDate")).toISOString().slice(0, 10), url, summary });
    }
    console.log(`${source}: ${posts.length} posts in the feed, ${added} new`);
  } catch (e) {
    console.warn(`WARNING ${source}: ${e.message}. Using the saved posts.`);
  }
}
news.items = [...items.values()]
  .filter((i) => !news.exclude.includes(i.url))
  .sort((a, b) => b.date.localeCompare(a.date) || a.url.localeCompare(b.url));
await writeFile(file, JSON.stringify(news, null, 2) + "\n");
console.log(`news.json: ${news.items.length} items`);
