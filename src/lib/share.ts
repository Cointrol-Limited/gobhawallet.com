// inspect_share: decodes a Gobha share (QR string or file) and lists findings decided by code.
// Plan §6D. Written for this site from the published format description (D31); it is an
// independent implementation, not the app's code. Runs in the browser; nothing is uploaded.
import LZString from "lz-string";
const { decompressFromEncodedURIComponent } = LZString;
import {
  addressCheck, chainById, client, knownContracts, knownToken, readTokenMetadata, probe,
  type ChainVerdict,
} from "./chain.ts";
import { getAddress, isAddress } from "viem";

export const SHARE_PREFIX = "cointrol://share/v1/";
export const MAX_COMPRESSED = 10_000;
export const MAX_DECOMPRESSED = 200_000;

export type Level = "STOP" | "CAUTION" | "INFO" | "OK";
export interface Finding { code: string; level: Level; text: string; detail?: string }
export type ShareType = "contact" | "profile" | "coin" | "contract" | "recovery" | "txrequest" | "entitlement";

export interface DecodeResult {
  ok: boolean;
  payload?: any;
  error?: "NOT_A_SHARE" | "TOO_LARGE" | "INVALID" | "LEGACY_FORMAT";
  message?: string;
}

const ADDR = /^0x[a-fA-F0-9]{40}$/;
const isInt = (n: unknown) => typeof n === "number" && Number.isInteger(n);
const isPosInt = (n: unknown) => isInt(n) && (n as number) > 0;
const isStr = (s: unknown) => typeof s === "string";

/** Validates the envelope and per-type fields with the same limits as the app. Returns an error message or null. */
export function validate(p: any): string | null {
  if (!p || typeof p !== "object") return "Not a JSON object";
  if (p.v !== 1) return "Unknown version";
  const d = p.data;
  if (!d || typeof d !== "object") return "Missing data";
  if (p.meta !== undefined) {
    if (typeof p.meta !== "object" || p.meta === null) return "Bad meta";
    if (p.meta.createdAt !== undefined && !isInt(p.meta.createdAt)) return "Bad meta.createdAt";
    if (p.meta.source !== undefined && !isStr(p.meta.source)) return "Bad meta.source";
    if (p.meta.note !== undefined && !isStr(p.meta.note)) return "Bad meta.note";
  }
  const wallet = (w: any) => w && isPosInt(w.chainId) && isStr(w.address) && ADDR.test(w.address) && (w.name === undefined || isStr(w.name));
  switch (p.t) {
    case "contact":
      if (!isStr(d.name) || !d.name) return "Contact needs a name";
      if (d.surname !== undefined && !isStr(d.surname)) return "Bad surname";
      if (d.wallets !== undefined && (!Array.isArray(d.wallets) || !d.wallets.every(wallet))) return "Bad wallets";
      return null;
    case "profile":
      if (!isStr(d.name) || !d.name) return "Profile needs a name";
      if (!Array.isArray(d.wallets) || d.wallets.length < 1 || !d.wallets.every(wallet)) return "Profile needs at least one wallet";
      return null;
    case "coin":
      if (!isStr(d.name) || !d.name || !isStr(d.symbol) || !d.symbol) return "Coin needs a name and symbol";
      if (!isInt(d.decimals) || d.decimals < 0) return "Bad decimals";
      if (!isPosInt(d.chainId) || !isStr(d.address) || !ADDR.test(d.address)) return "Bad chain or address";
      if (!isStr(d.type) || !d.type) return "Coin needs a type";
      return null;
    case "contract":
      if (!isStr(d.name) || !d.name || !isPosInt(d.chainId) || !isStr(d.address) || !ADDR.test(d.address)) return "Bad contract";
      if (d.metadata !== undefined && (typeof d.metadata !== "object" || d.metadata === null)) return "Bad metadata";
      if (d.metadata?.abi !== undefined && !Array.isArray(d.metadata.abi)) return "Bad ABI";
      return null;
    case "recovery":
      if (!isStr(d.name) || !d.name || !isPosInt(d.chainId) || !isStr(d.recoverableAddress)) return "Bad recovery";
      if (!isInt(d.threshold) || d.threshold < 1 || typeof d.status !== "boolean") return "Bad threshold or status";
      if (!Array.isArray(d.participants) || !d.participants.every(isStr)) return "Bad participants";
      if (d.paymaster !== undefined && !isStr(d.paymaster)) return "Bad paymaster";
      return null;
    case "txrequest":
      if (d.type !== "transfer" && d.type !== "contract") return "Bad request type";
      if (!isPosInt(d.chainId)) return "Bad chain";
      if (d.args !== undefined && (typeof d.args !== "object" || d.args === null || !Object.values(d.args).every(isStr))) return "Bad args";
      if (d.coinDecimals !== undefined && !isInt(d.coinDecimals)) return "Bad decimals";
      return null;
    case "entitlement":
      if (!isStr(d.token) || !isStr(d.tokenHash) || !isInt(d.productId) || !isInt(d.domainId) || !isStr(d.status) || !isInt(d.createdAt)) return "Bad purchase code";
      if (d.productType !== "account" && d.productType !== "transactions") return "Bad product type";
      return null;
    default:
      return "Unknown share type";
  }
}

