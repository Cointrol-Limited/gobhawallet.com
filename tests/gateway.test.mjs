// The page's side of the inference gateway (public/agents/gateway.js), against a scripted one.
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import test from "node:test";
import { Gateway } from "../public/agents/gateway.js";

const BASE = "https://ai.gobhawallet.com/v1";
const proofOf = (call) => call.init.headers["X-Gobha-Work"];

function site({ status, refuse = 0 } = {}) {
  const calls = [];
  const scope = {
    fetch: async (url, init) => {
      calls.push({ url, init });
      if (url === `${BASE}/challenge`) return Response.json({ challenge: `c${calls.length}`, bits: 8, lifetime: 60_000 });
      if (url === `${BASE}/status`) return status ? Response.json(status) : Promise.reject(new TypeError("Failed to fetch"));
      if (refuse-- > 0) return new Response("no", { status: 403, headers: { "X-Gobha-Reason": "work_required" } });
      return new Response("ok");
    },
  };
  const gateway = Gateway.install(BASE, scope);
  return { calls, gateway, ask: () => scope.fetch(`${BASE}/chat/completions`, { method: "POST", headers: { "Content-Type": "application/json" } }), scope };
}

test("messages to the gateway carry a valid proof of work, solved once and shared", async () => {
  const { calls, ask } = site();
  await Promise.all([ask(), ask()]);
  await ask();
  assert.equal(calls.filter((c) => c.url.endsWith("/challenge")).length, 1);
  const chats = calls.filter((c) => c.url.endsWith("/completions"));
  assert.equal(chats.length, 3);
  for (const c of chats) assert.equal(createHash("sha256").update(proofOf(c)).digest()[0], 0);
});

test("a refused proof is solved again once, not forever", async () => {
  const once = site({ refuse: 1 });
  assert.equal((await once.ask()).status, 200);
  const always = site({ refuse: 99 });
  assert.equal((await always.ask()).status, 403);
  assert.equal(always.calls.filter((c) => c.url.endsWith("/completions")).length, 2);
});

test("the contact form is sent to the gateway with a proof of work", async (t) => {
  const { calls, scope } = site();
  const real = globalThis.fetch;
  globalThis.fetch = (url, init) => (url === "https://ai.gobhawallet.com/contact"
    ? (calls.push({ url, init }), Promise.resolve(new Response(null, { status: 204 }))) : scope.fetch(url, init));
  t.after(() => { globalThis.fetch = real; });
  const res = await Gateway.contact("https://ai.gobhawallet.com/contact", { form: "help", message: "Hi" });
  assert.equal(res.status, 204);
  assert.deepEqual(calls.map((c) => c.url), [`${BASE}/challenge`, "https://ai.gobhawallet.com/contact"]);
  assert.deepEqual(JSON.parse(calls[1].init.body), { form: "help", message: "Hi" });
  assert.ok(proofOf(calls[1]));
});

test("other AI providers' requests are untouched", async () => {
  const { calls, scope } = site();
  const init = { headers: { Authorization: "Bearer visitor" } };
  await scope.fetch("https://openrouter.ai/api/v1/chat/completions", init);
  assert.equal(calls.length, 1);
  assert.equal(calls[0].init, init);
});

test("the visitor is told only when the free service is low, paused or down", async () => {
  const say = (status) => site({ status }).gateway.notice();
  assert.equal(await say({ available: true, reason: null, resumes: null }), null);
  assert.match(await say({ available: true, reason: "budget_low", resumes: null }), /running low/);
  assert.match(await say({ available: false, reason: "monthly_budget_reached", resumes: "2027-02-01" }), /00:00 UTC on 1 February\./);
  assert.match(await say(undefined), /can't be reached/);
});
