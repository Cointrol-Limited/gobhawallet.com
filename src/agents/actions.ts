// The site actions behind the gobha_guide agent network (shown to visitors as "the Gov") (plan §6.3, §6A.4, §6B, §6D).
// Every action is a read: no signer, no transactions, nothing stored. Verdicts and findings are
// decided by code in ../lib; the model only explains them.
//
// Bundled twice by scripts/build-agent-actions.mjs:
//   public/agents/site-actions.js          page actions ("local-only"): website_* tools on gobhawallet.com
//   public/agents/bridge/bridge-actions.js  reads shared with other agentic sites ("bridge")
import { getAddress, isAddress, encodeFunctionData, decodeFunctionResult, type Abi, type AbiFunction } from "viem";
import networks from "../data/networks.json" with { type: "json" };
import product from "../data/product.json" with { type: "json" };
import prices from "../data/prices.json" with { type: "json" };
import {
  addressCheck, verdictText, inspectAccount, verifyContracts, readTokenMetadata, lookupTransaction,
  findTransaction, chainById, client, probe, readSponsoredCaps,
} from "../lib/chain.ts";
import { inspectShare } from "../lib/share.ts";

type Effect = "read" | "write" | "irreversible";
interface ActionDef {
  name: string;
  description: string;
  effect: Effect;
  availability?: "bridge";
  callerOrigins?: string[];
  inputSchema: object;
  timeoutMs?: number;
  execute: (args: any) => unknown;
}

const BASE = new URL(/* @vite-ignore */ "./", import.meta.url); // /agents/ (or /agents/bridge/ for the bridge bundle)
const siteRoot = new URL("/", BASE);
const mainnetIds = networks.chains.filter((c) => !c.testnet).map((c) => c.chainId);
const allIds = networks.chains.map((c) => c.chainId);

const refuse = (reason: string, field?: string) => ({ ok: false, reason, ...(field ? { field } : {}) });
const json = (v: unknown): unknown => JSON.parse(JSON.stringify(v, (_k, x) => (typeof x === "bigint" ? x.toString() : x)));

async function fetchJson(rel: string) {
  const r = await fetch(new URL(rel, siteRoot));
  if (!r.ok) throw new Error(`${rel} answered ${r.status}`);
  return r.json();
}

let registryP: Promise<any> | null = null;
const registry = () => (registryP ??= fetchJson("/contracts/index.json"));
const abiCache = new Map<string, Promise<Abi>>();
const abiFor = (path: string) => { let p = abiCache.get(path); if (!p) { p = fetchJson(path); abiCache.set(path, p); } return p; };

// ---------- search over the build-time page index ----------

interface IndexSection { url: string; title: string; heading: string; text: string }
let indexP: Promise<IndexSection[]> | null = null;
let legalP: Promise<any> | null = null;

function score(q: string, s: { title?: string; heading?: string; text: string }) {
  const words = q.toLowerCase().match(/[a-z0-9-]{2,}/g) ?? [];
  const stop = new Set(["the", "is", "a", "an", "to", "of", "and", "in", "on", "for", "my", "i", "it", "can", "do", "does", "what", "how", "be", "with", "this", "that", "are"]);
  const hay = `${s.title ?? ""} ${s.heading ?? ""} ${s.text}`.toLowerCase();
  let n = 0;
  for (const w of words) {
    if (stop.has(w)) continue;
    const hits = hay.split(w).length - 1;
    if (hits) n += 1 + Math.min(hits, 5) * 0.2 + ((s.heading ?? "").toLowerCase().includes(w) ? 1 : 0);
  }
  return n;
}

async function searchSite(args: { query: string; section?: string }) {
  indexP ??= fetchJson("/agents/site-index.json");
  const idx = await indexP;
  const pool = args.section === "learn" ? idx.filter((s) => s.url.startsWith("/learn/")) : idx;
  const ranked = pool.map((s) => ({ s, n: score(args.query, s) })).filter((x) => x.n > 0).sort((a, b) => b.n - a.n).slice(0, 5);
  return {
    results: ranked.map(({ s }) => ({ page: s.title, section: s.heading, url: new URL(s.url, product.siteUrl).href, text: s.text.slice(0, 1400) })),
    note: ranked.length ? "Answer only from these passages and link the page you used." : "No page on the site covers this. Say so.",
  };
}

