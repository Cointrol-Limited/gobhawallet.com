#!/usr/bin/env node
// Bundles the agent actions (src/agents/*.entry.ts) into self-contained ES modules that the
// agentic-web runtime loads: public/agents/site-actions.js and public/agents/bridge/bridge-actions.js.
import { build } from "vite";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const targets = [
  { entry: "src/agents/site-actions.entry.ts", outDir: "public/agents", fileName: "site-actions" },
  { entry: "src/agents/bridge-actions.entry.ts", outDir: "public/agents/bridge", fileName: "bridge-actions" },
];
for (const t of targets) {
  await build({
    root,
    configFile: false,
    publicDir: false,
    logLevel: "warn",
    tsconfig: fileURLToPath(new URL("../tsconfig.json", import.meta.url)),
    resolve: { tsconfigPaths: false },
    build: {
      outDir: t.outDir,
      emptyOutDir: false,
      minify: true,
      sourcemap: false,
      target: "es2022",
      lib: { entry: t.entry, formats: ["es"], fileName: () => `${t.fileName}.js` },
      rolldownOptions: { output: { codeSplitting: false } },
    },
  });
  console.log(`built ${t.outDir}/${t.fileName}.js`);
}
