// The Gov: opens the assistant modal (src/components/GovModal.astro) and starts the agentic-web
// runtime inside it on first open. Replaces the old /assistant/ page mount (site.js), which was
// adapted from vendor/agentify-website/templates/site.js. Every Gobha action is a read, so there
// are no confirmation dialogs of our own; the runtime's dialogs open above this one.
//
// Opens by itself (plan §6C.2):
//   - on the first page of a visit, and on every load after that while it was left open: whether
//     it is open is kept per tab in sessionStorage (no cookies), so a refresh or a link followed
//     from a reply keeps it as it was;
//   - with ?ask in the address (the old /assistant/ redirects to /?ask), filling the box from &q=;
//   - not in a tab opened by a link in the Gov: those links carry ?gov=closed (owner, 2027-01-02);
//   - when an OpenRouter or Otari sign-in started in this tab comes back. The runtime finishes
//     the sign-in only inside boot(), and the provider returns to whichever page it began on.

import { Gateway } from "./gateway.js";
import { Guard } from "./guard.js";

export class Gov {
  static GREETING = "Hello! I'm the Gov. I can answer questions about Gobha Wallet from this site's pages, check an address before you pay on a network, explain a Gobha share someone sent you, and verify Gobha's contracts live on-chain. I never ask for keys or recovery details.";

  static NOTICE = "The Gov is an AI assistant. It can make mistakes, and it gives information, not financial advice. Never share keys or recovery details.";

  static UNAVAILABLE = "The Gov couldn't start. Reload the page to try again. Search and address checks (the box at the top of the page) still work.";

  /** "1" while the Gov is open, "0" once closed; missing on the first page of a visit. */
  static OPEN = "gov-open";

  /** Address parameter that keeps the Gov closed in a tab opened from one of its links. */
  static MARK = "gov";

  /** sessionStorage items the runtime's connect flows keep while a sign-in is away. */
  static PENDING = ["nsweb-openrouter-pending", "nsweb-otari-pending"];

  /** Copy of an OpenRouter sign-in in progress, so another tab at this address can finish it. */
  static SIGN_IN = "gov-openrouter-sign-in";

  /** The model an OpenRouter setup starts with: the one the network runs on (gobha_guide.hocon),
   * not the runtime's free one, which is often rate-limited. */
  static OPENROUTER_MODEL = "mistralai/mistral-small-3.2-24b-instruct";

  static PAID_NOTE = "It uses a paid model, charged to your OpenRouter credit.";

  static LOST_SIGN_IN = "⚠️ OpenRouter sent you back, but this page can't find the sign-in it belongs to, so no key was saved. Start and finish the sign-in in the same browser and at the same web address, within 10 minutes. To try again, select Connect with OpenRouter in ⚙ Settings.";

  static TOAST_MS = 6000;

  static booting = null;

  static engine = null;

