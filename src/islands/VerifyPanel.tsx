import { useState } from "react";
import networks from "../data/networks.json";

// verify_contracts in the page: reads the code at each published address through a public RPC
// and compares its hash with the registry's published hash (plan §6A.3 step 4).
const mainnets = networks.chains.filter((c) => !c.testnet);

export default function VerifyPanel() {
  const [chainId, setChainId] = useState(8453);
  const [busy, setBusy] = useState(false);
  const [res, setRes] = useState<any>(null);
  const [err, setErr] = useState<string | null>(null);

  async function run() {
    setBusy(true); setErr(null); setRes(null);
    try {
      const [{ verifyContracts }, reg] = await Promise.all([
        import("../lib/chain.ts"),
        fetch("/contracts/index.json").then((r) => (r.ok ? r.json() : null)).catch(() => null),
      ]);
      const expected: Record<string, string> = {};
      for (const c of reg?.chains?.[String(chainId)]?.contracts ?? []) if (c.address && c.codeHash) expected[c.address.toLowerCase()] = c.codeHash;
      setRes(await verifyContracts(chainId, expected));
    } catch (e: any) { setErr(e?.message ?? String(e)); }
    setBusy(false);
  }

  const explorer = mainnets.find((c) => c.chainId === chainId)?.explorer;
  return (
    <div className="card">
      <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap", alignItems: "center" }}>
        <label htmlFor="verify-chain">Network</label>
        <select id="verify-chain" value={chainId} onChange={(e) => setChainId(Number(e.target.value))}>
          {mainnets.map((c) => <option key={c.chainId} value={c.chainId}>{c.name}</option>)}
        </select>
        <button className="btn" onClick={run} disabled={busy}>{busy ? "Checking…" : "Verify the contracts"}</button>
      </div>
      {err && <p role="alert">Couldn't check: {err}</p>}
      {res && (
        <div aria-live="polite" className="table-wrap">
          <p className="small muted">{res.chainName}, block {res.block.toLocaleString()}.</p>
          <table>
            <thead><tr><th>Contract</th><th>Address</th><th>Result</th></tr></thead>
            <tbody>
              {res.checks.map((c: any) => (
                <tr key={c.address + c.name}>
                  <td>{c.name}</td>
                  <td className="mono small"><a href={`${explorer}/address/${c.address}`}>{c.address.slice(0, 10)}…{c.address.slice(-6)}</a></td>
                  <td>{!c.hasCode ? "✗ no code" : c.match === true ? "✓ deployed, code matches the registry" : c.match === false ? "✗ code differs from the registry" : "✓ deployed"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
