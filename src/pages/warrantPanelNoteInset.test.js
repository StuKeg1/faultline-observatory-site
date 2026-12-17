import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

test("State Warrant direct explanatory notes are inset like labelled rows", () => {
  const css = readFileSync(new URL("./FrontierRecord.css", import.meta.url), "utf8");
  const jsx = readFileSync(new URL("./FrontierRecord.jsx", import.meta.url), "utf8");
  const row = css.match(/\.wp-row\s*\{([^}]*)\}/)?.[1] ?? "";
  const note = css.match(/\.warrant-panel > \.reading-note,\s*\.warrant-panel > \.assessment-editorial-rendering\s*\{([^}]*)\}/)?.[1] ?? "";
  assert.match(row, /padding:\s*0\.875rem 1\.25rem/);
  assert.match(note, /margin:\s*0/);
  assert.match(note, /padding:\s*0\.875rem 1\.25rem/);
  assert.match(note, /border-bottom:\s*1px solid var\(--rule-light\)/);
  assert.match(jsx, /function RecordCodeKey\(\{ text \}\)/);
  assert.match(jsx, /<p className="reading-note">\{explanations\.join\(" "\)\}<\/p>/);
  assert.match(jsx, /<RecordCodeKey text=\{JSON\.stringify\(record\)\} \/>/);
  assert.match(jsx, /<div className="warrant-panel" aria-label="State warrant">/);
});
