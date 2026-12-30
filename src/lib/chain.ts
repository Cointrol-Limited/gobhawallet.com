// Read-only on-chain checks used by the search box, the pages and the agent network.
// Every verdict here is decided by code (plan §6B.2); a model only explains it.
// Only eth_chainId / eth_getCode / eth_getTransactionCount / eth_call / receipts. No signer.
import {
  createPublicClient, fallback, TransactionNotFoundError, http, getAddress, isAddress, parseAbi, keccak256,
  type PublicClient, type Address, type Hex, decodeEventLog, formatUnits,
} from "viem";
import networks from "../data/networks.json" with { type: "json" };
import { verdictText, type Verdict, type Reason, type ChainVerdict } from "./verdicts.ts";
export { verdictText, type Verdict, type Reason, type ChainVerdict };

export type Chain = (typeof networks.chains)[number];
export const chains: Chain[] = networks.chains;
export const mainnets = chains.filter((c) => !c.testnet);

const lc = (a: string) => a.toLowerCase();
const factories = new Map(Object.entries(networks.factoryLevels).map(([a, l]) => [lc(a), l as number]));
const verifiers = new Map(Object.entries(networks.verifierLevels).map(([a, l]) => [lc(a), l as number]));

export function chainById(id: number): Chain | undefined {
  return chains.find((c) => c.chainId === id);
}

/** Every published non-account contract on a chain, by lower-case address → registry name. */
export function knownContracts(c: Chain): Map<string, string> {
  const m = new Map<string, string>();
  for (const [k, v] of Object.entries(networks.stack)) if (k !== "comment") m.set(lc(v), k);
  m.set(lc(networks.entryPoint.address), "EntryPoint");
  m.set(lc(networks.deployer.address), "CREATE2 deployer");
  const levels = ("paymasterLevels" in c ? c.paymasterLevels : {}) as Record<string, number>;
  (c.transactionPaymasters ?? []).forEach((a) => m.set(lc(a), levels[lc(a)] ? `TransactionPaymaster (Falcon-${levels[lc(a)]})` : "TransactionPaymaster"));
  if ("paymentGateway" in c && c.paymentGateway) m.set(lc(c.paymentGateway), "CointrolPaymentGateway");
  return m;
}

export function knownToken(c: Chain, address: string) {
  return (c.tokens ?? []).find((t) => lc(t.address) === lc(address));
}

const clients = new Map<number, PublicClient>();
export function client(chainId: number): PublicClient {
  let cl = clients.get(chainId);
  if (!cl) {
    const c = chainById(chainId);
    if (!c) throw new Error(`Unsupported chain ${chainId}`);
    cl = createPublicClient({
      transport: fallback(c.rpc.map((u) => http(u, { timeout: 8000, retryCount: 1 }))),
      batch: { multicall: false },
    }) as PublicClient;
    clients.set(chainId, cl);
  }
  return cl;
}

// Small cache so repeated checks in one visit don't hammer public RPCs (plan §6A.4).
const cache = new Map<string, { t: number; v: unknown }>();
async function cached<T>(key: string, fn: () => Promise<T>, ttl = 120_000): Promise<T> {
  const hit = cache.get(key);
  if (hit && Date.now() - hit.t < ttl) return hit.v as T;
  const v = await fn();
  cache.set(key, { t: Date.now(), v });
  return v;
}

const accountAbi = parseAbi([
  "function FACTORY() view returns (address)",
  "function isInitialized() view returns (bool)",
  "function getFalcon() view returns (address)",
  "function getPublicKeyBytes() view returns (bytes)",
  "function getRecoverables() view returns (address[])",
]);
const recoverableAbi = parseAbi([
  "function getThreshold() view returns (uint256)",
  "function getAddressCount() view returns (uint256)",
  "function getRecoverableAccount() view returns (address)",
]);
const erc20Abi = parseAbi([
  "function name() view returns (string)",
  "function symbol() view returns (string)",
  "function decimals() view returns (uint8)",
  "event Transfer(address indexed from, address indexed to, uint256 value)",
]);

// ---------- address_check ----------

export interface ChainProbe {
  chainId: number;
  ok: boolean; // RPC answered
  hasCode: boolean;
  /** EIP-7702: an ordinary address that has delegated to code (code starts 0xef0100). */
  delegated?: boolean;
  nonce: number;
  gobha?: { factory: string; level: number | null; initialized: boolean };
  contractName?: string;
}


