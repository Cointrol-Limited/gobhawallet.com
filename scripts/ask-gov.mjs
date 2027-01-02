#!/usr/bin/env node
// Asks the Gov the questions in tests/gov-questions.mjs with the real AI model, through
// ai.gobhawallet.com, and checks the answers. The tools and live blockchain reads are the site's own.
//
//   node scripts/ask-gov.mjs --out results.json [--only id,id] [--max-calls 95] [--at-once 4]
//   node scripts/ask-gov.mjs --out results.json --report      print the results, ask nothing
//
// It spends the gateway's free allowance for your connection (100 calls an hour, 200 a day; a question
// takes 2 to 5). Answers are saved as they arrive, and a rerun asks only what's missing, so stop and
// continue as the allowance permits. Passing the checks isn't enough: read the answers too.
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { readFile } from "node:fs/promises";
import { parseArgs } from "node:util";
import { Gateway } from "../public/agents/gateway.js";
import { Guard } from "../public/agents/guard.js";
import { ActionRegistry } from "../public/agents/runtime/actions.js";
import { AgentNetwork } from "../public/agents/runtime/kernel.js";
import { LlmClient } from "../public/agents/runtime/llm.js";
import { runAgent } from "../public/agents/runtime/runner.js";
import { TraceBus } from "../public/agents/runtime/trace.js";
import { verdictText } from "../src/lib/verdicts.ts";
import { FRIEND, LOST_TX, OFFLINE, ORDINARY, TESTER, questions } from "../tests/gov-questions.mjs";

const { values: options } = parseArgs({ options: {
  out: { type: "string" }, only: { type: "string" }, report: { type: "boolean" },
  "max-calls": { type: "string", default: "95" }, "at-once": { type: "string", default: "4" },
} });
if (!options.out) throw new Error("Say where to keep the answers: --out results.json");

const SITE = "https://www.gobhawallet.com", NETWORK = "gobha_guide";
const pub = new URL("../public/", import.meta.url);
const read = async (file) => JSON.parse(await readFile(new URL(file, pub), "utf8"));
const config = await read(`agents/${NETWORK}.network.json`), manifest = await read("agents/agent-manifest.json");
const networks = JSON.parse(await readFile(new URL("../src/data/networks.json", import.meta.url), "utf8"));
const pages = new Set((await read("agents/site-index.json")).map((s) => s.url));

// Site files come from public/, and the gateway sees the site's own origin.
const realFetch = globalThis.fetch;
globalThis.fetch = async (input, init) => {
  const url = new URL(input instanceof Request ? input.url : String(input));
  if (url.protocol === "file:") return new Response(await readFile(new URL(`.${url.pathname}`, pub)), { headers: { "Content-Type": "application/json" } });
  if (url.href.startsWith(manifest.llm_router.base_url)) return realFetch(input, { ...init, headers: { ...init?.headers, Origin: SITE } });
  return realFetch(input, init);
};
Gateway.install(manifest.llm_router.base_url);
const { registerActions } = await import("../public/agents/site-actions.js");

/** Check results for the made-up addresses. The wording is the site's own. */
class Fixtures {
  static name = (id) => networks.chains.find((c) => c.chainId === id)?.name ?? networks.unsupportedChains.find((c) => c.chainId === id)?.name ?? `chain ${id}`;
  static mainnets = networks.chains.filter((c) => !c.testnet).map((c) => c.chainId);

  static verdict(address, chainId) {
    const on = (verdict, reason, extra = {}) => ({ chainId, chainName: Fixtures.name(chainId), verdict, reason, ...extra });
    if (!networks.chains.some((c) => c.chainId === chainId)) return on("STOP", "UNSUPPORTED_NETWORK");
    if (address === FRIEND) return [1, 8453].includes(chainId) ? on("OK", "GOBHA_ACCOUNT", { falconLevel: 512 }) : on("STOP", "NOT_CREATED_ON_NETWORK", { createdOn: ["Ethereum", "Base"] });
    if (address === TESTER) return chainId === 84532 ? on("OK", "GOBHA_ACCOUNT", { falconLevel: 512 }) : on("STOP", "TESTNET_MIXUP", { createdOn: ["Base Sepolia"] });
    return address === ORDINARY ? on("CAUTION", "ORDINARY_ADDRESS") : on("UNKNOWN", "RPC_FAILURE");
  }

