import { useRef, useState } from "react";
import networks from "../data/networks.json";
import { VerdictCards, ShareCard } from "./Cards.tsx";

// Search with smart shortcuts (plan §6C.1). Plain code; no AI.
//  - an address → address_check;  - a transaction hash → lookup_transaction;
//  - a cointrol://share/v1/ string or a dropped .json file → inspect_share;
//  - a network name → its /networks entry;  - anything else → Pagefind full-text search.

const ADDRESS_RE = /^0x[0-9a-fA-F]{40}$/;
const TXHASH_RE = /^0x[0-9a-fA-F]{64}$/;
const mainnets = networks.chains.filter((c) => !c.testnet);

type State =
  | { kind: "idle" }
  | { kind: "busy"; what: string }
  | { kind: "address"; data: any }
  | { kind: "tx"; data: any; unchecked?: string[]; all?: boolean }
  | { kind: "share"; data: any }
  | { kind: "network"; chain: (typeof networks.chains)[number] }
  | { kind: "search"; query: string; results: { url: string; title: string; excerpt: string }[]; unavailable?: boolean }
  | { kind: "error"; message: string };

let pagefind: any;
async function loadPagefind() {
  if (pagefind) return pagefind;
  // Built by `npm run build` (pagefind --site dist). Not present under `astro dev`.
  const url = "/pagefind/pagefind.js";
  pagefind = await import(/* @vite-ignore */ url);
  await pagefind.init?.();
  return pagefind;
}

