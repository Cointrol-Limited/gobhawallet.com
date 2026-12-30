// Agent network tests with the agentic-web runtime and a scripted model (no AI key, no RPC).
// Adapted from vendor/agentify-website/templates/tests/agentified.test.mjs for a read-only site.
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { fileURLToPath } from "node:url";
import LZString from "lz-string";
import { ActionRegistry } from "../public/agents/runtime/actions.js";
import { AgentNetwork, validateNetwork } from "../public/agents/runtime/kernel.js";
import { buildToolTable, runAgent } from "../public/agents/runtime/runner.js";
import { TraceBus } from "../public/agents/runtime/trace.js";
import { ScriptedModel } from "../vendor/agentify-website/templates/tests/scripted_model.mjs";

const BASE = "http://localhost:8080";
const NETWORK = "gobha_guide";
const CALL_BUDGET = 16000;
const pub = new URL("../public/", import.meta.url);

// The bundled actions fetch site files (/agents/site-index.json, /contracts/…) relative to their
// own URL, which is file:// under Node. Serve those from public/; refuse everything else so a test
// never touches the network.
const realFetch = globalThis.fetch;
globalThis.fetch = async (input, init) => {
  const url = new URL(input instanceof Request ? input.url : String(input));
  if (url.protocol === "file:") {
    const file = new URL("." + url.pathname, pub);
    try { return new Response(await readFile(file), { status: 200, headers: { "Content-Type": "application/json" } }); }
    catch { return new Response("not found", { status: 404 }); }
  }
  throw new Error(`Test blocked a network request to ${url.href}`);
};

const config = JSON.parse(await readFile(new URL(`${NETWORK}.network.json`, new URL("agents/", pub)), "utf8"));
const manifest = JSON.parse(await readFile(new URL("agents/agent-manifest.json", pub), "utf8"));
const bridgeManifest = JSON.parse(await readFile(new URL("agents/bridge/agent-manifest.json", pub), "utf8"));
const { registerActions } = await import("../public/agents/site-actions.js");
const { registerActions: registerBridge } = await import("../public/agents/bridge/bridge-actions.js");

const scope = { base: BASE, network: NETWORK };
async function registry() {
  const r = new ActionRegistry();
  await registerActions({ register: r.register.bind(r, scope) });
  return r;
}
function context(network, reg, model) {
  return {
    network, manifest, actions: reg, baseOrigin: BASE, displayOrigin: "localhost:8080",
    trace: new TraceBus(), isTop: true, frontMan: network.findFrontMan(), history: [], llm: model,
    confirmWebsiteActions: async () => true,
  };
}
const network = () => new AgentNetwork(config, NETWORK);
const enc = (o) => "cointrol://share/v1/" + LZString.compressToEncodedURIComponent(JSON.stringify(o));

test("network is valid, multi-agent, and has no demo mode", () => {
  const n = network();
  const v = validateNetwork(n);
  assert.ok(!v || v.ok !== false, JSON.stringify(v));
  assert.equal(n.findFrontMan(), "gobha_guide");
  assert.deepEqual(config.tools.map((t) => t.name).sort(), ["gobha_guide", "legal_guide", "safety_guide", "share_inspector", "standards_expert"]);
  assert.ok(!JSON.stringify(config).includes("demo_mode"));
});

test("the manifest's routers: site-funded default, BYOK elsewhere", () => {
  assert.equal(manifest.llm_router.publisher_funded, true);
  assert.notEqual(manifest.llm_router.base_url, manifest.llm_router.byok_router);
  assert.equal(manifest.peer_policy.mode, "closed");
});

test("every agentTool is a local-only read; nothing writes", async () => {
  const defs = [];
  await registerActions({ register: (d) => defs.push(d) });
  const names = defs.map((d) => d.name).sort();
  assert.deepEqual(names, [...manifest.actions.agentTools].sort());
  for (const d of defs) {
    assert.equal(d.effect, "read", `${d.name} must be a read`);
    assert.equal(d.availability, undefined, `${d.name} must be local-only`);
  }
  const r = await registry();
  assert.equal(r.catalog(scope).length, names.length);
});

