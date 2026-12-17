import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

test("stage provenance documentation note is quiet, visible, and keyboard addressable", () => {
  const css = readFileSync(new URL("./FrontierRecord.css", import.meta.url), "utf8");
  const jsx = readFileSync(new URL("./FrontierRecord.jsx", import.meta.url), "utf8");
  const rule = css.match(/\.stage-provenance-disclosure\s*\{([^}]*)\}/)?.[1] ?? "";

  assert.match(rule, /background:\s*transparent/);
  assert.match(rule, /border:\s*0/);
  assert.match(rule, /outline:\s*none/);
  assert.match(rule, /box-shadow:\s*none/);
  assert.match(rule, /font-size:\s*0\.75rem/);
  assert.match(rule, /padding:\s*0\.45rem 0\.75rem/);
  assert.match(rule, /margin:\s*0 auto 1\.25rem/);

  // The URL-targeted, programmatically focused, or focused-visible note
  // must never be rendered as an attention-grabbing rectangular callout.
  const focus = css.match(/\.stage-provenance-disclosure:is\(:target, :focus, :focus-visible\)\s*\{([^}]*)\}/)?.[1] ?? "";
  assert.match(focus, /background:\s*transparent/);
  assert.match(focus, /border:\s*0/);
  assert.match(focus, /outline:\s*none/);
  assert.match(focus, /box-shadow:\s*none/);
  assert.doesNotMatch(css, /\.stage-provenance-disclosure:focus-visible:not\(:target\)/);
  assert.doesNotMatch(css, /\.stage-provenance-disclosure:target\s*\{[^}]*border-top-color/);
  const linkFocus = css.match(/\.stage-provenance-disclosure a:focus-visible\s*\{([^}]*)\}/)?.[1] ?? "";
  assert.match(linkFocus, /outline:\s*2px solid var\(--accent\)/);
  assert.match(css, /@media \(max-width: 700px\)\s*\{\s*\.stage-provenance-disclosure \{ margin: 0 1rem 1\.25rem; \}/);

  assert.match(jsx, /id="stage-provenance-documentation"/);
  assert.match(jsx, /className="stage-provenance-disclosure"/);
  assert.match(jsx, /role="note"/);
  assert.match(jsx, /tabIndex="-1"/);
  assert.match(jsx, /underlying review and ratification documentation is not currently published/);
  assert.match(jsx, /to="\/documentation-requests\/"/);
  assert.doesNotMatch(jsx, /<details[^>]+stage-provenance-disclosure/);
});