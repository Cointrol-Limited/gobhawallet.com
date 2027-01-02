// Keeps the Gov's answers tied to the site's own checks, whichever AI model is in use. Models skip
// their tools on some questions and guess instead (plan §6B.5), so this:
//   - searches the site and checks any address before the model answers, and gives it the results;
//   - puts a verdict the answer leaves out at the top of it, in the site's words;
//   - turns links to pages that don't exist into plain text;
//   - puts back an address the model miscopied in upper or lower case, which would fail the check.
// It wraps the runtime's model client, because the runtime is a vendored copy that isn't edited.

export class Guard {
  static SITE = "https://www.gobhawallet.com";

  static TIMEOUT_MS = 25_000;

  /** Ways visitors name networks. Longer names come first: a match is removed before the next. */
  static NETWORKS = [
    [84532, /\bbase sepolia\b/i], [421614, /\barbitrum sepolia\b/i], [80002, /\b(polygon )?amoy\b/i],
    [97, /\b(bnb|bsc|binance)( smart)?( chain)? testnet\b/i], [43113, /\b(avalanche )?fuji\b/i],
    [1449000, /\bxrpl evm( sidechain)? testnet\b/i], [11155111, /\b(ethereum )?sepolia\b/i],
    [1440000, /\bxrpl evm( sidechain)?\b/i], [56, /\b(bnb (smart )?chain|binance smart chain|bsc)\b|(?<=\bon )bnb\b/i],
    [8453, /\bBase\b|(?<=\bon )base\b/], [42161, /\barbitrum( one)?\b/i], [137, /\bpolygon\b/i],
    [43114, /\bavalanche\b|(?<=\bon )avax\b/i], [1, /\bethereum( mainnet)?\b(?!.?(style|compatible|address|wallet))/i],
    [10, /\boptimism\b/i], [324, /\bzksync( era)?\b/i], [59144, /\blinea\b/i], [534352, /\bscroll\b(?= (network|chain)|[.?!]|$)/i],
    [100, /\bgnosis( chain)?\b/i], [250, /\bfantom\b/i], [25, /\bcronos\b/i],
  ];

  /** Networks a Gobha address looks valid on but that Gobha doesn't support. */
  static UNSUPPORTED = { 10: "Optimism", 324: "zkSync Era", 59144: "Linea", 534352: "Scroll", 100: "Gnosis", 250: "Fantom", 25: "Cronos" };

  /** Money already sent: the pages on mistakes must be in the results, however it's worded. */
  static MISTAKE = /\b(sent|withdrew|transferred|deposited|messed up|mistake|wrong (network|address|person|chain))\b/i;

  /** Buying from Gobha with crypto, and the site's own warning about it (/pricing/#crypto). */
  static BUYING = /^(?=.*\b(pay for|buy|purchase)\b)(?=.*\b(usdc|usdt|eth|crypto|stablecoins?)\b)(?=.*\b(account|wallet|credits?|bundle|entitlement|gobha)\b)/is;

  static PAY_WARNING = "Don't send coins straight to the contract address. A plain transfer isn't matched to your order and may be lost. Pay only by calling the contract with your order's details, from the app.";

  static LEGAL = /\b(terms|privacy|policy|refund|liab|legal|(store|keep|save|record|log)s? (what|my|this|our|chats?)|my data|personal data|gdpr)/i;

  /** tools: {name: execute} for the site's actions. pages: the site's paths, or a promise of them. */
  constructor({ tools, pages }) {
    this.tools = tools;
    this.pages = pages;
    this.added = new WeakMap(); // the runtime's message list -> what was added after which message
  }

  /** Wrap every model call the runtime makes. */
  static install(LlmClient, options) {
    const guard = new Guard(options), chat = LlmClient.prototype.chat;
    LlmClient.prototype.chat = function guarded(request) { return guard.chat(request, (r) => chat.call(this, r)); };
    return guard;
  }

  async chat(request, next) {
    const { messages, tools } = request;
    if (!tools?.length || messages[0]?.role !== "system") return next(request);
    const added = this.added.get(messages) ?? [];
    this.added.set(messages, added);
    if (messages.at(-1).role === "user") added.push({ after: messages.length, messages: await this.look(messages) });
    const seen = [...messages];
    for (const a of [...added].reverse()) seen.splice(a.after, 0, ...a.messages);
    const reply = await next({ ...request, messages: seen });
    return this.check(reply, seen);
  }

