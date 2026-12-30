import { useState } from "react";

// Reads every network's sponsored caps live from the Transaction Paymasters and compares them with the Terms.
export default function CapCheck() {
  const [busy, setBusy] = useState(false);
  const [rows, setRows] = useState<any[] | null>(null);
  const [err, setErr] = useState<string | null>(null);
  async function run() {
    setBusy(true); setErr(null);
    try {
      const { readSponsoredCaps, mainnets } = await import("../lib/chain.ts");
      const results = await Promise.all(mainnets.map((c) => readSponsoredCaps(c.chainId).catch((e) => ({ chainName: c.name, error: String(e?.shortMessage ?? e) }))));
      setRows(results);
    } catch (e: any) { setErr(e?.message ?? String(e)); }
    setBusy(false);
  }
  return (
    <div className="card" style={{ margin: "1rem 0" }}>
      <button className="btn" onClick={run} disabled={busy}>{busy ? "Reading the paymasters…" : "Check the caps on-chain"}</button>
      {err && <p role="alert">Couldn't check: {err}</p>}
      {rows && (
        <div className="table-wrap" aria-live="polite">
          <table>
            <thead><tr><th>Network</th><th>Falcon-512 (on-chain)</th><th>Falcon-1024 (on-chain)</th><th>Matches the Terms?</th><th>Block</th></tr></thead>
            <tbody>{rows.map((r) => r.error ? (
              <tr key={r.chainName}><td>{r.chainName}</td><td colSpan={4}>Couldn't read: {r.error}</td></tr>
            ) : (
              <tr key={r.chainId}>
                <td>{r.chainName}</td>
                {r.caps.map((c: any) => <td key={c.falconLevel}>{c.onChain}</td>)}
                <td>{r.caps.every((c: any) => c.matchesPublished) ? "✓ yes" : `✗ no (Terms: ${r.caps.map((c: any) => c.published).join(" / ")})`}</td>
                <td className="small">{r.asOfBlock.toLocaleString()}</td>
              </tr>
            ))}</tbody>
          </table>
        </div>
      )}
    </div>
  );
}
