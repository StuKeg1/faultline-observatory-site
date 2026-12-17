import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

test("stage provenance documentation note is quiet, visible, and keyboard addressable", () => {
  const css = readFileSync(new URL("./FrontierRecord.css", import.meta.url), "utf8");
  const jsx = readFileSync(new URL("./FrontierRecord.jsx", import.meta.url), "utf8");
  const rule = css.match(/\.stage-provenance-disclosure\s*\{([^}]*)\}/)?.[1] ?? "";

  assert.match(rule, /background:\s*transparent/);
  assert.match(rule, /border-top:\s*1px solid var\(--rule-light\)/);
  assert.doesNotMatch(rule, /border-left:/);
  assert.match(rule, /font-size:\s*0\.75rem/);
  assert.match(rule, /padding:\s*0\.65rem 0/);
  assert.match(rule, /margin:\s*0 auto 1\.5rem/);
  const target = css.match(/\.stage-provenance-disclosure:target\s*\{([^}]*)\}/)?.[1] ?? "";
  assert.match(target, /border-top-color:\s*var\(--rule\)/);
  assert.doesNotMatch(target, /outline\s*:|background\s*:|box-shadow\s*:/);
  assert.doesNotMatch(css, /\.stage-provenance-disclosure:target,\s*\.stage-provenance-disclosure:focus/);
  const keyboard = css.match(/\.stage-provenance-disclosure:focus-visible:not\(:target\)\s*\{([^}]*)\}/)?.[1] ?? "";
  assert.match(keyboard, /outline:\s*2px solid var\(--accent\)/);
  assert.match(css, /@media \(max-width: 700px\)\s*\{\s*\.stage-provenance-disclosure \{ margin: 0 1rem 1\.5rem; \}/);

  assert.match(jsx, /id="stage-provenance-documentation"/);
  assert.match(jsx, /className="stage-provenance-disclosure"/);
  assert.match(jsx, /role="note"/);
  assert.match(jsx, /tabIndex="-1"/);
  assert.match(jsx, /underlying review and ratification documentation is not currently published/);
  assert.match(jsx, /to="\/documentation-requests\/"/);
  assert.doesNotMatch(jsx, /<details[^>]+stage-provenance-disclosure/);
});