  static init() {
    Gov.dialog = document.getElementById("gov");
    Gov.launcher = document.getElementById("ask-launcher");
    Gov.toast = document.getElementById("gov-toast");
    Gov.settings = document.getElementById("gov-settings");
    Gov.settingsToggle = document.getElementById("gov-settings-toggle");
    if (!Gov.dialog || !Gov.launcher) return;

    Gov.launcher.addEventListener("click", () => Gov.open());
    document.getElementById("gov-close")?.addEventListener("click", () => Gov.close());
    // The Gov opens non-modally (show(), not showModal()), so the page around it stays usable:
    // visitors can follow links and switch light/dark mode with it open (owner, 2026-12-17).
    // So a click outside doesn't close it, and Esc is handled here rather than natively.
    // The runtime's own dialogs stay modal and keep their usual behaviour.
    Gov.dialog.addEventListener("close", () => Gov.afterClose());
    document.addEventListener("keydown", (event) => {
      if (event.key !== "Escape" || !Gov.dialog.open || event.defaultPrevented) return;
      // An Esc meant for a modal dialog opened above the Gov (e.g. the runtime's) is its own.
      if (Gov.modalOpenAbove()) return;
      Gov.close();
    });
    Gov.settings?.addEventListener("toggle", () => Gov.syncExpanded());
    Gov.settingsToggle?.addEventListener("click", () => {
      Gov.settings.open = !Gov.settings.open;
      if (Gov.settings.open) Gov.settings.querySelector("summary")?.focus();
    });
    for (const chip of Gov.dialog.querySelectorAll(".gov-chip")) {
      chip.addEventListener("click", () => Gov.prefill(chip.dataset.q));
    }
    // Other parts of the site (home page questions, search results) open the Gov with a question.
    addEventListener("gov:open", (event) => Gov.open({ q: event.detail?.q }));
    document.addEventListener("click", (event) => {
      const link = event.target.closest?.("a[data-gov-q]");
      if (!link) return;
      event.preventDefault();
      Gov.open({ q: link.dataset.govQ });
    });

    // Before the link is followed by any route: click, middle click, long press or keyboard.
    for (const type of ["pointerdown", "click"]) {
      Gov.dialog.addEventListener(type, (event) => {
        const link = event.target.closest?.('a[target="_blank"]');
        if (link) link.href = Gov.closedHref(link.href, location.origin);
      }, true);
    }

    const params = new URLSearchParams(location.search);
    const returning = Gov.isSignInReply(params) || Gov.PENDING.some((item) => Gov.read(item));
    if (returning) {
      Gov.open({ expand: true });
    } else if (params.has("ask")) {
      const q = params.get("q");
      Gov.cleanAddress(params);
      Gov.open({ q });
    } else if (params.get(Gov.MARK) === "closed") {
      // The Gov is already open in the tab this link came from: stay closed here, without the toast.
      Gov.write(Gov.OPEN, "0");
      Gov.cleanAddress(params);
    } else if (Gov.read(Gov.OPEN) !== "0") {
      Gov.open();
    } else {
      // Left closed: point at the launcher again on this page.
      Gov.showToast();
    }
  }

  /** Show the modal and start the assistant if it isn't running yet. */
  static async open({ q = "", expand = false } = {}) {
    Gov.write(Gov.OPEN, "1");
    Gov.hideToast();
    if (!Gov.dialog.open) Gov.dialog.show();
    const engine = await Gov.boot();
    if (expand && Gov.settings) Gov.settings.open = true;
    if (q) Gov.prefill(q);
    else if (engine && !expand) document.getElementById("ns-input")?.focus();
  }

  static close() {
    if (Gov.dialog.open) Gov.dialog.close();
  }

  /** Whether another dialog is open as a modal (only the runtime's are). */
  static modalOpenAbove() {
    try { return Boolean(document.querySelector("dialog:modal")); } catch { return false; }
  }

  /** After any close: remember it, give focus back to the launcher and point at it. */
  static afterClose() {
    Gov.write(Gov.OPEN, "0");
    Gov.launcher.focus();
    Gov.showToast();
  }

  static showToast() {
    if (!Gov.toast) return;
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = "Click here if you need me again";
    button.addEventListener("click", () => Gov.open());
    Gov.toast.replaceChildren(button);
    Gov.toast.classList.add("show");
    clearTimeout(Gov.toastTimer);
    Gov.toastTimer = setTimeout(Gov.hideToast, Gov.TOAST_MS);
  }

  static hideToast() {
    if (!Gov.toast) return;
    clearTimeout(Gov.toastTimer);
    Gov.toast.classList.remove("show");
    Gov.toast.replaceChildren();
  }

  /** The settings panel takes space from the chat while open; the modal itself keeps its size.
   * The header button says what it will do next, so closing the panel is obvious. */
  static syncExpanded() {
    const open = Boolean(Gov.settings?.open);
    Gov.dialog.classList.toggle("is-expanded", open);
    Gov.settingsToggle?.setAttribute("aria-expanded", String(open));
    const label = document.getElementById("gov-settings-label");
    if (label) label.textContent = open ? " Hide settings" : " Settings";
  }

  /** Start the runtime once. Returns the engine, or null when it can't start. */
  static boot() {
    if (!Gov.booting) Gov.booting = Gov.start();
    return Gov.booting;
  }

