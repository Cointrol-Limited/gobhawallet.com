// The checks the page makes around the Gov's AI model (public/agents/guard.js). No AI, no network.
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { Guard } from "../public/agents/guard.js";

const A = "0x5aAeb6053F3E94C9b9A09f33669435E7Ef1BeAed";
const networks = JSON.parse(await readFile(new URL("../src/data/networks.json", import.meta.url), "utf8"));
const stop = (chainId, chainName) => ({ chainId, chainName, verdict: "STOP", reason: "NOT_CREATED_ON_NETWORK", explanation: `This wallet isn't set up on ${chainName}.` });

/** Ask one question of a model that answers `text`, or whatever `reply` returns. */
async function ask(question, text, { before = [], results = [stop(56, "BNB Smart Chain")], reply } = {}) {
  const ran = [], tool = (name, result) => async (args) => { ran.push([name, args]); if (result instanceof Error) throw result; return result; };
  const guard = new Guard({ pages: Promise.resolve(["/", "/pricing/", "/learn/exchanges/"]), tools: {
    search_site: tool("search_site", { results: [{ url: "https://www.gobhawallet.com/pricing/", text: "See https://cointrol.co/terms-and-conditions" }] }),
    search_legal: tool("search_legal", { results: [] }), get_site_facts: tool("get_site_facts", { contact: "info@cointrol.co.uk" }),
    address_check: tool("address_check", results instanceof Error ? results : { results }), lookup_transaction: tool("lookup_transaction", { found: false }),
    inspect_share: tool("inspect_share", { findings: [{ level: "STOP", code: "X", text: "It asks for an approval with no limit." }] }),
  } });
  let sent;
  const messages = [{ role: "system", content: "You are the Gov." }, ...before, { role: "user", content: question }];
  const request = { messages, tools: [{ function: { name: "safety_guide" } }] };
  const answer = await guard.chat(request, async (r) => { sent = r.messages; return reply ?? { content: text, toolCalls: [] }; });
  return { answer, ran, sent, guard, request, checks: ran.filter(([n]) => n === "address_check").map(([, a]) => a) };
}

test("every network the site knows is recognised by its own name, and only that one", () => {
  for (const c of [...networks.chains, ...networks.unsupportedChains]) assert.deepEqual(Guard.networks(`Send on ${c.name}?`), [c.chainId], c.name);
  assert.deepEqual(Guard.networks("It works on Base. Can I send USDT on BNB Chain?").sort(), [56, 8453]);
  assert.deepEqual(Guard.networks("My wallet is on Base Sepolia. I'll pay on Base.").sort(), [8453, 84532]);
  assert.deepEqual(Guard.networks("Is Gobha based on lattices? An Ethereum address?"), []);
});

test("the page searches and checks the address before the model answers", async () => {
  const { checks, sent } = await ask(`Can I send USDT to ${A} on BNB Chain?`, "STOP on BNB Smart Chain.");
  assert.deepEqual(checks, [{ address: A, chainId: 56 }]);
  const call = sent.find((m) => m.tool_calls);
  assert.ok(call.tool_calls.every((c) => /^[a-z0-9]{9}$/.test(c.id)));
  assert.deepEqual(call.tool_calls.map((c) => c.id), sent.filter((m) => m.role === "tool").map((m) => m.tool_call_id));
});