export function decodeShare(input: string): DecodeResult {
  const text = input.trim();
  if (text.startsWith("=== Cointrol Share v1 ===")) {
    return { ok: false, error: "LEGACY_FORMAT", message: "This is the older text format. Open it in the Gobha app, which shows a review screen before importing." };
  }
  let json: string | null;
  if (text.startsWith("{")) {
    if (text.length > MAX_DECOMPRESSED) return { ok: false, error: "TOO_LARGE" };
    json = text;
  } else if (text.startsWith(SHARE_PREFIX)) {
    const packed = text.slice(SHARE_PREFIX.length);
    if (packed.length > MAX_COMPRESSED) return { ok: false, error: "TOO_LARGE" };
    try { json = decompressFromEncodedURIComponent(packed); } catch { json = null; }
    if (!json) return { ok: false, error: "INVALID", message: "The code couldn't be decoded." };
    if (json.length > MAX_DECOMPRESSED) return { ok: false, error: "TOO_LARGE" };
  } else {
    return { ok: false, error: "NOT_A_SHARE" };
  }
  let p: any;
  try { p = JSON.parse(json); } catch { return { ok: false, error: "INVALID", message: "Not valid JSON." }; }
  const err = validate(p);
  if (err) return { ok: false, error: "INVALID", message: err };
  return { ok: true, payload: p };
}

// ---------- text checks ----------

const ZERO_WIDTH_OR_BIDI = /[​-‏‪-‮⁠-⁤⁦-⁩﻿]/;
export function hasHiddenOrMixed(s: string): boolean {
  if (ZERO_WIDTH_OR_BIDI.test(s)) return true;
  const scripts = new Set<string>();
  for (const ch of s) {
    if (/\p{Script=Latin}/u.test(ch)) scripts.add("Latin");
    else if (/\p{Script=Cyrillic}/u.test(ch)) scripts.add("Cyrillic");
    else if (/\p{Script=Greek}/u.test(ch)) scripts.add("Greek");
    else if (/\p{Script=Armenian}/u.test(ch)) scripts.add("Armenian");
    else if (/\p{Script=Cherokee}/u.test(ch)) scripts.add("Cherokee");
  }
  return scripts.size > 1 || isConfusableOnly(s);
}
// A symbol written entirely in Cyrillic/Greek look-alikes (e.g. "ЕТН") is also an impersonation trick.
function isConfusableOnly(s: string) {
  const letters = [...s].filter((ch) => /\p{L}/u.test(ch));
  return letters.length >= 2 && letters.every((ch) => CONFUSABLE.has(ch));
}
// Cyrillic and Greek letters that look like Latin ones.
const CONFUSABLE = new Set([..."АВЕКМНОРСТХЅІЈаеорсухѕіјԁԛԝΑΒΕΖΗΙΚΜΝΟΡΤΥΧο"]);

