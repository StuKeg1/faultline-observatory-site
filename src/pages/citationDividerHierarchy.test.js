import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

test("the citation utility has one divider from Evidence Sources and no duplicate rule", () => {
  const css = readFileSync(new URL("./FrontierRecord.css", import.meta.url), "utf8");
  const citation = readFileSync(new URL("../components/RecordCitation.css", import.meta.url), "utf8");
  const jsx = readFileSync(new URL("./FrontierRecord.jsx", import.meta.url), "utf8");

  const section = css.match(/\.record-section-inner\s*\{([^}]*)\}/)?.[1] ?? "";
  assert.match(section, /border-bottom:\s*1px solid var\(--rule\)/);
  assert.match(jsx, /id="s-evidence"[\s\S]*?id="cite-this-record"/);
  assert.match(jsx, /className="record-section-inner record-citation-zone"/);

  const zone = css.match(/\.record-citation-zone\s*\{([^}]*)\}/)?.[1] ?? "";
  const collapsedCitation = css.match(/\.record-citation-zone:has\(> \.record-citation:not\(\[open\]\)\)\s*\{([^}]*)\}/)?.[1] ?? "";
  assert.match(collapsedCitation, /padding-top:\s*0\.625rem/);
  assert.match(collapsedCitation, /padding-bottom:\s*1rem/);
  const override = css.match(/\.record-citation-zone \.record-citation\s*\{([^}]*)\}/)?.[1] ?? "";
  assert.match(override, /border-top:\s*0/);
  assert.match(override, /margin-top:\s*0/);
  const collapsedEvidence = css.match(/#s-evidence:has\(> \.evidence-sources:not\(\[open\]\)\)\s*\{([^}]*)\}/)?.[1] ?? "";
  assert.match(collapsedEvidence, /padding-top:\s*1rem/);
  assert.match(collapsedEvidence, /padding-bottom:\s*0\.75rem/);
  const collapsedHeading = css.match(/#s-evidence:has\(> \.evidence-sources:not\(\[open\]\)\) > \.rs-header\s*\{([^}]*)\}/)?.[1] ?? "";
  assert.match(collapsedHeading, /margin-bottom:\s*0\.625rem/);
  // Open disclosures retain general record-section padding and their content.
  assert.doesNotMatch(css, /#s-evidence\s*\{\s*padding-(?:top|bottom)/);
  assert.doesNotMatch(css, /\.record-citation-zone\s*\{[^}]*padding-(?:top|bottom)/);
  assert.doesNotMatch(css, /\.record-citation-zone:target\s+\.record-citation\s*>\s*summary/);
  assert.match(zone, /scroll-margin-top:/);


  // Do not change the component globally or its summary/button interaction.
  assert.match(citation, /\.record-citation\s*\{[^}]*border-top:\s*1px solid var\(--rule-light\)/);
  assert.match(citation, /\.record-citation > summary:focus-visible/);
  assert.match(jsx, /<RecordCitation key=\{record\.id\} record=\{record\} \/>/);
});