export async function probe(chainId: number, address: Address): Promise<ChainProbe> {
  const c = chainById(chainId)!;
  return cached(`probe:${chainId}:${lc(address)}`, async () => {
    const cl = client(chainId);
    try {
      const [code, nonce] = await Promise.all([
        cl.getCode({ address }),
        cl.getTransactionCount({ address }),
      ]);
      const delegated = !!code && code.toLowerCase().startsWith("0xef0100");
      const hasCode = !!code && code !== "0x" && !delegated;
      const p: ChainProbe = { chainId, ok: true, hasCode, nonce, ...(delegated ? { delegated } : {}) };
      const name = knownContracts(c).get(lc(address));
      const tok = knownToken(c, address);
      if (name) p.contractName = name;
      else if (tok) p.contractName = `${tok.symbol} token`;
      else if (hasCode) {
        try {
          const factory = await cl.readContract({ address, abi: accountAbi, functionName: "FACTORY" });
          if (factories.has(lc(factory))) {
            const [initialized, falcon] = await Promise.all([
              cl.readContract({ address, abi: accountAbi, functionName: "isInitialized" }),
              cl.readContract({ address, abi: accountAbi, functionName: "getFalcon" }).catch(() => null),
            ]);
            const level = falcon ? verifiers.get(lc(falcon)) ?? null : factories.get(lc(factory)) ?? null;
            p.gobha = { factory, level, initialized };
          }
        } catch { /* not a Gobha account */ }
      }
      return p;
    } catch {
      return { chainId, ok: false, hasCode: false, nonce: 0 };
    }
  });
}

/**
 * address_check(address, chainId?) — plan §6B.2.
 * With a chainId: one verdict for that chain (all supported chains are still read, to explain
 * "created elsewhere"). Without: one verdict per mainnet.
 */
export async function addressCheck(address: string, chainId?: number): Promise<{
  address: string; results: ChainVerdict[]; checkedAt: string;
}> {
  const checkedAt = new Date().toISOString();
  if (!isAddress(address, { strict: false })) {
    return { address, checkedAt, results: [{ chainId: chainId ?? 0, chainName: "", verdict: "STOP", reason: "INVALID_ADDRESS" }] };
  }
  const addr = getAddress(address);
  if (chainId !== undefined && !chainById(chainId)) {
    const un = networks.unsupportedChains.find((u) => u.chainId === chainId);
    return { address: addr, checkedAt, results: [{ chainId, chainName: un?.name ?? `chain ${chainId}`, verdict: "STOP", reason: "UNSUPPORTED_NETWORK" }] };
  }
  const target = chainId !== undefined ? chainById(chainId)! : undefined;
  // Read mainnets always; read testnets when the question is about a testnet, or for a mix-up check.
  const toProbe = chains.filter((c) => !c.testnet || target?.testnet || (target && !target.testnet));
  const probes = await Promise.all(toProbe.map((c) => probe(c.chainId, addr)));
  const byId = new Map(probes.map((p) => [p.chainId, p]));
  const gobhaOn = (testnet: boolean) =>
    probes.filter((p) => p.gobha?.initialized && chainById(p.chainId)!.testnet === testnet).map((p) => chainById(p.chainId)!.name);

  const judge = (c: Chain): ChainVerdict => {
    const p = byId.get(c.chainId)!;
    const base = { chainId: c.chainId, chainName: c.name };
    if (!p.ok) return { ...base, verdict: "UNKNOWN", reason: "RPC_FAILURE" };
    if (p.contractName) return { ...base, verdict: "STOP", reason: "NOT_A_WALLET", contractName: p.contractName };
    if (p.gobha?.initialized) return { ...base, verdict: "OK", reason: "GOBHA_ACCOUNT", falconLevel: p.gobha.level };
    if (p.hasCode) return { ...base, verdict: "CAUTION", reason: "NOT_GOBHA_ACCOUNT" };
    const sameKind = gobhaOn(c.testnet);
    if (sameKind.length) return { ...base, verdict: "STOP", reason: "NOT_CREATED_ON_NETWORK", createdOn: sameKind };
    const otherKind = gobhaOn(!c.testnet);
    if (otherKind.length) return { ...base, verdict: "STOP", reason: "TESTNET_MIXUP", createdOn: otherKind };
    if (p.delegated) return { ...base, verdict: "CAUTION", reason: "ORDINARY_ADDRESS" };
    const anyNonce = probes.some((q) => q.ok && (q.nonce > 0 || q.delegated) && !q.hasCode);
    if (anyNonce) return { ...base, verdict: "CAUTION", reason: "ORDINARY_ADDRESS" };
    return { ...base, verdict: "UNKNOWN", reason: "NO_RECORD" };
  };

  const results = target ? [judge(target)] : mainnets.map(judge);
  return { address: addr, checkedAt, results };
}