export default function SearchBox({ autoFocus = false, initial = "" }: { autoFocus?: boolean; initial?: string }) {
  const [q, setQ] = useState(initial);
  const [chainId, setChainId] = useState<string>("all");
  const [state, setStateRaw] = useState<State>({ kind: "idle" });
  const [drag, setDrag] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const latest = useRef(0);

  // Each lookup gets its own setter, which stops working once a newer lookup or a clear
  // happens, so a slow reply can't bring results back.
  function begin() {
    const id = ++latest.current;
    return (s: State) => { if (id === latest.current) setStateRaw(s); };
  }
  function clearResults() { begin()({ kind: "idle" }); }

  async function run(raw: string) {
    const text = raw.trim();
    if (!text) { clearResults(); return; }
    const setState = begin();
    try {
      if (ADDRESS_RE.test(text)) {
        setState({ kind: "busy", what: "Checking the address on every network…" });
        const { addressCheck } = await import("../lib/chain.ts");
        const data = await addressCheck(text, chainId === "all" ? undefined : Number(chainId));
        setState({ kind: "address", data });
        return;
      }
      if (TXHASH_RE.test(text)) {
        setState({ kind: "busy", what: "Looking for the transaction…" });
        const chain = await import("../lib/chain.ts");
        const tx = chainId === "all" ? await chain.findTransaction(text) : await chain.lookupTransaction(Number(chainId), text);
        if (!tx.found) {
          const unchecked = "unchecked" in tx ? tx.unchecked : tx.reason === "RPC_FAILURE" ? [tx.chainName!] : [];
          setState({ kind: "tx", data: null, unchecked, all: chainId === "all" });
          return;
        }
        const recipients = [...new Set([tx.to, ...tx.transfers.map((t: any) => t.to)].filter(Boolean))] as string[];
        const checks = await Promise.all(recipients.map((r) => chain.addressCheck(r, tx.chainId)));
        setState({ kind: "tx", data: { tx, checks } });
        return;
      }
      if (text.startsWith("cointrol://") || text.startsWith("{") || text.startsWith("=== Cointrol Share")) {
        await inspect(text, setState);
        return;
      }
      const net = networks.chains.find((c) => c.name.toLowerCase() === text.toLowerCase() || c.slug === text.toLowerCase());
      if (net) { setState({ kind: "network", chain: net }); return; }

      setState({ kind: "busy", what: "Searching…" });
      try {
        const pf = await loadPagefind();
        const res = await pf.search(text);
        const results = await Promise.all(res.results.slice(0, 6).map(async (r: any) => {
          const d = await r.data();
          return { url: d.url, title: d.meta?.title ?? d.url, excerpt: d.excerpt };
        }));
        setState({ kind: "search", query: text, results });
      } catch {
        setState({ kind: "search", query: text, results: [], unavailable: true });
      }
    } catch (e: any) {
      setState({ kind: "error", message: e?.message ?? String(e) });
    }
  }

  async function inspect(text: string, setState: (s: State) => void) {
    setState({ kind: "busy", what: "Reading the share…" });
    const { inspectShare } = await import("../lib/share.ts");
    setState({ kind: "share", data: await inspectShare(text) });
  }

  async function onDrop(e: React.DragEvent) {
    e.preventDefault(); setDrag(false);
    const f = e.dataTransfer.files?.[0];
    if (!f) return;
    const setState = begin();
    if (f.size > 200_000) { setState({ kind: "error", message: "That file is larger than the app accepts." }); return; }
    await inspect(await f.text(), setState); // read in memory only; never uploaded
  }

  return (
    <div className="searchbox" onDragOver={(e) => { e.preventDefault(); setDrag(true); }} onDragLeave={() => setDrag(false)} onDrop={onDrop}>
      <form role="search" onSubmit={(e) => { e.preventDefault(); run(q); }} style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
        <label htmlFor="site-search" className="sr-only">Search, or paste an address to check it</label>
        <input
          id="site-search" ref={inputRef} type="search" value={q} autoFocus={autoFocus}
          placeholder="Search, or paste an address to check it"
          onChange={(e) => { setQ(e.target.value); if (!e.target.value.trim()) clearResults(); }}
          onPaste={(e) => { const t = e.clipboardData.getData("text"); if (ADDRESS_RE.test(t.trim()) || TXHASH_RE.test(t.trim()) || t.trim().startsWith("cointrol://")) { setTimeout(() => run(t), 0); } }}
          style={{ flex: "1 1 18rem", outline: drag ? "3px dashed var(--primary)" : undefined }}
          autoComplete="off" spellCheck={false}
        />
        <label className="sr-only" htmlFor="search-chain">Network</label>
        <select id="search-chain" value={chainId} onChange={(e) => setChainId(e.target.value)} title="Network for address checks">
          <option value="all">All networks</option>
          {mainnets.map((c) => <option key={c.chainId} value={c.chainId}>{c.name}</option>)}
        </select>
        <button className="btn" type="submit">Search</button>
        {state.kind !== "idle" && <button className="btn secondary" type="button" onClick={() => { clearResults(); setQ(""); }}>Clear</button>}
      </form>

      {state.kind !== "idle" && (
        <div className="card" style={{ marginTop: "0.75rem" }}>
          {state.kind === "busy" && <p role="status">{state.what}</p>}
          {state.kind === "error" && <p role="alert">Something went wrong: {state.message}</p>}
          {state.kind === "address" && <VerdictCards {...state.data} />}
          {state.kind === "share" && <ShareCard result={state.data} />}
          {state.kind === "network" && (
            <p><strong>{state.chain.name}</strong> (chain ID {state.chain.chainId}). <a href={`/networks/#${state.chain.slug}`}>See its contracts and limits →</a></p>
          )}
          {state.kind === "tx" && (state.data ? (
            <div aria-live="polite">
              <p>
                <strong>{({ confirmed: "Confirmed", failed: "Failed", mined: "Processed, result unavailable", pending: "Pending" } as Record<string, string>)[state.data.tx.status]}</strong> on {state.data.tx.chainName}
                {state.data.tx.block ? <> in block {state.data.tx.block}</> : null}.
                {state.data.tx.native && <> {state.data.tx.status === "confirmed" ? "Sent" : "Amount:"} {state.data.tx.native}.</>}
              </p>
              {state.data.tx.status === "mined" && (
                <p>It is no longer pending, but the network nodes we asked don't keep the result of older transactions. Check a block explorer to see whether it succeeded and which tokens moved.</p>
              )}
              {state.data.tx.transfers.length > 0 && (
                <ul>{state.data.tx.transfers.map((t: any, i: number) => (
                  <li key={i}>{t.amount} {t.symbol ?? "tokens"} to <code>{t.to}</code></li>
                ))}</ul>
              )}
              {state.data.checks.map((c: any) => <VerdictCards key={c.address} {...c} />)}
              <p className="small">If money went somewhere you didn't intend, see <a href="/learn/sent-to-wrong-network/">Sent to the wrong network</a>, or email info@cointrol.co.uk.</p>
            </div>
          ) : state.unchecked?.length ? (
            <div role="alert">
              <p><strong>We couldn't check {new Intl.ListFormat("en-GB").format(state.unchecked)}.</strong> The network nodes didn't answer, so the transaction may still be there. Try again in a minute, or use a block explorer.</p>
              {state.all && state.unchecked.length < mainnets.length && <p>It wasn't found on the other supported networks.</p>}
            </div>
          ) : <p>No transaction with that hash was found on {state.all ? "the supported networks" : "that network"}. Check you copied all of it, and which network it was sent on.</p>)}
          {state.kind === "search" && (
            <div aria-live="polite">
              {state.unavailable && <p className="small muted">Site search is available on the built site (<code>npm run build</code>), not in development mode.</p>}
              {!state.unavailable && state.results.length === 0 && <p>No pages matched “{state.query}”.</p>}
              <ul style={{ listStyle: "none", padding: 0 }}>
                {state.results.map((r) => (
                  <li key={r.url} style={{ margin: "0.75rem 0" }}>
                    <a href={r.url}><strong>{r.title}</strong></a>
                    <div className="small" dangerouslySetInnerHTML={{ __html: r.excerpt }} />
                  </li>
                ))}
              </ul>
              <p><a href={`/?ask&q=${encodeURIComponent(state.query)}`} data-gov-q={state.query}>Ask the Gov about this →</a></p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
