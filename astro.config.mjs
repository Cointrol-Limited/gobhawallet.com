// @ts-check
import { defineConfig } from "astro/config";
import react from "@astrojs/react";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import { fileURLToPath } from "node:url";

export default defineConfig({
  site: "https://www.gobhawallet.com",
  trailingSlash: "ignore",
  build: { format: "directory" },
  integrations: [
    react(),
    mdx(),
    sitemap({
      // The assistant page is an app shell; keep it out of the sitemap.
      filter: (page) => !page.includes("/assistant"),
    }),
  ],
  server: { port: 4321, host: "127.0.0.1" },
  vite: {
    // The parent folder (~/Documents) has an Expo tsconfig.json that Vite's tsconfig-paths
    // lookup walks into from node_modules. Pin the site's own tsconfig; no path aliases are used.
    resolve: { tsconfigPaths: false },
    tsconfig: fileURLToPath(new URL("./tsconfig.json", import.meta.url)),
  },
});