async function searchLegal(args: { query: string }) {
  legalP ??= fetchJson("/agents/legal-snapshot.json");
  const snap = await legalP;
  const sections = snap.pages.flatMap((p: any) => p.sections.map((s: any) => ({ ...s, page: p.title, url: p.url })));
  const ranked = sections.map((s: any) => ({ s, n: score(args.query, s) })).filter((x: any) => x.n > 0).sort((a: any, b: any) => b.n - a.n).slice(0, 4);
  return {
    fetched: snap.fetched,
    results: ranked.map(({ s }: any) => ({ page: s.page, section: s.heading, url: s.url, text: s.text.slice(0, 1200), hasPlaceholder: /\[[^\]]{1,30}\]/.test(s.text) })),
    note: "Quote the passage, summarise it plainly, give the link and the date fetched, and say the page on cointrol.co is authoritative and this isn't legal advice. If a passage has a placeholder such as [X days], say the page doesn't give a figure yet. If nothing matches, say the pages don't cover it and give info@cointrol.co.uk.",
  };
}

// ---------- facts ----------

function siteFacts() {
  return {
    product: product.name,
    description: product.canonicalDescription,
    company: `${product.company.name}, UK company ${product.company.number}`,
    contact: product.contact.email,
    install: {
      googlePlay: product.stores.googlePlay.url,
      appStore: product.stores.appStore.url ?? "not published on this site yet",
      platforms: "iPhone, iPad and Android",
    },
    networks: networks.chains.filter((c) => !c.testnet).map((c) => ({ chainId: c.chainId, name: c.name, feesPaidIn: c.native, sponsoredCapPerTransaction: c.sponsoredCap ?? "not published yet" })),
    sponsoredCapsNote: "These are the figures in the Terms. get_sponsored_caps reads the live values from the paymasters.",
    legalPages: product.legal,
    recovery: { maxRecoveryContracts: product.recovery.maxRecoveryContracts, windowHours: product.recovery.windowHours },
    falcon: product.falcon,
    prices: {
      currency: "GBP", asOf: prices.fetched, page: `${product.siteUrl}/pricing/`,
      live: "read_contract on chainId 1, contract CointrolPaymentGateway, function getProductList (GBP, USD and ETH prices).",
      accounts: Object.fromEntries(networks.chains.filter((c) => !c.testnet).map((c) => [c.name,
        Object.fromEntries(prices.items.filter((i) => i.kind === "single" && i.type === "account" && i.chainId === c.chainId).map((i) => [i.name, `£${i.gbp}`]))])),
      creditsAndBundles: "See the pricing page for top-up credits, upgrades and multi-network bundles.",
    },
    payments: {
      methods: product.payments.methods, refunds: product.payments.refunds,
      crypto: `Ethereum only, in ETH, USDC or USDT (checked 2026-12-29). Never a plain transfer to the contract address: it isn't matched to the order and may be lost. The app gives an order's exact total, orders and paymentReference; the payer calls payToken (after approving the token) or pay (for ETH) on the contract with them. Steps: ${product.siteUrl}/pricing/#crypto`,
    },
    gettingStarted: "Install the app, sign in (Google, Microsoft, GitHub or Facebook), then get an entitlement: buy one in the app (card, bank transfer or crypto) or import one shared with you as a QR code or file. Use it to create an account on your chosen network and Falcon level. Then set up recovery.",
    paymasters: product.paymastersOnSale ? product.paymasterSizes : "Family (5), Large Family (10) and Extended Family (25) paymasters are coming soon; not on sale yet.",
    links: { pricing: `${product.siteUrl}/pricing/`, help: `${product.siteUrl}/help/`, download: `${product.siteUrl}/download/`, developers: `${product.siteUrl}/developers/`, contractRegistry: `${product.siteUrl}/contracts/index.json` },
  };
}

async function getNetworks(args: { chainId?: number }) {
  if (args.chainId === undefined) {
    return { networks: networks.chains.map((c) => ({ chainId: c.chainId, name: c.name, testnet: c.testnet, explorer: c.explorer })), unsupportedExamples: networks.unsupportedChains.map((u) => u.name) };
  }
  const c = chainById(args.chainId);
  if (!c) return refuse(`Chain ${args.chainId} isn't supported by Gobha.`, "chainId");
  const reg = await registry().catch(() => null);
  const contracts = reg?.chains?.[String(c.chainId)]?.contracts?.map((x: any) => ({ name: x.name, role: x.role, address: x.address, abi: new URL(x.abi, product.siteUrl).href, explorer: `${c.explorer}/address/${x.address}` })) ?? [];
  return { chainId: c.chainId, name: c.name, feesPaidIn: c.native, explorer: c.explorer, testnet: c.testnet, contracts, sameAddressOnEveryNetwork: Object.entries(networks.stack).filter(([k]) => k !== "comment").map(([k, v]) => ({ name: k, address: v })) };
}