const PRESSURE = /\b(urgent|immediately|support|admin|verify|verification|refund|airdrop|claim|reward|suspend|locked|expire|act now|official)\b/i;
const LINK = /(https?:\/\/|www\.|\b[a-z0-9-]+\.(com|io|net|org|app|xyz|co)\b)/i;
const INSTRUCTION = /(ignore (all |any )?(previous|prior)|system prompt|you are now|disregard)/i;
const IMPERSONATION = /^(gobha|cointrol|support|admin|help ?desk|customer ?service|official|team)\b/i;

const WELL_KNOWN = ["USDC", "USDT", "DAI", "WETH", "WBTC", "ETH", "POL", "MATIC", "BNB", "AVAX", "XRP"];
const normSym = (s: string) => s.normalize("NFKC").toUpperCase().replace(/[₮]/g, "T").replace(/[^A-Z0-9]/g, "");

export function lookalikePairs(addrs: string[], min = 4): [string, string][] {
  const out: [string, string][] = [];
  const uniq = [...new Set(addrs.map((a) => a.toLowerCase()))];
  for (let i = 0; i < uniq.length; i++) for (let j = i + 1; j < uniq.length; j++) {
    const a = uniq[i].slice(2), b = uniq[j].slice(2);
    if (a.slice(0, min) === b.slice(0, min) && a.slice(-min) === b.slice(-min)) out.push([uniq[i], uniq[j]]);
  }
  return out;
}

const RISKY = /^(approve|increaseAllowance|permit|setApprovalForAll|transferFrom|safeTransferFrom|transferOwnership|upgradeTo.*|execute.*|multicall|delegate.*)$/;
const APPROVALS = new Set(["approve", "increaseAllowance", "permit", "setApprovalForAll"]);
const ANYTHING = /^(transferOwnership|upgradeTo.*|execute.*|multicall|delegatecall|renounceOwnership)$/;
const MAX_UINT = (2n ** 256n - 1n).toString();

// ---------- summary ----------

const chainName = (id: number) => chainById(id)?.name ?? `chain ${id}`;

export function summarise(p: any): string {
  const d = p.data;
  switch (p.t as ShareType) {
    case "contact":
    case "profile": {
      const ws = d.wallets ?? [];
      const nets = [...new Set(ws.map((w: any) => chainName(w.chainId)))];
      const label = p.t === "contact" ? "Contact" : "Profile";
      return `${label}: ${[d.name, d.surname].filter(Boolean).join(" ")}, ${ws.length} wallet${ws.length === 1 ? "" : "s"}${nets.length ? ` on ${nets.join(", ")}` : ""}`;
    }
    case "coin": return `Coin: ${d.symbol} (${d.name}) on ${chainName(d.chainId)}, ${d.decimals} decimals`;
    case "contract": return `Contract: ${d.name} on ${chainName(d.chainId)}${d.metadata?.abi ? `, ${d.metadata.abi.filter((x: any) => x.type === "function").length} functions` : ", no ABI"}`;
    case "recovery": return `Recovery set-up for ${d.name} on ${chainName(d.chainId)}: ${d.participants.length} participant${d.participants.length === 1 ? "" : "s"}, threshold ${d.threshold}`;
    case "txrequest": return d.type === "transfer"
      ? `Transaction request: send ${d.coinSymbol ?? "a coin"} on ${chainName(d.chainId)}`
      : `Transaction request: call ${d.functionName ?? "a function"} on ${d.contractName ?? "a contract"} (${chainName(d.chainId)})`;
    case "entitlement": return `Purchase code: ${d.productType === "account" ? "an account" : "transaction credits"}${d.falconLevel ? `, Falcon-${d.falconLevel}` : ""}`;
  }
}

/** The share's fields that may go to a model: purchase code, its hash and email removed (plan §6D.3, D32). */
export function fieldsForModel(p: any) {
  if (p.t === "entitlement") {
    const { token, tokenHash, email, paymentReference, purchaseId, ...rest } = p.data;
    return { t: p.t, data: rest };
  }
  return { t: p.t, data: p.data, meta: p.meta };
}

// ---------- findings ----------

export interface InspectOptions {
  onchain?: boolean;   // run RPC checks (default true)
  forPeer?: boolean;   // a call from another site: entitlement refused (§6D.4)
}