  static async start() {
    const status = document.getElementById("gov-status");
    const siteBase = new URL("./", import.meta.url).href;
    Gov.dialog.classList.add("is-loading");
    try {
      const { boot } = await import("./runtime/index.js");
      await Gov.prepareOpenRouter();
      const lostSignIn = Gov.recoverSignIn();
      await Gov.repairSetup();
      await Gov.guard(siteBase);
      const booted = await boot("#agent-app", {
        originUrl: siteBase,
        sandboxWorkerUrl: new URL("runtime/sandbox-worker.js", siteBase).href,
      });
      Gov.engine = booted.engine;
      Gov.defaultConsent = booted.engine.onConsent;
      booted.engine.onConsent = Gov.consent;
      if (status) status.textContent = Gov.NOTICE;
      Gov.greet();
      Gov.describeOpenRouter();
      if (lostSignIn) Gov.say(Gov.LOST_SIGN_IN);
      Gov.useGateway(booted.engine);
      // The runtime may have opened the settings (no key yet, or a sign-in result to show).
      Gov.syncExpanded();
      Gov.dialog.classList.add("is-ready");
      return booted.engine;
    } catch (error) {
      if (status) status.textContent = Gov.UNAVAILABLE;
      Gov.dialog.classList.add("is-failed");
      console.error("The Gov couldn't start", error);
      return null;
    } finally {
      Gov.dialog.classList.remove("is-loading");
    }
  }

  /** Prepare for the site-funded AI service. Installed even with the visitor's own key in use, since
   * they can delete it and go back to ours; only then is its status worth asking for. */
  static async useGateway(engine) {
    const router = engine.top?.manifest?.llm_router;
    if (!router?.publisher_funded) return;
    const gateway = Gateway.install(router.base_url);
    if (!engine.publisherFundedLLM) return;
    const notice = await gateway.notice();
    if (notice) Gov.say(notice);
  }

  /** Have the page look things up before the model answers, and check what it says (guard.js). */
  static async guard(siteBase) {
    const { LlmClient } = await import("./runtime/llm.js");
    const { registerActions } = await import("./site-actions.js");
    const tools = {};
    await registerActions({ register: (action) => { tools[action.name] = action.execute; } });
    const pages = fetch(new URL("site-index.json", siteBase)).then((r) => r.json()).then((index) => index.map((s) => s.url)).catch(() => []);
    Guard.install(LlmClient, { tools, pages });
  }

  /** Whether the address is a provider's reply to a sign-in. */
  static isSignInReply(params) {
    return Boolean(params.get("code") && params.get("state"));
  }

  /** Set our default model for OpenRouter and keep a copy of each sign-in. Done from here because
   * the runtime is a vendored copy that isn't edited. */
  static async prepareOpenRouter() {
    const { OpenRouterConnect } = await import("./runtime/openrouter-connect.js");
    const { API_KEY_PROVIDERS } = await import("./runtime/ui.js");
    OpenRouterConnect.MODEL = Gov.OPENROUTER_MODEL;
    const provider = API_KEY_PROVIDERS.find((p) => p.name === OpenRouterConnect.NAME);
    if (provider) Object.assign(provider, { model: Gov.OPENROUTER_MODEL, accessNote: "Uses your credit" });

    const start = OpenRouterConnect.start;
    OpenRouterConnect.start = async (label) => {
      await start(label);
      try { localStorage.setItem(Gov.SIGN_IN, sessionStorage.getItem(OpenRouterConnect.PENDING_ITEM)); } catch {}
    };
    const finish = OpenRouterConnect.finish;
    OpenRouterConnect.finish = async () => {
      const result = await finish();
      if (result?.status === "connected") {
        result.message = `Connected to OpenRouter. Your new key is saved in this browser for this site, so there's nothing else to save. It uses ${Gov.OPENROUTER_MODEL}, charged to your OpenRouter credit. To see or revoke the key, use Manage this key on OpenRouter in ⚙ Settings.`;
      }
      return result;
    };
  }

  /** The runtime finishes a sign-in only in the tab that started it. If the reply came back in
   * another tab (from an emailed sign-in link, say), hand that tab the matching copy; the runtime
   * still checks state and age. Returns true when there's a reply that nothing here can finish. */
  static recoverSignIn() {
    const params = new URLSearchParams(location.search);
    if (!Gov.isSignInReply(params)) return false;
    const [openRouter] = Gov.PENDING;
    let copy = null;
    try {
      copy = localStorage.getItem(Gov.SIGN_IN);
      if (copy && JSON.parse(copy)?.state === params.get("state")) {
        localStorage.removeItem(Gov.SIGN_IN);
        Gov.write(openRouter, copy);
      }
    } catch {}
    if (Gov.PENDING.some((item) => Gov.read(item))) return false;
    params.delete("code");
    params.delete("state");
    const qs = params.toString();
    try { history.replaceState(null, "", location.pathname + (qs ? `?${qs}` : "") + location.hash); } catch {}
    return true;
  }