test("bridge shares only reads, open to any site, and keeps page-only tools private", async () => {
  const defs = [];
  await registerBridge({ register: (d) => defs.push(d) });
  const names = defs.map((d) => d.name).sort();
  assert.deepEqual(names, ["address_check", "get_networks", "get_sponsored_caps", "inspect_account", "inspect_share", "read_contract", "verify_contracts"]);
  for (const d of defs) {
    assert.equal(d.effect, "read");
    assert.equal(d.availability, "bridge");
    assert.deepEqual(d.callerOrigins, ["*"]);
  }
  assert.ok(JSON.stringify(bridgeManifest).includes("bridge-actions.js"));
});

test("front agent reads facts through a website tool, within the per-call budget", async (t) => {
  const n = network();
  const model = new ScriptedModel([{ tool: "website_get_site_facts", arguments: {} }, { text: "Gobha is a self-custody wallet." }]);
  const ctx = context(n, await registry(), model);
  const result = await runAgent(ctx, ctx.frontMan, "What is Gobha?", null, []);
  assert.ok(model.toolNames(0).includes("website_get_site_facts"));
  const receipt = model.toolResults(1)[0];
  assert.equal(receipt.status, "succeeded");
  assert.match(receipt.result.description, /Falcon post-quantum/);
  assert.match(result.text, /self-custody/);
  const prompt = model.calls[0].messages[0].content.length;
  const tools = JSON.stringify(model.calls[0].tools).length;
  t.diagnostic(`Front agent call: ${prompt} chars of prompt + ${tools} of tools = ${prompt + tools} (budget ${CALL_BUDGET}).`);
  assert.ok(prompt + tools <= CALL_BUDGET, `Each model call sends ${prompt + tools} characters, more than ${CALL_BUDGET}.`);
});

test("front agent delegates to safety_guide, which gets a code-decided verdict", async () => {
  const n = network();
  const model = new ScriptedModel([
    { tool: "safety_guide", arguments: { request: "Can I send USDC to 0x1234 on Base?" } },
    { tool: "website_address_check", arguments: { address: "0x1234", chainId: 8453 } },
    { text: "STOP: that isn't a valid address." },
    { text: "STOP: that isn't a valid address. Ask the person to send it again." },
  ]);
  const ctx = context(n, await registry(), model);
  const result = await runAgent(ctx, ctx.frontMan, "Can I send USDC to 0x1234 on Base?", null, []);
  const receipt = model.toolResults(2)[0];
  assert.equal(receipt.status, "succeeded");
  assert.equal(receipt.result.results[0].verdict, "STOP");
  assert.equal(receipt.result.results[0].reason, "INVALID_ADDRESS");
  assert.match(result.text, /STOP/);
});

test("address_check on an unsupported network is STOP without any RPC", async () => {
  const r = await registry();
  const entry = r.catalog(scope).find((e) => e.name === "address_check");
  const plan = r.prepare({ kind: "action", action: entry.ref, arguments: { address: "0x1111111111111111111111111111111111111111", chainId: 10 } });
  const [out] = await r.execute(plan, Boolean, "test");
  assert.equal(out.status, "succeeded");
  assert.equal(out.result.results[0].reason, "UNSUPPORTED_NETWORK");
  assert.match(out.result.results[0].explanation, /Optimism/);
});

test("search_site answers from the built pages", async () => {
  const r = await registry();
  const entry = r.catalog(scope).find((e) => e.name === "search_site");
  const [out] = await r.execute(r.prepare({ kind: "action", action: entry.ref, arguments: { query: "lose my phone recovery" } }), Boolean, "test");
  assert.equal(out.status, "succeeded", JSON.stringify(out));
  assert.ok(out.result.results.length > 0);
  assert.ok(out.result.results.some((x) => x.url.includes("/features/recovery/")), JSON.stringify(out.result.results.map((x) => x.url)));
});

test("search_legal returns dated passages from cointrol.co", async () => {
  const r = await registry();
  const entry = r.catalog(scope).find((e) => e.name === "search_legal");
  const [out] = await r.execute(r.prepare({ kind: "action", action: entry.ref, arguments: { query: "non-custodial private keys" } }), Boolean, "test");
  assert.equal(out.status, "succeeded");
  assert.match(out.result.fetched, /^\d{4}-\d{2}-\d{2}$/);
  assert.ok(out.result.results.every((x) => x.url.startsWith("https://cointrol.co/")));
});

