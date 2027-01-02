import product from "../data/product.json";
import networks from "../data/networks.json";

export { product, networks };

export const mainnets = networks.chains.filter((c) => !c.testnet);
export const testnets = networks.chains.filter((c) => c.testnet);
export const networkNames = mainnets.map((c) => c.name);

/** "A, B and C" */
export function listJoin(items: string[]): string {
  if (items.length <= 1) return items.join("");
  return items.slice(0, -1).join(", ") + " and " + items[items.length - 1];
}

export const nav = [
  { href: "/individuals/", label: "Individuals" },
  { href: "/business/", label: "Small business" },
  { href: "/enterprise/", label: "Enterprise" },
  { href: "/pricing/", label: "Pricing" },
  { href: "/learn/", label: "Learn" },
  { href: "/news/", label: "News" },
  { href: "/help/", label: "Help" },
];

export const sameAs = product.social.filter((s) => s.sameAs && s.url).map((s) => s.url as string);

export function organizationLd() {
  return {
    "@type": "Organization",
    "@id": `${product.siteUrl}/#org`,
    name: product.company.name,
    url: product.company.url,
    logo: `${product.siteUrl}/icon-512.png`,
    email: product.contact.email,
    identifier: { "@type": "PropertyValue", propertyID: "UK Companies House", value: product.company.number },
    sameAs,
  };
}

export function appLd() {
  const installUrls = [product.stores.googlePlay.url, product.stores.appStore.url].filter(Boolean);
  return {
    "@type": "MobileApplication",
    "@id": `${product.siteUrl}/#app`,
    name: product.name,
    description: product.canonicalDescription,
    applicationCategory: "FinanceApplication",
    operatingSystem: "iOS, iPadOS, Android",
    url: product.siteUrl,
    installUrl: installUrls,
    sameAs: installUrls,
    publisher: { "@id": `${product.siteUrl}/#org` },
    offers: {
      "@type": "Offer", name: "App download", price: "0", priceCurrency: "GBP", url: `${product.siteUrl}/pricing/`,
      description: "Downloading the app is free. Creating an account on a network is a separate, one-off purchase.",
    },
  };
}

export function explorerAddress(explorer: string, address: string) {
  return `${explorer.replace(/\/$/, "")}/address/${address}`;
}