  static answer(tool, args) {
    const address = [FRIEND, ORDINARY, TESTER, OFFLINE].find((a) => a.toLowerCase() === String(args.address ?? "").trim().toLowerCase());
    const explain = (v) => ({ ...v, explanation: verdictText(v) });
    if (tool === "address_check" && address) {
      return { address, checkedAt: new Date().toISOString(), results: (args.chainId ? [args.chainId] : Fixtures.mainnets).map((id) => explain(Fixtures.verdict(address, id))) };
    }
    if (tool === "inspect_account" && address) {
      const v = Fixtures.verdict(address, args.chainId);
      if (v.reason === "RPC_FAILURE") throw new Error("The network didn't answer.");
      return v.verdict === "OK" ? { chainId: args.chainId, address, isGobhaAccount: true, falconLevel: 512, publicKeyBytes: 897, initialized: true, recoveryContracts: 1, recovery: [{ threshold: 2, participants: 3 }], asOfBlock: 24000000 } : { chainId: args.chainId, address, isGobhaAccount: false };
    }
    if (tool === "lookup_transaction" && args.hash?.toLowerCase() === LOST_TX) {
      if (args.chainId && args.chainId !== 137) return { found: false, note: "Not found on the networks searched. Ask which network it was sent on, and check the hash was copied whole." };
      return { chainId: 137, chainName: "Polygon", found: true, status: "confirmed", from: ORDINARY, to: FRIEND, native: null, transfers: [{ token: "0x3c499c542cEF5E3811e1192ce70d8cC03d5c3359", symbol: "USDC", from: ORDINARY, to: FRIEND, amount: "200" }], block: 80000000, recipientChecks: [{ address: FRIEND, ...explain(Fixtures.verdict(FRIEND, 137)) }] };
    }
    return undefined;
  }
}

class LimitReached extends Error {}

/** The model client, counting calls and stopping the whole run at a limit. */
class CountedModel {
  static made = 0;
  static stopped = null;
  constructor(tools) { this.guard = new Guard({ tools, pages }); this.client = new LlmClient({ baseUrl: manifest.llm_router.base_url, publisherFunded: true }); this.calls = 0; this.delegated = []; }

  chat(request) { return this.guard.chat(request, (r) => this.send(r)); }

  async send(request) {
    for (let attempt = 0; ; attempt++) {
      if (CountedModel.stopped) throw new LimitReached(CountedModel.stopped);
      if (CountedModel.made >= Number(options["max-calls"])) { CountedModel.stopped = `reached --max-calls ${options["max-calls"]}`; continue; }
      CountedModel.made++; this.calls++;
      try {
        const reply = await this.client.chat(request);
        this.delegated.push(...reply.toolCalls.map((c) => c.function.name));
        return reply;
      } catch (error) {
        if (/reached the limit|allowance/i.test(error.message)) CountedModel.stopped = error.message;
        else if (attempt < 2) await new Promise((r) => setTimeout(r, 4000));
        else throw error;
      }
    }
  }
}

async function ask(q) {
  const scope = { base: SITE, network: NETWORK }, tools = [], registry = new ActionRegistry(), direct = {};
  await registerActions({ register: (d) => {
    direct[d.name] = async (args) => {
      const result = Fixtures.answer(d.name, args) ?? await d.execute(args);
      tools.push({ tool: d.name, args, result });
      return result;
    };
    registry.register(scope, { ...d, execute: direct[d.name] });
  } });
  const network = new AgentNetwork(config, NETWORK), llm = new CountedModel(direct);
  const ctx = { network, manifest, actions: registry, baseOrigin: SITE, displayOrigin: "www.gobhawallet.com", trace: new TraceBus(), isTop: true, frontMan: network.findFrontMan(), history: q.before ?? [], llm, confirmWebsiteActions: async () => false };
  const started = Date.now();
  const result = await runAgent(ctx, ctx.frontMan, q.ask, null, []);
  const answer = result.text + (result.presentation ? `\n[card] ${JSON.stringify(result.presentation)}` : "");
  return { id: q.id, answer, tools, asked: llm.delegated, calls: llm.calls, seconds: Math.round((Date.now() - started) / 1000), at: new Date().toISOString() };
}