// ---------- inspect_account ----------

export async function inspectAccount(chainId: number, address: string) {
  const addr = getAddress(address);
  const p = await probe(chainId, addr);
  if (!p.gobha) return { chainId, address: addr, isGobhaAccount: false as const };
  const cl = client(chainId);
  const [pk, recs] = await Promise.all([
    cl.readContract({ address: addr, abi: accountAbi, functionName: "getPublicKeyBytes" }).catch(() => null),
    cl.readContract({ address: addr, abi: accountAbi, functionName: "getRecoverables" }).catch(() => [] as readonly Address[]),
  ]);
  const recovery = await Promise.all(
    (recs as readonly Address[]).map(async (r) => {
      const [threshold, count] = await Promise.all([
        cl.readContract({ address: r, abi: recoverableAbi, functionName: "getThreshold" }),
        cl.readContract({ address: r, abi: recoverableAbi, functionName: "getAddressCount" }),
      ]);
      return { threshold: Number(threshold), participants: Number(count) };
    }),
  );
  const block = await cl.getBlockNumber();
  return {
    chainId, address: addr, isGobhaAccount: true as const,
    falconLevel: p.gobha.level,
    publicKeyBytes: pk ? (pk.length - 2) / 2 : null,
    initialized: p.gobha.initialized,
    recoveryContracts: recovery.length,
    recovery,
    asOfBlock: Number(block),
  };
}

// ---------- verify_contracts ----------

export interface CodeCheck { name: string; address: string; hasCode: boolean; codeHash?: Hex; expected?: string; match?: boolean }

/** Checks that each published contract has code; with expected hashes (from the registry) also compares them. */
export async function verifyContracts(chainId: number, expectedHashes: Record<string, string> = {}): Promise<{ chainId: number; chainName: string; checks: CodeCheck[]; block: number }> {
  const c = chainById(chainId);
  if (!c) throw new Error(`Unsupported chain ${chainId}`);
  const cl = client(chainId);
  const entries = [...knownContracts(c).entries()].filter(([, n]) => n !== "CREATE2 deployer");
  const checks = await Promise.all(entries.map(async ([address, name]) => {
    const code = await cl.getCode({ address: address as Address }).catch(() => undefined);
    const hasCode = !!code && code !== "0x";
    const codeHash = hasCode ? keccak256(code!) : undefined;
    const expected = expectedHashes[lc(address)];
    return { name, address: getAddress(address), hasCode, codeHash, expected, match: expected ? expected === codeHash : undefined };
  }));
  return { chainId, chainName: c.name, checks, block: Number(await cl.getBlockNumber()) };
}

// ---------- sponsored caps (TransactionPaymaster.getMaxGasLimit) ----------

const paymasterAbi = parseAbi(["function getMaxGasLimit() view returns (uint256)"]);

/** Parses "0.003 ETH" → 0.003. */
const amount = (s: string | undefined) => (s ? Number(s.split(" ")[0]) : NaN);

/**
 * Reads each Transaction Paymaster's per-transaction cap live (in wei, compared by the paymaster
 * against the EntryPoint's maxCost) and compares it with the figure published in the Terms.
 */
export async function readSponsoredCaps(chainId: number) {
  const c = chainById(chainId);
  if (!c || c.testnet) throw new Error(`No sponsored caps on chain ${chainId}`);
  const levels = ("paymasterLevels" in c ? c.paymasterLevels : {}) as Record<string, number>;
  const published = ("sponsoredCap" in c ? c.sponsoredCap : null) as Record<string, string> | null;
  const cl = client(chainId);
  const [block, caps] = await Promise.all([
    cl.getBlockNumber(),
    Promise.all(Object.entries(levels).map(async ([address, level]) => {
      const wei = await cl.readContract({ address: getAddress(address), abi: paymasterAbi, functionName: "getMaxGasLimit" });
      const onChain = formatUnits(wei, 18);
      const pub = published?.[String(level)];
      return {
        falconLevel: level, paymaster: getAddress(address),
        onChain: `${onChain} ${c.native}`, onChainWei: wei.toString(),
        published: pub ?? null,
        matchesPublished: pub ? Math.abs(Number(onChain) - amount(pub)) < 1e-12 : null,
      };
    })),
  ]);
  caps.sort((a, b) => a.falconLevel - b.falconLevel);
  return { chainId, chainName: c.name, asOfBlock: Number(block), caps,
    note: "The cap is the most a sponsored transaction may cost in network fees. Transactions above it can either use a special key reserved for large transactions, use the account's own coin, or a special key reserved for recovery and admin actions." };
}