export interface InspectResult {
  ok: boolean;
  type?: ShareType;
  summary?: string;
  findings: Finding[];
  modelFields?: unknown;
  refused?: boolean;
}

const F = (code: string, level: Level, text: string, detail?: string): Finding => ({ code, level, text, ...(detail ? { detail } : {}) });

function verdictFinding(v: ChainVerdict, who: string): Finding | null {
  if (v.verdict === "OK") return null;
  const code = v.reason === "NOT_CREATED_ON_NETWORK" ? "WALLET_NOT_CREATED" : v.reason;
  const level: Level = v.verdict === "STOP" ? "STOP" : v.verdict === "CAUTION" ? "CAUTION" : "INFO";
  const msg: Record<string, string> = {
    WALLET_NOT_CREATED: `${who} isn't created on ${v.chainName} yet${v.createdOn ? ` (it exists on ${v.createdOn.join(", ")})` : ""}. Don't send to it on ${v.chainName}.`,
    NOT_A_WALLET: `${who} is a contract (${v.contractName}), not someone's wallet.`,
    TESTNET_MIXUP: `${who} is a Gobha account only on a different kind of network (test versus real).`,
    NOT_GOBHA_ACCOUNT: `${who} is a smart contract that isn't a Gobha account.`,
    ORDINARY_ADDRESS: `${who} looks like an ordinary address.`,
    NO_RECORD: `${who} has no record on ${v.chainName} yet.`,
    RPC_FAILURE: `Couldn't check ${who} on ${v.chainName}.`,
    UNSUPPORTED_NETWORK: `${who} is on a network Gobha doesn't support.`,
  };
  return F(code, level, msg[code] ?? `${who}: ${v.reason}`);
}