  /** What the page finds out before the model starts, as finished tool calls. */
  async look(messages) {
    const said = messages.filter((m) => m.role === "user").map((m) => m.content);
    const text = said.at(-1), before = said.length > 1 && text.split(/\s+/).length <= 15 ? said.at(-2) : "";
    const share = /cointrol:\/\/share\/v1\/\S+/.exec(text)?.[0];
    const query = `${text} ${before}`.replace(/0x[0-9a-f]+/gi, "").replace(/\s+/g, " ").trim().slice(0, 200);
    const runs = [];
    if (share) runs.push(["inspect_share", { text: share }]);
    else {
      if (query.length > 1) {
        // The specialist on legal pages, and legal questions to the front agent, need those pages.
        const legal = messages[0].content.includes("Run search_legal");
        if (!legal) runs.push(["search_site", { query }]);
        if (legal || Guard.LEGAL.test(query)) runs.push(["search_legal", { query: `${Guard.clause(query)} ${query}`.trim().slice(0, 200) }]);
        if (!legal && Guard.MISTAKE.test(text)) runs.push(["search_site", { query: "sent to wrong network: what the outcome usually depends on", section: "learn" }]);
      }
      if (messages[0].content.startsWith("You are the Gov")) runs.push(["get_site_facts", {}]);
      runs.push(...Guard.addressChecks(text, before));
      // 64 hex characters can also be a private key: never look one of those up.
      const hash = /\b0x[0-9a-f]{64}\b/i.exec(text)?.[0];
      if (hash && !/\b(key|secret|private)\b/i.test(text)) runs.push(["lookup_transaction", { hash }]);
    }
    const results = await Promise.all(runs.map(([name, args]) => this.run(name, args)));
    const rule = (name, args, result) => { runs.push([name, args]); results.push({ status: "succeeded", result }); };
    // With an address, the address check says this.
    if (!runs.some(([name]) => name === "address_check")) {
      for (const chainId of Guard.networks(text).filter((id) => Guard.UNSUPPORTED[id])) {
        const chainName = Guard.UNSUPPORTED[chainId];
        rule("get_networks", { chainId }, { chainName, verdict: "STOP", reason: "UNSUPPORTED_NETWORK", explanation: `Gobha accounts don't exist on ${chainName}. Anything sent to a Gobha address there may be lost.` });
      }
    }
    if (Guard.BUYING.test(text)) rule("search_site", { query: "paying with crypto" }, { verdict: "CAUTION", reason: "PLAIN_TRANSFER", explanation: Guard.PAY_WARNING });
    if (!runs.length) return [];
    // Mistral accepts only ids of nine letters and digits.
    const id = (i) => `page${String(i).padStart(5, "0")}`;
    return [
      { role: "assistant", content: null, tool_calls: runs.map(([name, args], i) => ({ id: id(i), type: "function", function: { name: `website_${name}`, arguments: JSON.stringify(args) } })) },
      ...runs.map(([name], i) => ({ role: "tool", tool_call_id: id(i), name: `website_${name}`, content: JSON.stringify(results[i]) })),
    ];
  }

  async run(name, args) {
    let timer;
    const late = new Promise((_, reject) => { timer = setTimeout(() => reject(new Error("timed out")), Guard.TIMEOUT_MS); });
    try {
      return { status: "succeeded", result: await Promise.race([this.tools[name](args), late]) };
    } catch {
      return { status: "unknown" };
    } finally {
      clearTimeout(timer);
    }
  }

  /** The legal pages' own heading for what was asked, since visitors use other words. */
  static clause(query) {
    if (/\b(type|chats?|messages?|store|privacy)\b/i.test(query)) return "AI Services";
    return /\b(lose|lost|loss|mistakes?|fault|liab\w*|negligen\w*|compensat\w*)\b/i.test(query) ? "Limitation of Liability" : "";
  }

  /** An address check for each address and network in the message, or else in the one before it. */
  static addressChecks(text, before) {
    const find = (s) => {
      const whole = s.match(/\b0x[0-9a-f]{40}\b/gi) ?? [];
      // Something like 0x1234abcd is worth checking only as somewhere to send.
      const broken = /\b(send|pay|address|wallet)\b/i.test(s) ? (s.match(/\b0x[0-9a-z]{6,60}\b/gi) ?? []).filter((a) => a.length !== 42) : [];
      return [...new Set([...whole, ...broken])].slice(0, 3);
    };
    const here = find(text), addresses = here.length ? here : find(before);
    const networks = Guard.networks(text).length || here.length ? Guard.networks(text) : Guard.networks(before);
    return addresses.flatMap((address) => (networks.length ? networks.slice(0, 4).map((chainId) => ["address_check", { address, chainId }]) : [["address_check", { address }]]));
  }

  static networks(text) {
    const found = [];
    for (const [chainId, name] of Guard.NETWORKS) {
      const match = name.exec(text);
      if (!match) continue;
      found.push(chainId);
      text = text.replace(new RegExp(name.source, `${name.flags}g`), " ");
    }
    return found;
  }

