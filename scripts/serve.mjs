#!/usr/bin/env node
// Local server for dist/ that sends the same headers as public/.htaccess on OVH, so the site,
// the assistant and other agentic sites can be tested locally as they'll behave in production.
//   node scripts/serve.mjs [--port 8080] [--host 127.0.0.1]
// Binds to 127.0.0.1 only. No redirects (those are for the real domains).
import http from "node:http";
import { readFile, stat } from "node:fs/promises";
import path from "node:path";

const args = process.argv.slice(2);
const opt = (k, d) => { const i = args.indexOf(k); return i >= 0 ? args[i + 1] : d; };
const port = Number(opt("--port", 8080));
const host = opt("--host", "127.0.0.1");
const root = path.resolve(new URL("../dist", import.meta.url).pathname);

const TYPES = {
  ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".mjs": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8", ".json": "application/json; charset=utf-8", ".txt": "text/plain; charset=utf-8",
  ".xml": "application/xml; charset=utf-8", ".png": "image/png", ".svg": "image/svg+xml", ".ico": "image/x-icon",
  ".webmanifest": "application/manifest+json", ".wasm": "application/wasm", ".pf_meta": "application/octet-stream",
  ".hocon": "text/plain; charset=utf-8", ".woff2": "font/woff2",
};

// Read the CSP from .htaccess so the two never drift.
const htaccess = await readFile(path.join(root, ".htaccess"), "utf8").catch(() => "");
const csp = (htaccess.match(/Content-Security-Policy "([^"]+)"/) ?? [])[1];
const PUBLIC = /(agent-manifest\.json|agent-mcp\.json|\.network\.json|links\.json|index\.json|@[^/]+\.json|nsdeploy(-agent)?\.json)$/;

http.createServer(async (req, res) => {
  let urlPath = decodeURIComponent(new URL(req.url, "http://x").pathname);
  if (/\.php$/i.test(urlPath)) { res.writeHead(403); res.end("Forbidden"); return; }
  let file = path.join(root, urlPath);
  if (!file.startsWith(root)) { res.writeHead(400); res.end(); return; }
  try {
    const s = await stat(file);
    if (s.isDirectory()) {
      if (!urlPath.endsWith("/")) { res.writeHead(301, { Location: urlPath + "/" }); res.end(); return; }
      file = path.join(file, "index.html");
    }
    const body = await readFile(file);
    const headers = {
      "Content-Type": TYPES[path.extname(file).toLowerCase()] ?? "application/octet-stream",
      "X-Content-Type-Options": "nosniff",
      "Referrer-Policy": "strict-origin-when-cross-origin",
      "Cache-Control": "no-cache",
    };
    if (csp && file.endsWith(".html") && !urlPath.startsWith("/agents/bridge/")) headers["Content-Security-Policy"] = csp;
    if (PUBLIC.test(urlPath)) headers["Access-Control-Allow-Origin"] = "*";
    if (urlPath.endsWith("/runtime/sandbox-worker.js")) headers["Content-Security-Policy"] = "default-src 'none'; script-src blob:; connect-src 'none'; worker-src 'none'";
    res.writeHead(200, headers);
    res.end(req.method === "HEAD" ? undefined : body);
  } catch {
    const body = await readFile(path.join(root, "404.html")).catch(() => "Not found");
    res.writeHead(404, { "Content-Type": "text/html; charset=utf-8" });
    res.end(body);
  }
}).listen(port, host, () => console.log(`Serving ${root} at http://${host}:${port}/`));
