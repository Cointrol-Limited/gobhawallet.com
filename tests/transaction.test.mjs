// lookupTransaction status when public nodes have pruned the receipt. RPCs are stubbed.
import assert from "node:assert/strict";
import test from "node:test";
import { chainById, findTransaction, lookupTransaction, mainnets } from "../src/lib/chain.ts";

const HASH = "0x" + "ab".repeat(32);
const A = "0x" + "11".repeat(20);
const B = "0x" + "22".repeat(20);
const [first, second] = chainById(1).rpc.map((u) => new URL(u).host);

const tx = (blockNumber) => ({
  hash: HASH, from: A, to: B, value: "0xde0b6b3a7640000", nonce: "0x5", gas: "0x5208", gasPrice: "0x1",
  input: "0x", type: "0x0", chainId: "0x1", v: "0x1", r: "0x1", s: "0x1",
  blockNumber, blockHash: blockNumber && HASH, transactionIndex: blockNumber && "0x0",
});
const receipt = (status) => ({
  transactionHash: HASH, from: A, to: B, status, blockNumber: "0x64", blockHash: HASH, transactionIndex: "0x0",
  logs: [], gasUsed: "0x5208", cumulativeGasUsed: "0x5208", effectiveGasPrice: "0x1", contractAddress: null, type: "0x0",
});

function stub(t, { blockNumber, receipts = {} }) {
  t.mock.method(globalThis, "fetch", async (input, init) => {
    const host = new URL(input instanceof Request ? input.url : String(input)).host;
    const { id, method } = JSON.parse(init?.body ?? await input.text());
    const result = method === "eth_getTransactionByHash" ? tx(blockNumber) : receipts[host] ?? null;
    return Response.json({ jsonrpc: "2.0", id, result });
  });
}

test("a receipt pruned by the first node is read from the next one", async (t) => {
  stub(t, { blockNumber: "0x64", receipts: { [second]: receipt("0x1") } });
  const r = await lookupTransaction(1, HASH);
  assert.equal(r.status, "confirmed");
  assert.equal(r.block, 100);
});

test("a failed transaction stays failed when read from the next node", async (t) => {
  stub(t, { blockNumber: "0x64", receipts: { [second]: receipt("0x0") } });
  assert.equal((await lookupTransaction(1, HASH)).status, "failed");
});

test("mined with no receipt anywhere is not pending, and not claimed as confirmed", async (t) => {
  stub(t, { blockNumber: "0x64" });
  const r = await lookupTransaction(1, HASH);
  assert.equal(r.status, "mined");
  assert.equal(r.block, 100);
  assert.match(r.note, /not pending/);
});

test("a transaction in no block is pending", async (t) => {
  stub(t, { blockNumber: null });
  const r = await lookupTransaction(1, HASH);
  assert.equal(r.status, "pending");
  assert.equal(r.block, null);
});

test("a receipt from the first node is used directly", async (t) => {
  stub(t, { blockNumber: "0x64", receipts: { [first]: receipt("0x1") } });
  assert.equal((await lookupTransaction(1, HASH)).status, "confirmed");
});

// Nodes on the named chains refuse, as public nodes do for old transactions; the rest answer null.
function stubRefusing(t, names) {
  const hosts = new Set(mainnets.filter((c) => names.includes(c.name)).flatMap((c) => c.rpc.map((u) => new URL(u).href)));
  t.mock.method(globalThis, "fetch", async (input, init) => {
    const url = new URL(input instanceof Request ? input.url : String(input)).href;
    const { id } = JSON.parse(init?.body ?? await input.text());
    return Response.json(hosts.has(url)
      ? { jsonrpc: "2.0", id, error: { code: -32602, message: "Archive requests require a personal token." } }
      : { jsonrpc: "2.0", id, result: null });
  });
}

test("a network whose nodes all refuse is reported as unchecked, not as not found", async (t) => {
  stubRefusing(t, ["Base"]);
  assert.equal((await lookupTransaction(8453, HASH)).reason, "RPC_FAILURE");
  assert.equal((await lookupTransaction(1, HASH)).reason, "NOT_FOUND");
  assert.deepEqual(await findTransaction(HASH), { found: false, unchecked: ["Base"] });
});

test("not found when every network answered", async (t) => {
  stubRefusing(t, []);
  assert.deepEqual(await findTransaction(HASH), { found: false, unchecked: [] });
});
