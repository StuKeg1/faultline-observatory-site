import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

test("Mutation Log alone expands beyond the prose column without clipping the rightmost value", () => {
  const css = readFileSync(new URL("./FrontierRecord.css", import.meta.url), "utf8").replace(/\/\*[\s\S]*?\*\//g, "");
  const jsx = readFileSync(new URL("./FrontierRecord.jsx", import.meta.url), "utf8").replace(/\/\*[\s\S]*?\*\//g, "");
  const rule = selector => css.match(new RegExp("(?:^|})\\s*" + selector + "\\s*\\{([^}]*)\\}"))?.[1] ?? "";
  assert.match(rule("#s-mutations"), /max-width:\s*min\(100%, 1160px\)/);
  assert.match(rule("\\.record-section-inner"), /max-width:\s*var\(--col\)/);
  assert.match(rule("\\.mutation-table-scroll"), /overflow-x:\s*auto/);
  assert.match(rule("\\.mutation-table"), /table-layout:\s*fixed/);
  assert.match(rule("\\.mutation-table"), /min-width:\s*920px/);
  for (const [column, width] of [[1, 8], [2, 12], [3, 24], [4, 28], [5, 28]]) {
    assert.match(rule(`\\.mutation-table th:nth-child\\(${column}\\)`), new RegExp(`width:\\s*${width}%`));
  }
  assert.match(css, /\.mutation-table th,\s*\.mutation-table td\s*\{[^}]*overflow-wrap:\s*anywhere/);
  assert.match(jsx, /<th>Current value<\/th>/);
  assert.match(jsx, /<td className="mut-to">\{m.to\}/);
  assert.match(jsx, /<details className="mutation-explanation">/);
});

test("Mutation Log headings and values have consistent inset on both edges", () => {
  const css = readFileSync(new URL("./FrontierRecord.css", import.meta.url), "utf8").replace(/\/\*[\s\S]*?\*\//g, "");
  const rule = selector => css.match(new RegExp("(?:^|})\\s*" + selector + "\\s*\\{([^}]*)\\}"))?.[1] ?? "";
  const heading = rule("\\.mutation-table th");
  const cell = rule("\\.mutation-table td");
  assert.match(heading, /padding:\s*0 0\.75rem 0\.875rem/);
  assert.match(cell, /padding:\s*0\.8rem 0\.75rem/);
  assert.doesNotMatch(css, /\.mutation-table th:not\(:last-child\).*padding-right/);
  assert.match(css, /\.mutation-table tbody tr:nth-child\(even\).*background/);
  assert.match(rule("\\.mutation-table-scroll"), /overflow-x:\s*auto/);
});
