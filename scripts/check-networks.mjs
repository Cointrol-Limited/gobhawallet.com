#!/usr/bin/env node
// Checks src/data/networks.json against the chains themselves:
//  - every RPC answers with the right chain ID;
//  - every published contract has code;
//  - every listed token returns the symbol and decimals we publish.
// Read-only (eth_chainId, eth_getCode, eth_call). Exits non-zero on any mismatch.
import { readFile } from "node:fs/promises";
import { createPublicClient, http, parseAbi, getAddress } from "viem";

const net = JSON.parse(await readFile(new URL("../src/data/networks.json", import.meta.url), "utf8"));
const erc20 = parseAbi([
  "function symbol() view returns (string)",
  "function decimals() view returns (uint8)",
]);

let failures = 0;
const fail = (m) => { failures++; console.log("  FAIL " + m); };
const ok = (m) => console.log("  ok   " + m);

const onlyMainnets = !process.argv.includes("--testnets");

for (const c of net.chains) {
  if (onlyMainnets && c.testnet) continue;
  console.log(`\n${c.name} (${c.chainId})`);
  let client;
  for (const url of c.rpc) {
    try {
      const cl = createPublicClient({ transport: http(url, { timeout: 10000 }) });
      const id = await cl.getChainId();
      if (id !== c.chainId) fail(`${url} reports chain ${id}`);
      else { ok(`rpc ${url}`); client ??= cl; }
    } catch (e) { fail(`rpc ${url}: ${e.shortMessage ?? e.message}`); }
  }
  if (!client) continue;

  const contracts = [
    ...Object.entries(net.stack).filter(([k]) => k !== "comment"),
    ["EntryPoint", net.entryPoint.address],
    ...(c.transactionPaymasters ?? []).map((a, i) => [`TransactionPaymaster#${i + 1}`, a]),
    ...(c.paymentGateway ? [["CointrolPaymentGateway", c.paymentGateway]] : []),
  ];
  for (const [name, addr] of contracts) {
    try {
      const code = await client.getCode({ address: getAddress(addr) });
      if (!code || code === "0x") fail(`${name} ${addr}: no code`);
      else ok(`${name} has code (${(code.length - 2) / 2} bytes)`);
    } catch (e) { fail(`${name}: ${e.shortMessage ?? e.message}`); }
  }
  const pmAbi = parseAbi(["function getMaxGasLimit() view returns (uint256)"]);
  for (const [addr, level] of Object.entries(c.paymasterLevels ?? {})) {
    try {
      const wei = await client.readContract({ address: getAddress(addr), abi: pmAbi, functionName: "getMaxGasLimit" });
      const live = Number(wei) / 1e18;
      const pub = Number((c.sponsoredCap?.[String(level)] ?? "").split(" ")[0]);
      if (Math.abs(live - pub) > 1e-12) fail(`Falcon-${level} sponsored cap: chain says ${live} ${c.native}, networks.json (Terms) says ${pub} ${c.native}`);
      else ok(`Falcon-${level} sponsored cap ${live} ${c.native}`);
    } catch (e) { fail(`cap for ${addr}: ${e.shortMessage ?? e.message}`); }
  }
  for (const t of c.tokens ?? []) {
    try {
      const [sym, dec] = await Promise.all([
        client.readContract({ address: getAddress(t.address), abi: erc20, functionName: "symbol" }),
        client.readContract({ address: getAddress(t.address), abi: erc20, functionName: "decimals" }),
      ]);
      const symOk = sym === (t.onchainSymbol ?? t.symbol) || sym.replace(/\W/g, "").toUpperCase().startsWith(t.symbol);
      if (!symOk || dec !== t.decimals) fail(`${t.symbol} ${t.address}: chain says ${sym}/${dec}`);
      else ok(`${t.symbol} ${sym}/${dec}`);
    } catch (e) { fail(`${t.symbol}: ${e.shortMessage ?? e.message}`); }
  }
}

console.log(failures ? `\n${failures} problem(s).` : "\nAll checks passed.");
process.exit(failures ? 1 : 0);
