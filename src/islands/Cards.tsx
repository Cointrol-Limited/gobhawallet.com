import { verdictText, type ChainVerdict } from "../lib/verdicts.ts";
import type { InspectResult, Finding } from "../lib/share.ts";

const ICON: Record<string, string> = { OK: "✓", STOP: "⛔", CAUTION: "⚠", UNKNOWN: "?", INFO: "ℹ" };
const CLS: Record<string, string> = { OK: "ok", STOP: "stop", CAUTION: "caution", UNKNOWN: "unknown", INFO: "info" };

export function VerdictCards({ address, results, checkedAt }: { address: string; results: ChainVerdict[]; checkedAt: string }) {
  return (
    <div aria-live="polite">
      <p className="small muted">
        Address <code>{address}</code>, checked {new Date(checkedAt).toLocaleString()} on public blockchain nodes.
      </p>
      {results.map((v) => (
        <div className={`verdict ${CLS[v.verdict]}`} key={v.chainId}>
          <span aria-hidden="true">{ICON[v.verdict]} </span>
          <span className="label">{v.verdict}</span>
          <strong>{v.chainName}</strong>
          <p>{verdictText(v)}</p>
        </div>
      ))}
      <p className="small">
        Before sending: agree the network with the person you're paying, check the whole address, and send a small test
        first. Crypto payments are final. <a href="/learn/same-address-different-networks/">Why the network matters →</a>
      </p>
    </div>
  );
}

export function FindingList({ findings }: { findings: Finding[] }) {
  return (
    <>
      {findings.map((f, i) => (
        <div className={`verdict ${CLS[f.level]}`} key={f.code + i}>
          <span aria-hidden="true">{ICON[f.level]} </span>
          <span className="label">{f.level}</span>
          <p>{f.text}</p>
          {f.detail && <p className="small mono">{f.detail}</p>}
        </div>
      ))}
    </>
  );
}

export function ShareCard({ result }: { result: InspectResult }) {
  return (
    <div aria-live="polite">
      {result.summary && <h3 style={{ marginTop: "0.5rem" }}>{result.summary}</h3>}
      <FindingList findings={result.findings} />
      <p className="small">
        Nothing was uploaded: the share was decoded in this page. Only addresses and network numbers were sent to public
        blockchain nodes for the checks. <a href="/learn/shared-files-and-qr-codes/">About shared files and QR codes →</a>
      </p>
    </div>
  );
}
