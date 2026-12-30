import type { APIRoute } from "astro";
import product from "../data/product.json";
import networks from "../data/networks.json";

// llms.txt (plan §5.3): generated from the site's own data so it stays in step with the pages.
const pages = import.meta.glob(["./**/*.astro", "./**/*.mdx", "!./404.astro"], { eager: false });

export const GET: APIRoute = () => {
  const mainnets = networks.chains.filter((c) => !c.testnet).map((c) => `${c.name} (chain ID ${c.chainId})`);
  const urls = Object.keys(pages)
    .map((p) => p.replace(/^\.\//, "/").replace(/(index)?\.(astro|mdx)$/, "").replace(/([^/])$/, "$1/"))
    .sort();
  const stores = [product.stores.googlePlay.url, product.stores.appStore.url].filter(Boolean);
  const body = `# Gobha Wallet

> ${product.canonicalDescription}

- Maker: ${product.company.name} (UK company ${product.company.number}), ${product.company.url}
- Contact and security reports: ${product.contact.email}
- Networks: ${mainnets.join("; ")}
- Signatures: Falcon-512 (NIST level 1) and Falcon-1024 (NIST level 5), checked on-chain by the account contract (ERC-4337 smart accounts).
- Same account address on every supported network, but each network has its own account, created separately. Only send on a network where the recipient's account has been created.
- Self-custody: keys are created and kept on the user's devices. No seed phrase; recovery through recovery contracts (up to ${product.recovery.maxRecoveryContracts}, ${product.recovery.windowHours}-hour window).
- Install: ${stores.join(" ; ")}

## Machine-readable
- Contract registry with ABIs: ${product.siteUrl}/contracts/index.json
- Agent network manifest: ${product.siteUrl}/agents/agent-manifest.json

## Pages
${urls.map((u) => `- ${product.siteUrl}${u}`).join("\n")}
`;
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
};
