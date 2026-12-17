import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

test("stage provenance is a single Assessment History footnote, not a page-ending notice", () => {
  const jsx = readFileSync(new URL("./FrontierRecord.jsx", import.meta.url), "utf8");
  const history = jsx.indexOf('id="s-assessment-history"');
  const historicalDate = jsx.indexOf("<HistoricalDateNote history={getAssessmentHistory(record)} />", history);
  const note = jsx.indexOf('id="stage-provenance-documentation"');
  const mutations = jsx.indexOf('id="s-mutations"');
  const citation = jsx.indexOf('id="cite-this-record"');
  const bodyClose = jsx.indexOf('</div>', citation);
  assert.ok(history >= 0 && historicalDate > history && note > historicalDate);
  assert.ok(note < mutations && mutations < citation && bodyClose > citation);
  assert.ok(jsx.indexOf('id="stage-provenance-documentation"', note + 1) < 0);
  assert.match(jsx.slice(historicalDate, mutations), /\{hasStageProvenance && \(\s*<p/);
  assert.match(jsx.slice(historicalDate, mutations), /className="narrative-context stage-provenance-note"/);
  assert.match(jsx.slice(historicalDate, mutations), /role="note"/);
  assert.match(jsx.slice(historicalDate, mutations), /tabIndex=\{-1\}/);
  assert.doesNotMatch(jsx, /className="stage-provenance-disclosure"/);
  assert.match(jsx, /aria-label="Note on unpublished review documents"/);
  assert.match(jsx, /href="#stage-provenance-documentation"/);
  assert.match(jsx, /Verification Stage review and ratification documents are not published here/);
  assert.match(jsx, /You may\{" "\}[\s\S]*<Link to="\/documentation-requests\/">request an inspection copy<\/Link>/);
});

test("stage footnote follows history typographic hierarchy without an attention-grabbing box", () => {
  const css = readFileSync(new URL("./FrontierRecord.css", import.meta.url), "utf8");
  const base = css.match(/\.narrative-context\s*\{([^}]*)\}/)?.[1] ?? "";
  const note = css.match(/\.stage-provenance-note\s*\{([^}]*)\}/)?.[1] ?? "";
  const target = css.match(/\.stage-provenance-note:is\(:target, :focus, :focus-visible\)\s*\{([^}]*)\}/)?.[1] ?? "";
  const link = css.match(/\.stage-provenance-note a:focus-visible\s*\{([^}]*)\}/)?.[1] ?? "";
  assert.match(base, /font-family:\s*var\(--serif\)/);
  assert.match(base, /font-style:\s*italic/);
  assert.match(base, /color:\s*var\(--ink-light\)/);
  assert.match(note, /scroll-margin-top:/);
  for (const rule of [note, target]) {
    assert.match(rule, /background:\s*transparent/);
    assert.match(rule, /border:\s*0/);
    assert.match(rule, /box-shadow:\s*none/);
    assert.match(rule, /outline:\s*none/);
  }
  assert.match(link, /outline:\s*2px solid var\(--accent\)/);
  assert.doesNotMatch(css, /\.stage-provenance-disclosure/);
});
