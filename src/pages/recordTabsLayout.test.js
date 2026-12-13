import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

test("record-section tabs scroll horizontally without creating a vertical scrollbar", () => {
  const css = readFileSync(new URL("./FrontierRecord.css", import.meta.url), "utf8");
  const jsx = readFileSync(new URL("./FrontierRecord.jsx", import.meta.url), "utf8");
  const rule = css.match(/\.record-tabs\s*\{([^}]*)\}/)?.[1] ?? "";
  assert.match(rule, /overflow-x:\s*auto\s*;/);
  assert.match(rule, /overflow-y:\s*hidden\s*;/);
  assert.match(rule, /position:\s*sticky\s*;/);
  assert.match(jsx, /<nav className="record-tabs" role="tablist"/);
  assert.match(jsx, /onClick=\{\(\) => scrollTo\(s\.id\)\}/);
});