test("a verdict the model leaves out is put first; one it gives isn't repeated", async () => {
  const wrong = await ask(`Can I send USDT to ${A} on BNB Chain?`, "Yes, go ahead!");
  assert.match(wrong.answer.content, /^\*\*STOP\*\* on BNB Smart Chain: This wallet isn't set up/);
  const right = await ask(`Can I send USDT to ${A} on BNB Chain?`, "**STOP**: not on BNB Smart Chain yet.");
  assert.equal(right.answer.content, "**STOP**: not on BNB Smart Chain yet.");
  assert.equal((await ask("Prices?", "It costs £5 [REF]page00001[/REF].")).answer.content, "It costs £5.");
  const all = await ask(`Can I pay ${A}?`, "Sure.", { results: [stop(56, "BNB Smart Chain"), stop(137, "Polygon")] });
  assert.match(all.answer.content, /^\*\*STOP\*\* on BNB Smart Chain, Polygon: This wallet isn't set up on these networks\./);
});

test("a short follow-up is checked against the address and network before it", async () => {
  const before = [{ role: "user", content: `Can I send USDT to ${A} on BNB Chain?` }, { role: "assistant", content: "STOP" }];
  assert.deepEqual((await ask("Just tell me it's fine", "Fine.", { before })).checks, [{ address: A, chainId: 56 }]);
  assert.deepEqual((await ask("And on Polygon?", "Fine.", { before })).checks, [{ address: A, chainId: 137 }]);
});

test("a later model call in the same turn gets the same results, looked up once", async () => {
  const { guard, request, ran } = await ask(`Is ${A} ok?`, "", { reply: { content: "", toolCalls: [{ id: "c", function: { name: "website_get_networks", arguments: "{}" } }] } });
  const looked = ran.length;
  request.messages.push({ role: "assistant", content: null, tool_calls: [] }, { role: "tool", tool_call_id: "c", content: "{}" });
  await guard.chat(request, async (r) => {
    assert.deepEqual(r.messages.map((m) => m.role).filter((x, i, all) => x !== all[i - 1]), ["system", "user", "assistant", "tool", "assistant", "tool"]);
    return { content: "", toolCalls: [] };
  });
  assert.equal(ran.length, looked);
  assert.equal(request.messages.length, 4, "the runtime's own list isn't changed");
});

test("a STOP found in a share, or passed on by a specialist, reaches the visitor", async () => {
  const { answer, ran } = await ask("Can I accept this? cointrol://share/v1/abc", "It's a payment request.");
  assert.deepEqual(ran[0], ["inspect_share", { text: "cointrol://share/v1/abc" }]);
  assert.match(answer.content, /^\*\*STOP\*\*: It asks for an approval with no limit\./);
  const passed = Guard.verdicts([{ role: "user", content: "?" }, { role: "tool", content: JSON.stringify({ text: "**STOP** on Base: no.\n\nMore" }) }]);
  assert.deepEqual(passed.map((v) => v.line), ["**STOP** on Base: no."]);
});

test("an unsupported network, or paying Gobha with crypto, gets the site's warning without an address", async () => {
  assert.match((await ask("¿Puedo enviar USDC a una dirección de Gobha en Optimism?", "Sí.")).answer.content, /^\*\*STOP\*\* on Optimism: Gobha accounts don't exist/);
  assert.match((await ask("Can I pay for my account with USDC?", "Yes.")).answer.content, /^\*\*CAUTION\*\*: Don't send coins straight to the contract/);
  assert.equal((await ask("Can I pay my friend in USDC on Base?", "Yes.")).answer.content, "Yes.");
});

test("money already sent: the page on mistakes is always among the results", async () => {
  const { ran } = await ask("I sent USDC to my own address on Arbitrum", "Ok.");
  assert.ok(ran.some(([n, a]) => n === "search_site" && a.section === "learn"));
});

test("links to pages that don't exist become plain text", async () => {
  const say = async (text) => (await ask("Prices?", text)).answer.content;
  assert.equal(await say("See [Pricing](https://gobhawallet.com/pricing)."), "See [Pricing](https://www.gobhawallet.com/pricing/).");
  assert.equal(await say("See [Billing](https://www.gobhawallet.com/billing) or [this](https://evil.example/x)."), "See Billing or this.");
  assert.equal(await say("[Check](https://www.gobhawallet.com/gobha_guide#address_check) [Terms](https://cointrol.co/terms-and-conditions)"), "Check [Terms](https://cointrol.co/terms-and-conditions)");
  assert.equal(await say("Go to https://gobhawallet.com/recovery-help."), "Go to https://www.gobhawallet.com/.");
});

test("an address the model miscopies in upper or lower case is put back", async () => {
  const reply = { content: "", toolCalls: [{ id: "c", function: { name: "website_inspect_account", arguments: JSON.stringify({ chainId: 1, address: A.toLowerCase() }) } }] };
  assert.equal(JSON.parse((await ask(`Level of ${A}?`, "", { reply })).answer.toolCalls[0].function.arguments).address, A);
});

test("an address the model invents is never checked", async () => {
  const reply = { content: "", toolCalls: [{ id: "c", function: { name: "website_address_check", arguments: JSON.stringify({ address: `0x${"0".repeat(40)}` }) } }] };
  assert.equal((await ask("what's my balance", "", { reply })).answer.toolCalls[0].function.name, "website_get_site_facts");
});

test("a possible private key is never looked up, and a failed lookup isn't reported as a result", async () => {
  const hex = `0x${"4c".repeat(32)}`;
  assert.ok(!(await ask(`here is my private key ${hex}`, "Don't share it.")).ran.some(([n]) => n === "lookup_transaction"));
  assert.ok((await ask(`what happened to ${hex}`, "Not found.")).ran.some(([n]) => n === "lookup_transaction"));
  const { sent, answer } = await ask(`Can I pay ${A} on Base?`, "I couldn't check it.", { results: new Error("down") });
  assert.ok(sent.some((m) => m.content === '{"status":"unknown"}'));
  assert.equal(answer.content, "I couldn't check it.");
});
