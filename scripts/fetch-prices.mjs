#!/usr/bin/env node
// Product and price snapshot for the pricing page and the assistant (src/data/prices.json).
// Sources, compared with each other:
//   1. The payment gateway server's public catalogue: GET <pmg>/products (prices in GBP minor units).
//   2. The CointrolPaymentGateway contract on Ethereum: getProductList() (GBP / USD / ETH strings).
// The server sends no CORS header for gobhawallet.com, so the site reads it at build time; the
// contract is also readable live from the browser (read_contract → getProductList).
import { readFile, writeFile } from "node:fs/promises";
import { createPublicClient, http, getAddress } from "viem";

const PMG = "https://pmg.prd.cointrol.co/paymentgateway/pmg";
const net = JSON.parse(await readFile(new URL("../src/data/networks.json", import.meta.url), "utf8"));
const eth = net.chains.find((c) => c.chainId === 1);
const abi = JSON.parse(await readFile(new URL("../public/contracts/abi/CointrolPaymentGateway@2.0.0-12-g994f6b5.json", import.meta.url), "utf8"));

const res = await fetch(`${PMG}/products`);
if (!res.ok) { console.error(`products answered ${res.status}`); process.exit(1); }
const { products } = await res.json();

const client = createPublicClient({ transport: http(eth.rpc[0]) });
const onchain = await client.readContract({ address: getAddress(eth.paymentGateway), abi, functionName: "getProductList" });
const chainById = new Map(onchain.map((p) => [Number(p.productId), p]));

const problems = [];
const items = products.map((p) => {
  const c = chainById.get(p.id);
  const gbp = (p.amount / 100).toFixed(2);
  let onChainGbp = null;
  if (!c) problems.push(`#${p.id} ${p.name}${p.chain_id ? ` (chain ${p.chain_id})` : ""}: not in the contract's product list`);
  else if (!c.gbp.set) problems.push(`#${p.id} ${p.name}: no GBP price on-chain`);
  else {
    onChainGbp = Number(c.gbp.amount.replace(/[^0-9.]/g, "")).toFixed(2);
    if (onChainGbp !== gbp) problems.push(`#${p.id} ${p.name} (chain ${p.chain_id}): server £${gbp}, contract £${onChainGbp}`);
  }
  return {
    id: p.id, kind: p.kind, type: p.type, name: p.name, description: p.description,
    chainId: p.chain_id, falconLevel: p.falcon_level, accountType: p.account_type, credits: p.txn_count,
    gbp, onChainGbp,
    onChainUsd: c?.usd?.set ? c.usd.amount : null,
    onChainEth: c?.eth?.set ? c.eth.amount : null,
    ...(p.components ? { chains: p.components.map((x) => x.chainId) } : {}),
  };
});
for (const [id, c] of chainById) if (!products.some((p) => p.id === id)) problems.push(`#${id} ${c.description}: in the contract but not offered by the server`);

const out = { fetched: new Date().toISOString().slice(0, 10), currency: "GBP", source: `${PMG}/products`, contract: { chainId: 1, address: eth.paymentGateway, function: "getProductList()" }, problems, items };
await writeFile(new URL("../src/data/prices.json", import.meta.url), JSON.stringify(out, null, 1) + "\n");
console.log(`${items.length} products (${items.filter((i) => i.kind === "bundle").length} bundles), ${onchain.length} on-chain.`);
console.log(problems.length ? `Differences:\n - ${problems.join("\n - ")}` : "Server and contract agree.");