  /** The settings panel says Connect uses a free model; ours is paid. */
  static describeOpenRouter() {
    for (const hint of Gov.dialog.querySelectorAll(".ns-hint")) {
      if (hint.textContent.startsWith("Connect with OpenRouter:")) {
        hint.textContent = `Connect with OpenRouter: sign in and approve a key for this site, with nothing to copy. ${Gov.PAID_NOTE}`;
      }
    }
  }

  /** Add a message from the Gov to the chat. */
  static say(text) {
    const bubble = document.createElement("div");
    bubble.className = "ns-msg bot";
    bubble.textContent = text;
    document.getElementById("ns-msgs")?.append(bubble);
  }

  /** A key saved with another provider's URL (an OpenRouter key with OpenAI's, say) can never work,
   * and the settings form keeps the wrong URL when the key is pasted again. Put back the URL and
   * model of the provider the key belongs to. Custom URLs are left alone. */
  static async repairSetup() {
    try {
      const byok = await import("./runtime/byok.js");
      const { API_KEY_PROVIDERS, providerForApiKey } = await import("./runtime/ui.js");
      const { key, router } = byok.loadTabByokSetup();
      const owner = providerForApiKey(key);
      const same = (a, b) => a.replace(/\/+$/, "") === b.replace(/\/+$/, "");
      if (!owner || same(owner.router, router)) return;
      if (!API_KEY_PROVIDERS.some((p) => same(p.router, router))) return;
      const saved = byok.loadByokStore().profiles.find((p) => p.key === key);
      const { profile } = byok.upsertByokProfile(
        { id: saved?.id, name: owner.name, key, router: owner.router, model: owner.model }, { select: true });
      byok.saveTabByokSetup(profile);
    } catch (error) {
      console.warn("Couldn't check the saved AI setup", error);
    }
  }

  /** The chat's first bot message replaces the welcome line, so the intro isn't said twice. */
  static greet() {
    const first = document.querySelector("#ns-msgs .ns-msg.bot");
    if (first) first.textContent = Gov.GREETING;
  }

  /** Fill the chat box with a question. Never sends by itself. */
  static async prefill(q) {
    if (!q) return;
    await Gov.boot();
    const input = document.getElementById("ns-input");
    if (!input) return;
    input.value = String(q).slice(0, 500);
    input.dispatchEvent(new Event("input", { bubbles: true }));
    input.focus();
  }

  /** A link's address with the mark that keeps the Gov closed there. Other sites' links, and links
   * that ask for the Gov, are returned as they are. */
  static closedHref(href, origin) {
    let url;
    try { url = new URL(href); } catch { return href; }
    if (url.origin !== origin || url.searchParams.has("ask")) return href;
    url.searchParams.set(Gov.MARK, "closed");
    return url.href;
  }

  /** Drop the Gov's own parameters from the address, so a reload doesn't reopen and refill the box. */
  static cleanAddress(params) {
    params.delete("ask");
    params.delete("q");
    params.delete(Gov.MARK);
    const qs = params.toString();
    try { history.replaceState(null, "", location.pathname + (qs ? `?${qs}` : "") + location.hash); } catch {}
  }

  static async consent(info) {
    const answer = Gov.defaultConsent(info);
    const cards = document.querySelectorAll("#ns-msgs .ns-consent");
    const card = cards[cards.length - 1];
    const title = card ? card.querySelector(".ns-consent-title") : null;
    if (title) {
      card.setAttribute("role", "group");
      card.setAttribute("aria-label", title.textContent);
      title.tabIndex = -1;
      title.focus();
    }
    const decision = await answer;
    if (document.activeElement === document.body || document.activeElement === null) {
      document.getElementById("ns-input")?.focus();
    }
    return decision;
  }

  static read(item) {
    try { return sessionStorage.getItem(item); } catch { return null; }
  }

  static write(item, value) {
    try { sessionStorage.setItem(item, value); } catch {}
  }
}

if (typeof window !== "undefined") {
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", Gov.init);
  else Gov.init();
}