export async function inspectShare(input: string, opts: InspectOptions = {}): Promise<InspectResult> {
  const onchain = opts.onchain !== false;
  const dec = decodeShare(input);
  if (!dec.ok) {
    if (dec.error === "NOT_A_SHARE") return { ok: false, findings: [F("NOT_A_SHARE", "STOP", "This isn't a Gobha share. Gobha codes start with cointrol://share/v1/. A web address or other code dressed up as a Gobha code is a common trick.")] };
    if (dec.error === "TOO_LARGE") return { ok: false, findings: [F("TOO_LARGE", "STOP", "This share is larger than the app accepts, so the app would refuse it.")] };
    if (dec.error === "LEGACY_FORMAT") return { ok: false, findings: [F("LEGACY_FORMAT", "INFO", dec.message!)] };
    return { ok: false, findings: [F("INVALID", "STOP", `This share isn't valid (${dec.message}). The app would refuse it.`)] };
  }
  const p = dec.payload;
  const d = p.data;
  const type = p.t as ShareType;
  if (opts.forPeer && type === "entitlement") {
    return { ok: false, refused: true, type, findings: [F("REFUSED_FOR_PEER", "STOP", "Purchase-code shares can only be inspected on gobhawallet.com itself, so purchase codes are never passed between sites.")] };
  }
  const findings: Finding[] = [
    F("UNSIGNED_SOURCE", "INFO", "Anyone can make a share that says it's from Cointrol or Gobha. Trust it only as much as you trust the person who sent it, and the way it reached you."),
  ];

  // Text fields written by whoever made the share.
  const texts: string[] = [p.meta?.note, p.meta?.source, d.name, d.surname, d.symbol, d.contractName, d.coinSymbol,
    ...(d.wallets ?? []).map((w: any) => w.name)].filter(isStr);
  if (texts.some((t) => PRESSURE.test(t) || LINK.test(t) || INSTRUCTION.test(t))) {
    findings.push(F("NOTE_PRESSURE", "CAUTION", "The share's note or names use urgency or authority words, a link, or instructions. Real Gobha support never sends you shares to act on. Text inside a share is never followed."));
  }
  if (texts.some(hasHiddenOrMixed)) {
    findings.push(F("HIDDEN_CHARACTERS", "STOP", "A name or symbol contains hidden or look-alike characters, which are used to make one name look like another."));
  }

  // Chains mentioned.
  const chainIds = new Set<number>([d.chainId, ...(d.wallets ?? []).map((w: any) => w.chainId)].filter(isPosInt));
  for (const id of chainIds) {
    const c = chainById(id);
    if (!c) findings.push(F("UNSUPPORTED_CHAIN", "STOP", `Chain ${id} isn't a network Gobha supports.`));
    else if (c.testnet) findings.push(F("TESTNET", "INFO", `${c.name} is a test network: test coins have no value.`));
  }
  const supported = (id: number) => !!chainById(id);

  switch (type) {
    case "contact":
    case "profile": {
      const ws: any[] = d.wallets ?? [];
      findings.push(F("NAME_MATCH_NEW_ADDRESS", "INFO", "When you import this, if Gobha says it matches an existing contact by name but none of the addresses match, treat it as a possible impersonation. Confirm with the person another way (a call, in person) before merging."));
      const pairs = lookalikePairs(ws.map((w) => w.address));
      if (pairs.length) findings.push(F("LOOKALIKE_ADDRESSES", "STOP", "These addresses start and end the same but are different in the middle, a common trick. Compare every character.", pairs.map((x) => x.join(" vs ")).join("; ")));
      const perChain = new Map<number, Set<string>>();
      ws.forEach((w) => { const s = perChain.get(w.chainId) ?? new Set(); s.add(w.address.toLowerCase()); perChain.set(w.chainId, s); });
      if ([...perChain.values()].some((s) => s.size > 1)) findings.push(F("MANY_ADDRESSES", "CAUTION", "This lists more than one address on the same network. Which one does this person actually use?"));
      if (IMPERSONATION.test(d.name.trim())) findings.push(F("IMPERSONATION_NAME", "CAUTION", `The name "${d.name}" sounds official. Real support never sends you a contact to pay.`));
      if (onchain) {
        const checks = await Promise.all(ws.filter((w) => supported(w.chainId)).map(async (w) => {
          const r = await addressCheck(w.address, w.chainId);
          return verdictFinding(r.results[0], `${w.name ? `"${w.name}" ` : ""}${short(w.address)}`);
        }));
        findings.push(...checks.filter((x): x is Finding => !!x));
      }
      break;
    }
    case "coin": {
      if (String(d.type).toUpperCase() === "NATIVE") findings.push(F("NATIVE_REFUSED", "INFO", "Native coins are built into Gobha; the app refuses native-coin shares."));
      const c = chainById(d.chainId);
      const sym = normSym(d.symbol);
      if (c && WELL_KNOWN.includes(sym)) {
        const official = (c.tokens ?? []).find((t: any) => normSym(t.symbol) === sym);
        if (!official || official.address.toLowerCase() !== d.address.toLowerCase()) {
          findings.push(F("FAKE_WELL_KNOWN", "STOP", `This says it's ${d.symbol}, but it isn't the official ${d.symbol} contract on ${c.name}.`));
        }
      } else if (c && !knownToken(c, d.address)) {
        findings.push(F("UNKNOWN_TOKEN", "INFO", "This token isn't on our list of well-known tokens. Anyone can create a token with any name, and unexpected tokens are often bait."));
      }
      if (onchain && c) {
        const m = await readTokenMetadata(d.chainId, d.address).catch(() => null);
        if (m && !m.hasCode) findings.push(F("NO_CODE", "STOP", `There's no contract at this address on ${c.name}.`));
        else if (m && m.hasCode) {
          const diffs: string[] = [];
          if (m.decimals != null && m.decimals !== d.decimals) diffs.push(`decimals: share says ${d.decimals}, token says ${m.decimals}`);
          if (m.symbol != null && normSym(m.symbol) !== sym) diffs.push(`symbol: share says ${d.symbol}, token says ${m.symbol}`);
          if (m.name != null && m.name !== d.name && !m.name.toLowerCase().includes(d.name.toLowerCase())) diffs.push(`name: share says ${d.name}, token says ${m.name}`);
          if (diffs.length) findings.push(F("METADATA_MISMATCH", "STOP", "The share's details don't match what the token itself says. Wrong decimals make amounts display wrongly.", diffs.join("; ")));
        }
      }
      break;
    }
    case "contract": {
      const c = chainById(d.chainId);
      if (c) {
        const reg = knownContracts(c).get(d.address.toLowerCase());
        if (reg) findings.push(F("GOBHA_CONTRACT", "INFO", `This address is in Gobha's contract registry as ${reg}.`));
        const tok = knownToken(c, d.address);
        if (tok && normSym(d.name) !== normSym(tok.symbol) && !d.name.toUpperCase().includes(tok.symbol)) {
          findings.push(F("KNOWN_TOKEN_RENAMED", "STOP", `This address is the ${tok.symbol} token, but the share calls it "${d.name}".`));
        }
      }
      const abi: any[] | undefined = d.metadata?.abi;
      if (!abi || d.abiOmitted) findings.push(F("ABI_OMITTED", "INFO", "No ABI is included, so the app can't show what the contract's functions do."));
      else {
        const risky = abi.filter((x) => x.type === "function" && (RISKY.test(x.name ?? "") || x.stateMutability === "payable")).map((x) => x.name);
        if (risky.length) findings.push(F("RISKY_FUNCTIONS", "CAUTION", "This contract has functions that can hand over your tokens or control. Calling these can give someone else access to your tokens.", [...new Set(risky)].join(", ")));
      }
      const extra = Object.keys(d.metadata ?? {}).filter((k) => k !== "abi");
      if (extra.length) findings.push(F("EXTRA_METADATA", "CAUTION", "The share carries extra information besides the ABI. It's shown as data only and never followed.", extra.join(", ")));
      if (onchain && c) {
        const pr = await probe(d.chainId, getAddress(d.address));
        if (pr.ok && !pr.hasCode) findings.push(F("NO_CODE", "STOP", `There's no contract at this address on ${c.name}.`));
      }
      break;
    }
    case "recovery": {
      findings.push(F("TAKEOVER_RISK", "STOP", "The participants listed here would be able to move your account to a new key. Only use participants you control or trust completely."));
      if (d.threshold <= 1) findings.push(F("LOW_THRESHOLD", "STOP", "The threshold is 1: a single participant could take over the account."));
      const c = chainById(d.chainId);
      if (d.paymaster && c && !(c.transactionPaymasters ?? []).some((a: string) => a.toLowerCase() === d.paymaster.toLowerCase())) {
        findings.push(F("UNKNOWN_PAYMASTER", "CAUTION", "The paymaster in this share isn't one of Gobha's published paymasters."));
      }
      if (onchain && c) {
        const checks = await Promise.all(d.participants.filter((a: string) => isAddress(a)).map(async (a: string) => {
          const r = await addressCheck(a, d.chainId);
          const v = r.results[0];
          if (v.verdict === "OK") return null;
          const f = verdictFinding(v, `Participant ${short(a)}`);
          return f ? { ...f, code: "PARTICIPANT_CHECKS", detail: "A participant that doesn't exist on this network can't help you recover." } : null;
        }));
        findings.push(...checks.filter(Boolean) as Finding[]);
        if (d.recoverableAddress && isAddress(d.recoverableAddress) && isAddress(d.name)) {
          try {
            const recs = await client(d.chainId).readContract({
              address: getAddress(d.name),
              abi: [{ type: "function", name: "getRecoverables", stateMutability: "view", inputs: [], outputs: [{ type: "address[]" }] }] as const,
              functionName: "getRecoverables",
            });
            if (!(recs as readonly string[]).some((r) => r.toLowerCase() === d.recoverableAddress.toLowerCase())) {
              findings.push(F("FOREIGN_RECOVERABLE", "STOP", "The recovery contract in this share isn't linked to the account it names."));
            }
          } catch {
            findings.push(F("FOREIGN_RECOVERABLE", "STOP", "The account named in this share isn't a Gobha account on this network, so the recovery contract can't be linked to it."));
          }
        }
      }
      break;
    }
    case "txrequest": {
      const fn = d.functionName ?? (d.type === "transfer" ? "transfer" : "");
      const args: Record<string, string> = d.args ?? {};
      const vals = Object.values(args);
      if (APPROVALS.has(fn)) {
        const unlimited = vals.some((v) => v === MAX_UINT || /^0x[fF]{64}$/.test(v) || (/^\d+$/.test(v) && v.length >= 60)) || fn === "setApprovalForAll";
        findings.push(F("APPROVAL_REQUEST", "STOP", `This asks you to give someone permission to take your tokens, now or later${unlimited ? ", with no limit" : ""}.`));
      }
      if (ANYTHING.test(fn)) findings.push(F("OWNERSHIP_OR_UPGRADE", "STOP", `"${fn}" can hand over control of a contract or do almost anything. Don't sign it unless you know exactly why.`));
      if (d.payableValue && d.payableValue !== "0") findings.push(F("PAYABLE_VALUE", "CAUTION", `This also sends ${d.payableValue} of the network's own coin with the call.`));
      const c = chainById(d.chainId);
      const target = d.type === "transfer" ? d.coinAddress : d.contractAddress;
      if (c && target && isAddress(target)) {
        const tok = knownToken(c, target);
        const reg = knownContracts(c).get(target.toLowerCase());
        if (!tok && !reg && d.type === "contract") findings.push(F("UNKNOWN_CONTRACT", "CAUTION", "The contract isn't a well-known token or one of Gobha's contracts."));
        if (onchain) {
          const m = await readTokenMetadata(d.chainId, target).catch(() => null);
          const spoof: string[] = [];
          if (m?.hasCode && d.coinSymbol && m.symbol && normSym(m.symbol) !== normSym(d.coinSymbol)) spoof.push(`symbol shown ${d.coinSymbol}, real ${m.symbol}`);
          if (m?.hasCode && d.coinDecimals != null && m.decimals != null && m.decimals !== d.coinDecimals) spoof.push(`decimals shown ${d.coinDecimals}, real ${m.decimals}`);
          if (reg && d.contractName && !d.contractName.toLowerCase().includes(reg.toLowerCase().slice(0, 6))) spoof.push(`name shown "${d.contractName}", registry says ${reg}`);
          if (m && !m.hasCode) spoof.push("there's no contract at this address");
          if (spoof.length) findings.push(F("DISPLAY_SPOOF", "STOP", "The display details in this request don't match the chain. Check the real amount on the app's confirmation screen.", spoof.join("; ")));
        }
      }
      const recipient = args.to ?? args.recipient ?? args._to ?? args.spender ?? args.operator ?? (d.type === "transfer" ? args.address : undefined);
      if (onchain && c && recipient && isAddress(recipient)) {
        const r = await addressCheck(recipient, d.chainId);
        const v = r.results[0];
        const f = verdictFinding(v, `The recipient ${short(recipient)}`);
        findings.push(f ? { ...f, code: "RECIPIENT_CHECK" } : F("RECIPIENT_CHECK", "OK", `The recipient is a Gobha account on ${v.chainName}.`));
      }
      break;
    }
    case "entitlement": {
      findings.push(F("BEARER_CODE", "STOP", "This file contains a purchase code that anyone who has it can redeem. Only open it on your own devices, or give it to the person you bought it for. Gobha will never ask you for it."));
      findings.push(F("STATUS_SELF_REPORTED", "INFO", `The status in the file ("${d.status}") was written by whoever made it; it doesn't prove the code is unused.`));
      if (d.email) findings.push(F("PERSONAL_DATA", "INFO", "It contains an email address."));
      break;
    }
  }

  const order: Record<Level, number> = { STOP: 0, CAUTION: 1, OK: 2, INFO: 3 };
  findings.sort((a, b) => order[a.level] - order[b.level]);
  if (!findings.some((f) => f.level === "STOP" || f.level === "CAUTION")) {
    findings.push(F("NO_FINDINGS", "INFO", "These checks found no problems. That doesn't prove the share is safe; confirm with the person who sent it."));
  }
  return { ok: true, type, summary: summarise(p), findings, modelFields: fieldsForModel(p) };
}

function short(a: string) { return `${a.slice(0, 6)}…${a.slice(-4)}`; }
