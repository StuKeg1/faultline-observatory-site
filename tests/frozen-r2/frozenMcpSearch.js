// Test-only adapter: exercise the current MCP implementation with a frozen corpus.
import { readFileSync } from "node:fs";
const sourceUrl = new URL("../../src/data/mcpProjection.js", import.meta.url);
const frozenUrl = new URL("./corpus.js", import.meta.url);
const source = readFileSync(sourceUrl, "utf8").replace(/from "(\.\/[^"]+)"/g, (_, specifier) =>
  "from " + JSON.stringify(specifier === "./corpus.js" ? frozenUrl.href : new URL(specifier, sourceUrl).href));
export const { searchRecords: frozenSearchRecords } = await import("data:text/javascript;base64," + Buffer.from(source).toString("base64"));
