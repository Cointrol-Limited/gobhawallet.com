// The page's side of Gobha's inference gateway (ai.gobhawallet.com): solves its proof of work,
// asks whether site-funded chat is available and sends the contact form. Requests to any other AI
// provider are left alone.

export class Gateway {
  static BATCH = 256;

  constructor(base, fetcher) {
    this.base = base.replace(/\/+$/, "");
    this.fetch = fetcher;
    this.proof = null;
  }

  /** Add the proof of work to the runtime's calls to the gateway. Done by wrapping fetch because the
   * runtime is a vendored copy that isn't edited. */
  static install(base, scope = globalThis) {
    const gateway = new Gateway(base, scope.fetch.bind(scope));
    const chat = `${gateway.base}/chat/completions`;
    scope.fetch = (input, init) => (input === chat ? gateway.post(chat, init) : gateway.fetch(input, init));
    return gateway;
  }

  /** Send the contact form's fields. The gateway emails them to us and keeps no copy. */
  static contact(endpoint, fields) {
    const gateway = new Gateway(new URL("/v1", endpoint).href, fetch.bind(globalThis));
    return gateway.post(endpoint, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(fields) });
  }

  /** Send a request with proof of work. */
  async post(url, init) {
    const send = async () => this.fetch(url, { ...init, headers: { ...init.headers, "X-Gobha-Work": await this.work() } });
    const response = await send();
    // The gateway restarted, or the visitor's address changed: solve a new challenge, once.
    if (response.headers.get("X-Gobha-Reason") !== "work_required") return response;
    this.proof = null;
    return send();
  }

  /** A proof that's still valid; calls made together share one. */
  async work() {
    const current = await this.proof?.catch(() => null);
    if (current && current.renewAt > Date.now()) return current.text;
    if (!this.solving) {
      this.solving = this.proof = this.solve();
      this.solving.catch(() => {}).finally(() => { this.solving = null; });
    }
    return (await this.solving).text;
  }

  async solve() {
    const asked = Date.now();
    const response = await this.fetch(`${this.base}/challenge`, { cache: "no-store" });
    if (!response.ok) throw new Error(await response.text());
    const { challenge, bits, lifetime } = await response.json();
    const encoder = new TextEncoder();
    for (let first = 0; ; first += Gateway.BATCH) {
      const tries = Array.from({ length: Gateway.BATCH }, (_, i) => `${challenge}.${first + i}`);
      const hashes = await Promise.all(tries.map((t) => crypto.subtle.digest("SHA-256", encoder.encode(t))));
      const found = hashes.findIndex((h) => new DataView(h).getUint32(0) >>> (32 - bits) === 0);
      if (found >= 0) return { text: tries[found], renewAt: asked + lifetime * 0.9 };
    }
  }

  /** What to tell the visitor before they type, or null when there's nothing to say. */
  async notice() {
    const ownKey = "Search and address checks still work, and you can chat now with your own AI key in ⚙ Settings.";
    let status;
    try {
      const response = await this.fetch(`${this.base}/status`, { cache: "no-store", signal: AbortSignal.timeout(8000) });
      if (!response.ok) throw new Error(String(response.status));
      status = await response.json();
    } catch {
      return `The site's free AI service can't be reached right now. ${ownKey}`;
    }
    if (status.available) {
      return status.reason === "budget_low" ? "The site's free AI allowance is running low, so chat may pause before the end of the month." : null;
    }
    const date = new Date(status.resumes).toLocaleDateString("en-GB", { day: "numeric", month: "long", timeZone: "UTC" });
    return `The site's free AI allowance is used up for now. It starts again at 00:00 UTC on ${date}. ${ownKey}`;
  }
}