test("read_contract refuses a function that can change state", async () => {
  const r = await registry();
  const entry = r.catalog(scope).find((e) => e.name === "read_contract");
  const [out] = await r.execute(r.prepare({ kind: "action", action: entry.ref, arguments: { chainId: 1, contract: "CointrolPaymentGateway", function: "setTreasury", args: ["0x1111111111111111111111111111111111111111"] } }), Boolean, "test");
  assert.equal(out.status, "succeeded");
  assert.equal(out.result.ok, false);
  assert.match(out.result.reason, /view and pure/);
});

test("purchase codes never reach the model or a peer", async () => {
  const share = enc({ v: 1, t: "entitlement", data: { token: "SECRET-CODE-123", tokenHash: "0xfeedbeef", productId: 1, productType: "account", domainId: 5, email: "owner@example.com", status: "unredeemed", createdAt: 1 } });
  const r = await registry();
  const entry = r.catalog(scope).find((e) => e.name === "inspect_share");
  const [out] = await r.execute(r.prepare({ kind: "action", action: entry.ref, arguments: { text: share } }), Boolean, "test");
  const s = JSON.stringify(out);
  assert.ok(s.includes("BEARER_CODE"));
  for (const secret of ["SECRET-CODE-123", "0xfeedbeef", "owner@example.com"]) assert.ok(!s.includes(secret), secret);
  const defs = [];
  await registerBridge({ register: (d) => defs.push(d) });
  const peer = await defs.find((d) => d.name === "inspect_share").execute({ text: share });
  assert.equal(peer.refused, true);
  assert.ok(!JSON.stringify(peer).includes("SECRET-CODE-123"));
});

test("every agent's tool list offers only reads", async () => {
  const n = network();
  const ctx = context(n, await registry(), new ScriptedModel([]));
  for (const t of config.tools) {
    const table = await buildToolTable(ctx, n.getAgentSpec(t.name), [], null);
    for (const [name] of table.toolByName) {
      if (name.startsWith("website_")) assert.ok(manifest.actions.agentTools.includes(name.slice(8)), name);
    }
  }
});

process.on("exit", () => { globalThis.fetch = realFetch; });
void fileURLToPath;

test("the Gov's OpenRouter default is the network's own model", async () => {
  const { Gov } = await import("../public/agents/gov.js");
  const network = JSON.parse(await readFile(new URL("../public/agents/gobha_guide.network.json", import.meta.url), "utf8"));
  assert.equal(Gov.OPENROUTER_MODEL, network.llm_config.model_name);
});

test("paying with crypto: search finds the steps, warning first and whole", async () => {
  const r = await registry();
  const entry = r.catalog(scope).find((e) => e.name === "search_site");
  const [out] = await r.execute(r.prepare({ kind: "action", action: entry.ref, arguments: { query: "how can I purchase a wallet using USDC crypto" } }), Boolean, "test");
  const hit = out.result.results.find((x) => x.section === "Paying with crypto");
  assert.ok(hit, "the section is in the top results");
  assert.match(hit.text, /Don't send coins straight to the contract address/);
  assert.match(hit.text, /Check Status/);
});

test("Falcon questions find the background: lattices, NIST status, limits", async () => {
  const r = await registry();
  const entry = r.catalog(scope).find((e) => e.name === "search_site");
  const ask = async (query) => {
    const [out] = await r.execute(r.prepare({ kind: "action", action: entry.ref, arguments: { query } }), Boolean, "test");
    return out.result.results.map((x) => x.text).join("\n");
  };
  const difference = await ask("How Falcon works difference between falcon 512 and 1024");
  assert.match(difference, /lattice/i);
  assert.match(difference, /2,088 bytes/);
  const nist = await ask("How Falcon works is falcon a NIST standard");
  assert.match(nist, /Gobha[’']s signatures (aren[’']t|are not) FN-DSA/, "the whole NIST section reaches the agent");
});