// ---------- read_token_metadata ----------

export async function readTokenMetadata(chainId: number, address: string) {
  const addr = getAddress(address);
  const cl = client(chainId);
  const code = await cl.getCode({ address: addr });
  if (!code || code === "0x") return { chainId, address: addr, hasCode: false as const };
  const get = <T,>(fn: "name" | "symbol" | "decimals") =>
    cl.readContract({ address: addr, abi: erc20Abi, functionName: fn }).catch(() => null) as Promise<T | null>;
  const [name, symbol, decimals] = await Promise.all([get<string>("name"), get<string>("symbol"), get<number>("decimals")]);
  return { chainId, address: addr, hasCode: true as const, name, symbol, decimals };
}

// ---------- lookup_transaction ----------

/**
 * Asks each RPC in turn for a receipt. Public nodes prune old receipts and answer null, which
 * viem's fallback() treats as a good answer, so it never tries the next node by itself.
 */
async function receiptFromAnyNode(c: Chain, hash: Hex) {
  for (const url of c.rpc) {
    const cl = createPublicClient({ transport: http(url, { timeout: 8000, retryCount: 2, retryDelay: 500 }) });
    const receipt = await cl.getTransactionReceipt({ hash }).catch(() => null);
    if (receipt) return receipt;
  }
  return null;
}

export async function lookupTransaction(chainId: number, hash: string) {
  const c = chainById(chainId);
  if (!c) return { chainId, found: false as const, reason: "UNSUPPORTED_NETWORK" };
  const cl = client(chainId);
  let tx;
  try {
    tx = await cl.getTransaction({ hash: hash as Hex });
  } catch (e) {
    // Only a node that answered "no such transaction" counts as not found; a refusal or timeout doesn't.
    const reason = e instanceof TransactionNotFoundError ? "NOT_FOUND" : "RPC_FAILURE";
    return { chainId, chainName: c.name, found: false as const, reason };
  }
  const mined = tx.blockNumber != null;
  const receipt = await cl.getTransactionReceipt({ hash: hash as Hex }).catch(() => null)
    ?? (mined ? await receiptFromAnyNode(c, hash as Hex) : null);
  const transfers = [] as { token: string; symbol: string | null; from: string; to: string; amount: string }[];
  for (const log of receipt?.logs ?? []) {
    try {
      const ev = decodeEventLog({ abi: erc20Abi, data: log.data, topics: log.topics });
      if (ev.eventName !== "Transfer") continue;
      const meta = knownToken(c, log.address);
      const md = meta ? { symbol: meta.symbol, decimals: meta.decimals } : await readTokenMetadata(chainId, log.address).then((m) => ({ symbol: m.hasCode ? m.symbol : null, decimals: m.hasCode ? m.decimals : null }));
      transfers.push({
        token: getAddress(log.address), symbol: md.symbol ?? null,
        from: ev.args.from, to: ev.args.to,
        amount: md.decimals != null ? formatUnits(ev.args.value, md.decimals) : ev.args.value.toString(),
      });
    } catch { /* not an ERC-20 Transfer */ }
  }
  return {
    chainId, chainName: c.name, found: true as const,
    // "mined": in a block, but no node still has the receipt, so the outcome and transfers are unknown.
    status: receipt ? (receipt.status === "success" ? "confirmed" : "failed") : mined ? "mined" : "pending",
    ...(!receipt && mined ? { note: "This transaction is in a block, so it is not pending. The nodes asked no longer hold its receipt, so whether it succeeded and which tokens moved are unknown. Check a block explorer." } : {}),
    from: tx.from, to: tx.to,
    native: tx.value > 0n ? `${formatUnits(tx.value, 18)} ${c.native}` : null,
    transfers,
    block: receipt ? Number(receipt.blockNumber) : mined ? Number(tx.blockNumber) : null,
  };
}

/** Finds which supported chain a transaction hash is on, if any; `unchecked` names the networks that didn't answer. */
export async function findTransaction(hash: string) {
  const unchecked: string[] = [];
  for (const c of mainnets) {
    const r = await lookupTransaction(c.chainId, hash).catch(() => null);
    if (r?.found) return r;
    if (!r || r.reason === "RPC_FAILURE") unchecked.push(c.name);
  }
  return { found: false as const, unchecked };
}

export const ADDRESS_RE = /^0x[0-9a-fA-F]{40}$/;
export const TXHASH_RE = /^0x[0-9a-fA-F]{64}$/;