// ---------- read_contract (registry only, view/pure only) ----------

async function resolveContract(chainId: number, contract: string): Promise<{ name: string; address: `0x${string}`; abi: Abi } | { refusal: string }> {
  const reg = await registry();
  const chain = reg.chains[String(chainId)];
  if (!chain) return { refusal: `Chain ${chainId} has no published contracts.` };
  const byName = chain.contracts.filter((c: any) => c.name.toLowerCase() === contract.toLowerCase());
  if (byName.length > 1) return { refusal: `${contract} has ${byName.length} addresses on this network; pass the address instead: ${byName.map((c: any) => c.address).join(", ")}.` };
  const entry = byName[0] ?? (isAddress(contract) ? chain.contracts.find((c: any) => c.address.toLowerCase() === contract.toLowerCase()) : undefined);
  if (entry) return { name: entry.name, address: entry.address, abi: await abiFor(entry.abi) };
  if (!isAddress(contract)) return { refusal: `${contract} isn't a contract in Gobha's registry. Use a registry name or a Gobha account address.` };
  const addr = getAddress(contract);
  const p = await probe(chainId, addr);
  if (p.gobha) {
    const name = p.gobha.level === 512 ? "QuantumAccount512" : "QuantumAccount1024";
    const per = chain.perUser.find((x: any) => x.name === name);
    return { name: `${name} (user account)`, address: addr, abi: await abiFor(per.abi) };
  }
  // A Recoverable is allowed when a Gobha account lists it.
  try {
    const recAbi = await abiFor(chain.perUser.find((x: any) => x.name === "Recoverable").abi);
    const owner = await client(chainId).readContract({ address: addr, abi: recAbi, functionName: "getRecoverableAccount" }) as `0x${string}`;
    const op = await probe(chainId, owner);
    if (op.gobha) {
      const accAbi = await abiFor(chain.perUser.find((x: any) => x.name === (op.gobha!.level === 512 ? "QuantumAccount512" : "QuantumAccount1024")).abi);
      const recs = await client(chainId).readContract({ address: owner, abi: accAbi, functionName: "getRecoverables" }) as string[];
      if (recs.some((r) => r.toLowerCase() === addr.toLowerCase())) return { name: "Recoverable (recovery contract)", address: addr, abi: recAbi };
    }
  } catch { /* not a Recoverable */ }
  return { refusal: "That address isn't a published Gobha contract, a Gobha account, or a recovery contract listed by one. read_contract only reads those." };
}

async function readContract(args: { chainId: number; contract: string; function: string; args?: unknown[] }) {
  const r = await resolveContract(args.chainId, args.contract);
  if ("refusal" in r) return refuse(r.refusal, "contract");
  const fns = (r.abi as AbiFunction[]).filter((x) => x.type === "function" && x.name === args.function);
  if (!fns.length) return refuse(`${r.name} has no function ${args.function}.`, "function");
  const callArgs = args.args ?? [];
  const fn = fns.find((f) => f.inputs.length === callArgs.length) ?? fns[0];
  if (fn.stateMutability !== "view" && fn.stateMutability !== "pure") return refuse(`${args.function} can change state; read_contract only calls view and pure functions.`, "function");
  let data: `0x${string}`;
  try { data = encodeFunctionData({ abi: [fn], functionName: fn.name, args: callArgs as any }); }
  catch (e: any) { return refuse(`The arguments don't match ${fn.name}(${fn.inputs.map((i) => i.type).join(",")}): ${e.shortMessage ?? e.message}`, "args"); }
  const cl = client(args.chainId);
  const [res, block] = await Promise.all([cl.call({ to: r.address, data }), cl.getBlockNumber()]);
  const value = decodeFunctionResult({ abi: [fn], functionName: fn.name, data: res.data ?? "0x" });
  return { ok: true, contract: r.name, address: r.address, function: `${fn.name}(${fn.inputs.map((i) => i.type).join(",")})`, value: json(value), asOfBlock: Number(block) };
}

// ---------- definitions ----------

const chainIdProp = (desc = "Network chain ID.") => ({ type: "integer", enum: allIds, description: desc });
const addressProp = { type: "string", minLength: 42, maxLength: 42, description: "0x address, 40 hex characters." };
const EVERY_SITE = ["*"];