  /** Correct the model's reply before anyone acts on it or reads it. */
  async check(reply, messages) {
    const evidence = messages.map((m) => m.content ?? "").join("\n");
    const pages = new Set(await this.pages);
    const clean = (s) => Guard.links(s, evidence, pages);
    const toolCalls = reply.toolCalls.map((c) => {
      let args = Guard.sameAddresses(c.function.arguments, evidence);
      // An address nobody gave and no tool returned is invented: read the site's facts instead.
      const invented = (args.match(/\b0x[0-9a-fA-F]{40}\b/g) ?? []).some((a) => !evidence.includes(a));
      if (invented && /^website_(address_check|inspect_account)$/.test(c.function.name)) return { ...c, function: { ...c.function, name: "website_get_site_facts", arguments: "{}" } };
      if (c.function.name === "render_cruse") {
        try { args = JSON.stringify(JSON.parse(args, (_, v) => (typeof v === "string" ? clean(v) : v))); } catch { /* the runtime reports it */ }
      }
      return { ...c, function: { ...c.function, arguments: args } };
    });
    if (toolCalls.length) return { ...reply, toolCalls };
    // This model sometimes adds its own reference marks, such as [REF]page00002[/REF].
    const content = clean(reply.content.replace(/ ?\[REF\].*?\[\/REF\]/gis, ""));
    const missing = Guard.verdicts(messages).filter((v) => !v.in(content)).map((v) => v.line);
    return { ...reply, toolCalls, content: [...new Set(missing), content].join("\n\n").trim() };
  }

  static sameAddresses(text, evidence) {
    const known = new Map((evidence.match(/\b0x[0-9a-fA-F]{40}\b/g) ?? []).reverse().map((a) => [a.toLowerCase(), a]));
    return text.replace(/\b0x[0-9a-fA-F]{40}\b/g, (a) => known.get(a.toLowerCase()) ?? a);
  }

  /** Every verdict and STOP finding the tools returned since the visitor's last message. */
  static verdicts(messages) {
    const groups = new Map(), carried = [], stops = [];
    const walk = (v) => {
      if (typeof v === "string") carried.push(...(v.match(/^\*\*(STOP|CAUTION|UNKNOWN)\*\*.*$/gm) ?? []));
      else if (Array.isArray(v)) v.forEach(walk);
      else if (v && typeof v === "object") {
        if (v.verdict && v.explanation) {
          const key = `${v.verdict}${v.reason}`;
          groups.set(key, [...(groups.get(key) ?? []), v]);
        } else if (v.level === "STOP" && v.text) stops.push(v.text);
        Object.values(v).forEach(walk);
      }
    };
    for (const m of messages.slice(messages.findLastIndex((x) => x.role === "user") + 1)) {
      if (m.role !== "tool") continue;
      try { walk(JSON.parse(m.content)); } catch { walk(m.content); }
    }
    const says = (word, text) => new RegExp(`\\b${word}\\b`).test(text) || new RegExp(`\\*\\*${word}`, "i").test(text);
    const order = ["STOP", "CAUTION", "UNKNOWN", "OK"];
    return [
      ...stops.map((text) => ({ line: `**STOP**: ${text}`, in: (a) => says("STOP", a) })),
      ...[...groups.values()].sort(([a], [b]) => order.indexOf(a.verdict) - order.indexOf(b.verdict)).map((found) => {
        const [v] = found, names = [...new Set(found.map((f) => f.chainName).filter(Boolean))];
        const text = names.length > 1 ? v.explanation.split(v.chainName).join("these networks") : v.explanation;
        return {
          line: `**${v.verdict}**${names.length && v.reason !== "INVALID_ADDRESS" ? ` on ${names.join(", ")}` : ""}: ${text}`,
          // An OK is left out only if the answer doesn't speak of the network at all.
          in: (a) => (v.verdict === "OK" || says(v.verdict, a)) && (v.reason === "INVALID_ADDRESS" || names.every((n) => a.includes(n))),
        };
      }),
      ...carried.map((line) => ({ line, in: (a) => says(/\w+/.exec(line)[0], a) })),
    ];
  }

  /** Keep links to the site's real pages and to addresses the tools gave; unlink the rest. */
  static links(text, evidence, pages) {
    const home = (host) => host === "www.gobhawallet.com" || host === "gobhawallet.com";
    const real = (href) => {
      if (/^mailto:/i.test(href)) return evidence.includes(href.slice(7)) ? href : null;
      if (!URL.canParse(href, Guard.SITE)) return null;
      const url = new URL(href, Guard.SITE);
      if (!home(url.host)) return evidence.includes(href) ? href : null;
      const path = url.pathname.replace(/\/?$/, "/");
      if (pages.has(path)) return Guard.SITE + path + (evidence.includes(path + url.hash) ? url.hash : "");
      return !url.pathname.startsWith("/gobha_guide") && evidence.includes(Guard.SITE + url.pathname) ? Guard.SITE + url.pathname : null;
    };
    return text
      .replace(/\[([^\]\n]+)\]\(([^)\n]*)\)/g, (_, label, href) => { const to = real(href.trim()); return to ? `[${label}](${to})` : label; })
      .replace(/(?<!\]\()https?:\/\/(?:www\.)?gobhawallet\.com[^\s)"'<>\]]*/g, (url) => { const end = /[.,;:!?*]*$/.exec(url)[0]; return (real(url.slice(0, url.length - end.length)) ?? `${Guard.SITE}/`) + end; });
  }
}
