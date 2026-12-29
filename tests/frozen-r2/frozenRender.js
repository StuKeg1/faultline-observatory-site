// Test-only SSR instance; the production build never sees this plugin.
import { createServer } from "vite";
import { fileURLToPath } from "node:url";
import { resolve, dirname } from "node:path";
const canonical = fileURLToPath(new URL("../../src/data/corpus.js", import.meta.url));
const frozen = fileURLToPath(new URL("./corpus.js", import.meta.url));
export async function renderFrozenRecords(routes) {
  const server = await createServer({ server: { middlewareMode: true, watch: null }, appType: "custom", plugins: [{
    name: "r2-frozen-corpus-test-only", enforce: "pre",
    resolveId(id, importer) {
      if ((importer && id.startsWith(".") && resolve(dirname(importer.split("?")[0]), id) === canonical) || id === canonical || id === "/src/data/corpus.js") return frozen;
    }
  }] });
  try {
    const { render } = await server.ssrLoadModule("/src/entry-server.jsx");
    return Object.fromEntries(await Promise.all(routes.map(async route => [route, (await render(route)).html])));
  } finally { await server.close(); }
}