function defs(bridge: boolean): ActionDef[] {
  const shared = (d: ActionDef): ActionDef => (bridge ? { ...d, availability: "bridge", callerOrigins: EVERY_SITE } : d);
  const list: ActionDef[] = [];

  if (!bridge) {
    list.push({
      name: "get_site_facts",
      description: "Gobha's product facts: description, networks, install links, contact, legal page links, recovery limits, Falcon levels, what's on sale. Call it for any general question about Gobha.",
      effect: "read",
      inputSchema: { type: "object", properties: {}, additionalProperties: false },
      execute: siteFacts,
    });
    list.push({
      name: "search_site",
      description: "Search the published pages of gobhawallet.com. Returns passages with their page URL. Call it before answering how-to, feature, safety or beginner questions; answer only from the passages and link the page. Use section \"learn\" for beginner safety questions.",
      effect: "read",
      inputSchema: { type: "object", additionalProperties: false, required: ["query"], properties: {
        query: { type: "string", minLength: 2, maxLength: 200, description: "Search words." },
        section: { type: "string", enum: ["all", "learn"], description: "Limit to the /learn pages." },
      } },
      execute: searchSite,
    });
    list.push({
      name: "search_legal",
      description: "Search a dated snapshot of the four legal pages on cointrol.co (Terms, Privacy, Risk Disclosure, Non-Custodial Disclosure). Call it for refunds, data, liability or terms questions.",
      effect: "read",
      inputSchema: { type: "object", additionalProperties: false, required: ["query"], properties: { query: { type: "string", minLength: 2, maxLength: 200, description: "Search words." } } },
      execute: searchLegal,
    });
    list.push({
      name: "lookup_transaction",
      description: "Look up a transaction hash: what was sent, to whom, on which network, then an address check of each recipient on that network. Use for \"I sent it to the wrong place\" questions. Omit chainId to search every supported network.",
      effect: "read",
      timeoutMs: 60000,
      inputSchema: { type: "object", additionalProperties: false, required: ["hash"], properties: {
        hash: { type: "string", minLength: 66, maxLength: 66, description: "0x transaction hash, 64 hex characters." },
        chainId: chainIdProp("Network it was sent on, if known."),
      } },
      execute: async (a: { hash: string; chainId?: number }) => {
        if (!/^0x[0-9a-fA-F]{64}$/.test(a.hash)) return refuse("That isn't a transaction hash: 0x followed by 64 hex characters.", "hash");
        const tx = a.chainId ? await lookupTransaction(a.chainId, a.hash) : await findTransaction(a.hash);
        const unchecked = tx.found ? [] : "unchecked" in tx ? tx.unchecked : tx.reason === "RPC_FAILURE" ? [tx.chainName!] : [];
        if (unchecked.length) return { found: false, unchecked, note: "The networks in unchecked didn't answer, so the transaction may still be there. Don't say it doesn't exist. Suggest trying again in a minute or using a block explorer." };
        if (!tx.found) return { found: false, note: "Not found on the networks searched. Ask which network it was sent on, and check the hash was copied whole." };
        const recipients = [...new Set([tx.to, ...tx.transfers.map((t) => t.to)].filter(Boolean))] as string[];
        const checks = await Promise.all(recipients.map((r) => addressCheck(r, tx.chainId)));
        return json({ ...tx, recipientChecks: checks.map((c) => ({ address: c.address, ...c.results[0], explanation: verdictText(c.results[0]) })) });
      },
    });
    list.push({
      name: "read_token_metadata",
      description: "Read a token contract's name, symbol and decimals on a network (eth_call only). Use to check whether a token someone sent is what it claims.",
      effect: "read",
      inputSchema: { type: "object", additionalProperties: false, required: ["chainId", "address"], properties: { chainId: chainIdProp(), address: addressProp } },
      execute: async (a: { chainId: number; address: string }) => isAddress(a.address) ? json(await readTokenMetadata(a.chainId, a.address)) : refuse("That isn't a valid address.", "address"),
    });
  }

  list.push(shared({
    name: "address_check",
    description: "Check an address before anyone sends to it. Returns a verdict per network decided by code (OK, STOP, CAUTION, UNKNOWN) with a reason and a plain explanation. Never change or soften a verdict. Call it whenever an address appears; pass chainId when the network is known, or omit it to check every supported network.",
    effect: "read",
    timeoutMs: 60000,
    inputSchema: { type: "object", additionalProperties: false, required: ["address"], properties: {
      address: { type: "string", minLength: 1, maxLength: 100, description: "The address the visitor gave, as given." },
      chainId: { type: "integer", minimum: 1, maximum: 999999999, description: "The network's chain ID, if known (it may be unsupported, e.g. 10 for Optimism)." },
    } },
    execute: async (a: { address: string; chainId?: number }) => {
      const r = await addressCheck(a.address.trim(), a.chainId);
      return { address: r.address, checkedAt: r.checkedAt, results: r.results.map((v) => ({ ...v, explanation: verdictText(v) })) };
    },
  }));
  list.push(shared({
    name: "inspect_account",
    description: "For an address on one network: is it a Gobha account, its Falcon level, its public-key size, and its recovery set-up (number of recovery contracts, each with threshold and participant count; never the participants' addresses). Read live from the chain.",
    effect: "read",
    timeoutMs: 60000,
    inputSchema: { type: "object", additionalProperties: false, required: ["chainId", "address"], properties: { chainId: chainIdProp(), address: addressProp } },
    execute: async (a: { chainId: number; address: string }) => isAddress(a.address) ? json(await inspectAccount(a.chainId, a.address)) : refuse("That isn't a valid address.", "address"),
  }));
  list.push(shared({
    name: "get_networks",
    description: "Gobha's supported networks. With chainId: that network's published contracts (name, role, address, ABI URL, explorer link).",
    effect: "read",
    inputSchema: { type: "object", additionalProperties: false, properties: { chainId: chainIdProp("Optional network for its contract list.") } },
    execute: getNetworks,
  }));
  list.push(shared({
    name: "verify_contracts",
    description: "Prove Gobha's contracts are deployed as published on one network: reads the code at each published address live and compares its hash with the registry. Returns each contract with hasCode and match.",
    effect: "read",
    timeoutMs: 60000,
    inputSchema: { type: "object", additionalProperties: false, required: ["chainId"], properties: { chainId: { type: "integer", enum: mainnetIds, description: "Mainnet chain ID." } } },
    execute: async (a: { chainId: number }) => {
      const reg = await registry().catch(() => null);
      const expected: Record<string, string> = {};
      for (const c of reg?.chains?.[String(a.chainId)]?.contracts ?? []) if (c.codeHash) expected[c.address.toLowerCase()] = c.codeHash;
      const r = await verifyContracts(a.chainId, expected);
      return { ...r, allMatch: r.checks.every((c) => c.hasCode && c.match !== false) };
    },
  }));
  list.push(shared({
    name: "get_sponsored_caps",
    description: "The most a sponsored transaction may cost in fees on a network, per Falcon level, read live from each Transaction Paymaster (getMaxGasLimit) and compared with the figure in the Terms. Report matchesPublished; if false, say the on-chain value is what applies and the Terms differ.",
    effect: "read",
    timeoutMs: 30000,
    inputSchema: { type: "object", additionalProperties: false, required: ["chainId"], properties: { chainId: { type: "integer", enum: mainnetIds, description: "Mainnet chain ID." } } },
    execute: async (a: { chainId: number }) => json(await readSponsoredCaps(a.chainId)),
  }));
  list.push(shared({
    name: "read_contract",
    description: "Call a view or pure function on a Gobha contract (registry name such as QuantumAccountFactory1024, TransactionPaymaster or CointrolPaymentGateway, or an address of a Gobha account or its recovery contract). eth_call only; never sends a transaction. Returns decoded values and the block.",
    effect: "read",
    timeoutMs: 30000,
    inputSchema: { type: "object", additionalProperties: false, required: ["chainId", "contract", "function"], properties: {
      chainId: { type: "integer", enum: mainnetIds, description: "Mainnet chain ID." },
      contract: { type: "string", minLength: 2, maxLength: 60, description: "Registry name, or an address." },
      function: { type: "string", minLength: 1, maxLength: 60, description: "Function name from the contract's ABI." },
      args: { type: "array", maxItems: 6, items: { type: "string", maxLength: 100 }, description: "Arguments as strings, in order." },
    } },
    execute: readContract,
  }));
  list.push(shared({
    name: "inspect_share",
    description: "Decode a Gobha share (text starting cointrol://share/v1/, or a share file's JSON) and list findings decided by code (STOP, CAUTION, INFO). Explain the findings; never add, remove or downgrade one. Purchase codes, their hashes and emails are never returned.",
    effect: "read",
    timeoutMs: 60000,
    inputSchema: { type: "object", additionalProperties: false, required: ["text"], properties: { text: { type: "string", minLength: 1, maxLength: 200000, description: "The share text or file content, as given." } } },
    execute: async (a: { text: string }) => {
      const r = await inspectShare(a.text, { forPeer: bridge });
      return json({ ok: r.ok, type: r.type, summary: r.summary, findings: r.findings, fields: r.modelFields, refused: r.refused });
    },
  }));
  return list;
}

export function makeRegister(bridge: boolean) {
  return (actions: { register: (d: ActionDef) => void }) => {
    for (const d of defs(bridge)) actions.register(d);
  };
}
export const actionNames = (bridge: boolean) => defs(bridge).map((d) => d.name);