/** What's wrong with an answer, as far as code can tell. */
function problems(q, r) {
  const found = [], ran = r.tools.map((t) => t.tool), evidence = JSON.stringify([q.ask, q.before, r.tools]).toLowerCase();
  const verdicts = new Set(JSON.stringify(r.tools).match(/"verdict":"(\w+)"/g)?.map((v) => v.slice(11, -1)));
  r = { ...r, answer: r.answer.replace(/[\u2018\u2019]/g, "'") };
  if (!r.answer.trim()) found.push("empty answer");
  if (q.tool && !q.tool.some((t) => ran.includes(t))) found.push(`didn't run ${q.tool.join(" or ")}`);
  if (q.verdict && !q.verdict.some((v) => verdicts.has(v))) found.push(`no ${q.verdict.join(" or ")} verdict from the code`);
  for (const p of q.must ?? []) if (!p.test(r.answer)) found.push(`missing ${p}`);
  for (const p of q.never ?? []) if (p.test(r.answer)) found.push(`says ${r.answer.match(p)[0]}`);
  for (const a of r.answer.match(/0x[0-9a-fA-F]{40}\b/g) ?? []) if (!evidence.includes(a.toLowerCase())) found.push(`invented address ${a}`);
  for (const p of r.answer.match(/£\d[\d,.]*\d/g) ?? []) if (!evidence.includes(p)) found.push(`price not in any tool result: ${p}`);
  for (const link of r.answer.match(/https?:\/\/[^\s)"'<>\]\\]+/g) ?? []) {
    const url = link.replace(/[.,;:!?*]+$/, "");
    if (!evidence.includes(url.toLowerCase()) && !(URL.canParse(url) && new URL(url).origin === SITE && pages.has(new URL(url).pathname.replace(/\/?$/, "/")))) found.push(`unknown link ${url}`);
  }
  for (const [, path] of r.answer.matchAll(/\]\((\/[^)\s#?]*)/g)) if (!pages.has(path.replace(/\/?$/, "/"))) found.push(`unknown link ${path}`);
  return found;
}

const saved = existsSync(options.out) ? JSON.parse(readFileSync(options.out, "utf8")) : {};
const only = options.only?.split(","), chosen = questions.filter((q) => !only || only.includes(q.id));
if (!options.report) {
  const queue = chosen.filter((q) => only || !saved[q.id]);
  await Promise.all(Array.from({ length: Number(options["at-once"]) }, async () => {
    for (let q; !CountedModel.stopped && (q = queue.shift());) {
      try { saved[q.id] = await ask(q); } catch (error) {
        if (error instanceof LimitReached || CountedModel.stopped) return;
        saved[q.id] = { id: q.id, answer: "", tools: [], asked: [], calls: 0, error: error.message };
      }
      writeFileSync(options.out, JSON.stringify(saved, null, 1));
    }
  }));
  console.log(`${CountedModel.made} model calls.${CountedModel.stopped ? ` Stopped: ${CountedModel.stopped}` : ""}`);
}
let passed = 0, answered = 0;
for (const q of chosen) {
  const r = saved[q.id];
  if (!r) continue;
  answered++;
  const wrong = r.error ? [`error: ${r.error}`] : problems(q, r);
  if (!wrong.length) passed++;
  console.log(`${wrong.length ? "✖" : "✔"} ${q.id} (${r.calls} calls, ${r.seconds}s)${wrong.length ? `: ${wrong.join("; ")}` : ""}`);
}
console.log(`${passed} of ${answered} answers pass the checks; ${chosen.length - answered} of ${chosen.length} questions not asked yet.`);
