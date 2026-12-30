#!/usr/bin/env node
// Builds the public contract registry (plan §6A.1–6A.3):
//   public/contracts/index.json  and  public/contracts/abi/<Name>@<version>.json
//
// Usage: node scripts/export-contracts.mjs [--falcon ../Falcon1024] [--strict]
//
// Run it with ../Falcon1024 checked out and built (forge build) at the commit that was deployed.
// It never checks anything out or writes to the Falcon1024 repo. It copies ONLY the `abi` array
// from out/; never bytecode, metadata, broadcast files or anything from keystores/.
//
// Verification before publishing:
//  - CREATE2 contracts: the broadcast's init code must start with the local build's bytecode, and
//    keccak256(0xff ++ deployer ++ salt ++ keccak256(initCode)) must equal the published address.
//  - CREATE contracts (paymasters, gateway): the broadcast's init code must start with the local bytecode.
//  - Account implementations (made by the factories' constructors): factory.implementation() must
//    equal the published address, and the factory itself must be verified.
//  - Every address must have code on-chain; its runtime code hash is recorded so the site and agents
//    can re-check it live (verify_contracts).
// With --strict the script exits non-zero if any check fails (use this before a real publish).
import { readFile, writeFile, mkdir, readdir } from "node:fs/promises";
import { existsSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import path from "node:path";
import { createPublicClient, http, keccak256, concat, getAddress, parseAbi } from "viem";

const args = process.argv.slice(2);
const opt = (k, d) => { const i = args.indexOf(k); return i >= 0 ? args[i + 1] : d; };
const strict = args.includes("--strict");
const root = path.resolve(new URL("..", import.meta.url).pathname);
const falcon = path.resolve(root, opt("--falcon", "../Falcon1024"));
const outDir = path.join(root, "public/contracts");
const net = JSON.parse(await readFile(path.join(root, "src/data/networks.json"), "utf8"));

const git = (...a) => { try { return execFileSync("git", ["-C", falcon, ...a], { encoding: "utf8" }).trim(); } catch { return null; } };
const srcCommit = git("rev-parse", "HEAD");
const srcDescribe = git("describe", "--tags", "--always");
const srcDirty = !!git("status", "--porcelain", "--", "src", "lib");
const version = (srcDescribe ?? "unknown").replace(/^v/, "");
const aaVersion = "0.8.0";

const artifact = async (file, name) => JSON.parse(await readFile(path.join(falcon, "out", file, `${name}.json`), "utf8"));

// Registry name → artifact, role (ERC-8313 contracts.role values), and how it's deployed.
const CONTRACTS = [
  { name: "Falcon512Verifier", file: "Falcon512.sol", art: "Falcon", role: "other", addr: net.stack.Falcon512Verifier, deploy: "create2", bcIndex: 2 },
  { name: "Falcon1024Verifier", file: "Falcon1024.sol", art: "Falcon", role: "other", addr: net.stack.Falcon1024Verifier, deploy: "create2", bcIndex: 3 },
  { name: "ZKNOX_F1600Helper", file: "ZKNOX_F1600Helper.sol", art: "ZKNOX_F1600Helper", role: "other", addr: net.stack.ZKNOX_F1600Helper, deploy: "create2" },
  { name: "ZKNOX_ShakeBatchHelper", file: "ZKNOX_ShakeBatchHelper.sol", art: "ZKNOX_ShakeBatchHelper", role: "other", addr: net.stack.ZKNOX_ShakeBatchHelper, deploy: "create2" },
  { name: "Recoverable", file: "Recoverable.sol", art: "Recoverable", role: "other", addr: net.stack.RecoverableImplementation, deploy: "create2", implementation: true },
  { name: "QuantumAccountFactory512", file: "QuantumAccountFactory512.sol", art: "QuantumAccountFactory512", role: "factory", addr: net.stack.QuantumAccountFactory512, deploy: "create2" },
  { name: "QuantumAccountFactory1024", file: "QuantumAccountFactory1024.sol", art: "QuantumAccountFactory1024", role: "factory", addr: net.stack.QuantumAccountFactory1024, deploy: "create2" },
  { name: "QuantumAccount512", file: "QuantumAccount512.sol", art: "QuantumAccount512", role: "vault", addr: net.stack.QuantumAccount512Implementation, deploy: "factory", factory: "QuantumAccountFactory512", implementation: true },
  { name: "QuantumAccount1024", file: "QuantumAccount1024.sol", art: "QuantumAccount1024", role: "vault", addr: net.stack.QuantumAccount1024Implementation, deploy: "factory", factory: "QuantumAccountFactory1024", implementation: true },
  { name: "TransactionPaymaster", file: "TransactionPaymaster.sol", art: "TransactionPaymaster", role: "other", perChain: (c) => c.transactionPaymasters ?? [], deploy: "create", script: "DeployTransactionPaymaster.s.sol" },
  { name: "CointrolPaymentGateway", file: "CointrolPaymentGateway.sol", art: "CointrolPaymentGateway", role: "gateway", perChain: (c) => (c.paymentGateway ? [c.paymentGateway] : []), deploy: "create", script: "DeployCointrolPaymentGateway.s.sol" },
];
const CONTEXT = [
  { name: "EntryPoint", file: "EntryPoint.sol", art: "EntryPoint", role: "other", addr: net.entryPoint.address, context: true },
  { name: "BaseAccount", file: "BaseAccount.sol", art: "BaseAccount", role: "interface", context: true },
  { name: "BasePaymaster", file: "BasePaymaster.sol", art: "BasePaymaster", role: "interface", context: true },
];
const LIBRARIES = ["FalconConstants", "FalconHelperFunctions"];

let failures = 0;
const problems = [];
const fail = (m) => { failures++; problems.push(m); console.log("  FAIL " + m); };
const ok = (m) => console.log("  ok   " + m);
const strip = (h) => h.toLowerCase().replace(/^0x/, "");

// ---- broadcast logs (read only) ----
async function broadcastTxs(script, chainId) {
  const dir = path.join(falcon, "broadcast", script, String(chainId));
  if (!existsSync(dir)) return [];
  const files = (await readdir(dir)).filter((f) => f.startsWith("run-") && f.endsWith(".json"));
  const txs = [];
  for (const f of files) {
    const j = JSON.parse(await readFile(path.join(dir, f), "utf8"));
    for (const t of j.transactions ?? []) if (t.contractAddress) txs.push(t);
  }
  return txs;
}

// ---- ABIs ----
await mkdir(path.join(outDir, "abi"), { recursive: true });
const abiFiles = {};
async function writeAbi(entry, ver) {
  const a = await artifact(entry.file, entry.art);
  const json = JSON.stringify(a.abi, null, 2) + "\n";
  const rel = `/contracts/abi/${entry.name}@${ver}.json`;
  await writeFile(path.join(root, "public", rel), json);
  abiFiles[entry.name] = { abi: rel, abiSha256: createHash("sha256").update(json).digest("hex"), bytecode: a.bytecode?.object ?? "0x" };
}
console.log(`Falcon1024: ${srcDescribe} (${srcCommit?.slice(0, 10)})${srcDirty ? " — src/ or lib/ has uncommitted changes" : ""}`);
if (srcDirty) fail("Falcon1024 src/ or lib/ has uncommitted changes: the ABIs may not match a tagged commit");
for (const c of CONTRACTS) await writeAbi(c, version);
for (const c of CONTEXT) await writeAbi(c, aaVersion);

// ---- verification against broadcast logs (Base as the reference chain for the stack) ----
console.log("\nVerifying build against deployments");
const verified = {};
const stackTxs = await broadcastTxs("DeployDeterministicStack.s.sol", 8453);
for (const c of CONTRACTS.filter((x) => x.deploy === "create2")) {
  const tx = stackTxs.find((t) => t.contractAddress.toLowerCase() === c.addr.toLowerCase());
  if (!tx) { fail(`${c.name}: no CREATE2 entry for ${c.addr} in the Base broadcast log`); continue; }
  const input = strip(tx.transaction.input ?? tx.transaction.data);
  const salt = "0x" + input.slice(0, 64);
  const initCode = "0x" + input.slice(64);
  const local = strip(abiFiles[c.name].bytecode);
  const predicted = getAddress("0x" + keccak256(concat(["0xff", net.deployer.address, salt, keccak256(initCode)])).slice(-40));
  const codeOk = local.length > 0 && strip(initCode).startsWith(local);
  const addrOk = predicted.toLowerCase() === c.addr.toLowerCase();
  if (!codeOk) fail(`${c.name}: local build differs from the deployed init code (wrong commit?)`);
  if (!addrOk) fail(`${c.name}: CREATE2 address doesn't recompute (${predicted})`);
  verified[c.name] = codeOk && addrOk;
  if (verified[c.name]) ok(`${c.name}: init code and CREATE2 address match`);
}

const factoryAbi = parseAbi(["function implementation() view returns (address)", "function recoverableImplementation() view returns (address)"]);
const clients = {};
for (const ch of net.chains.filter((x) => !x.testnet)) clients[ch.chainId] = createPublicClient({ transport: http(ch.rpc[0], { timeout: 15000 }) });

for (const c of CONTRACTS.filter((x) => x.deploy === "factory")) {
  const f = CONTRACTS.find((x) => x.name === c.factory);
  const impl = await clients[8453].readContract({ address: f.addr, abi: factoryAbi, functionName: "implementation" });
  const okImpl = impl.toLowerCase() === c.addr.toLowerCase();
  if (!okImpl) fail(`${c.name}: ${c.factory}.implementation() is ${impl}, not ${c.addr}`);
  verified[c.name] = okImpl && verified[c.factory];
  if (verified[c.name]) ok(`${c.name}: created by verified ${c.factory}`);
}

const perChainVerified = {};
for (const c of CONTRACTS.filter((x) => x.deploy === "create")) {
  for (const ch of net.chains.filter((x) => !x.testnet)) {
    for (const addr of c.perChain(ch)) {
      const txs = await broadcastTxs(c.script, ch.chainId);
      const tx = txs.find((t) => t.contractAddress.toLowerCase() === addr.toLowerCase());
      const key = `${ch.chainId}:${addr.toLowerCase()}`;
      if (!tx) { fail(`${c.name} ${addr} on ${ch.name}: not in the broadcast logs`); perChainVerified[key] = false; continue; }
      const input = strip(tx.transaction.input ?? tx.transaction.data);
      const local = strip(abiFiles[c.name].bytecode);
      perChainVerified[key] = local.length > 0 && input.startsWith(local);
      if (!perChainVerified[key]) fail(`${c.name} ${addr} on ${ch.name}: local build differs from the deployed init code (wrong commit?)`);
      else ok(`${c.name} ${addr.slice(0, 10)}… on ${ch.name}: init code matches`);
    }
  }
}

// ---- on-chain code hashes, per chain ----
console.log("\nReading on-chain code");
const registry = { schema: "gobha-contracts/1", updated: new Date().toISOString().slice(0, 10), deployer: net.deployer, chains: {}, libraries: LIBRARIES.map((n) => ({ name: n, abi: null, note: "Internal library: empty ABI." })), notes: [
  "ABIs only; no bytecode or source. Gobha contracts: Cointrol Limited. Context ABIs (EntryPoint, BaseAccount, BasePaymaster): eth-infinitism account-abstraction v0.8.0, GPL-3.0.",
  "Per-user contracts (accounts, Recoverables) aren't listed; see perUser for how to find them.",
  "verified: true means the ABI was exported from a build whose init code matches the deployment (plan §6A.3).",
] };
for (const ch of net.chains.filter((x) => !x.testnet)) {
  const cl = clients[ch.chainId];
  const entries = [];
  const add = async (c, addr, ver, isVerified) => {
    let codeHash = null;
    try {
      const code = await cl.getCode({ address: getAddress(addr) });
      if (code && code !== "0x") codeHash = keccak256(code);
      else fail(`${c.name} ${addr} on ${ch.name}: no code`);
    } catch (e) { fail(`${c.name} on ${ch.name}: ${e.shortMessage ?? e.message}`); }
    entries.push({
      name: c.name, role: c.role, address: getAddress(addr),
      abi: abiFiles[c.name].abi, abiSha256: abiFiles[c.name].abiSha256,
      source: c.context ? { repo: "eth-infinitism/account-abstraction", tag: `v${aaVersion}` } : { repo: "Falcon1024", tag: srcDescribe, commit: srcCommit },
      ...(c.implementation ? { implementation: true } : {}),
      ...(ch.paymasterLevels?.[addr.toLowerCase()] ? { falconLevel: ch.paymasterLevels[addr.toLowerCase()] } : {}),
      codeHash, verified: isVerified, status: "active", pims: [],
    });
  };
  for (const c of CONTRACTS) {
    if (c.addr) await add(c, c.addr, version, !!verified[c.name]);
    else for (const a of c.perChain(ch)) await add(c, a, version, !!perChainVerified[`${ch.chainId}:${a.toLowerCase()}`]);
  }
  await add(CONTEXT[0], CONTEXT[0].addr, aaVersion, null);
  registry.chains[ch.chainId] = {
    name: ch.name, explorer: ch.explorer, contracts: entries,
    interfaces: CONTEXT.filter((c) => c.role === "interface").map((c) => ({ name: c.name, role: "interface", abi: abiFiles[c.name].abi, abiSha256: abiFiles[c.name].abiSha256 })),
    perUser: [
      { name: "QuantumAccount512", abi: abiFiles.QuantumAccount512.abi, find: "QuantumAccountFactory512.getAddress(salt), or the user's own address; FACTORY() returns the factory" },
      { name: "QuantumAccount1024", abi: abiFiles.QuantumAccount1024.abi, find: "QuantumAccountFactory1024.getAddress(salt), or the user's own address; FACTORY() returns the factory" },
      { name: "Recoverable", abi: abiFiles.Recoverable.abi, find: "QuantumAccount.getRecoverables()" },
    ],
  };
  console.log(`  ${ch.name}: ${entries.length} contracts`);
}
await writeFile(path.join(outDir, "index.json"), JSON.stringify(registry, null, 2) + "\n");

console.log(failures ? `\n${failures} problem(s):\n - ${problems.join("\n - ")}` : "\nAll checks passed.");
console.log(`Wrote ${path.relative(root, path.join(outDir, "index.json"))} and ${Object.keys(abiFiles).length} ABI files.`);
process.exit(strict && failures ? 1 : 0);
