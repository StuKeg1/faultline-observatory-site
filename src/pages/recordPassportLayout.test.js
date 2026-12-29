import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { ALL_RECORDS } from "../data/corpus.js";
import { ALL_RECORDS as FROZEN_RECORDS } from "../../tests/frozen-r2/corpus.js";

const css = readFileSync(new URL("./FrontierRecord.css", import.meta.url), "utf8");
const page = readFileSync(new URL("./FrontierRecord.jsx", import.meta.url), "utf8");

test("shared record passport reserves flexible title width and caps metadata", () => {
  assert.match(css, /\.record-passport\s*\{[^}]*grid-template-columns:\s*minmax\(0, 1fr\) minmax\(0, clamp\(240px, 23vw, 320px\)\)/s);
  assert.match(css, /\.rp-main\s*\{\s*min-width:\s*0;/);
  assert.match(css, /\.rp-meta-panel\s*\{[^}]*min-width:\s*0;[^}]*max-width:\s*320px;/s);
  assert.match(css, /\.rp-meta-row\s*\{[^}]*flex-wrap:\s*wrap;/s);
  assert.match(css, /\.rp-status-value\s*\{[^}]*overflow-wrap:\s*anywhere;/s);
  assert.match(css, /\.rp-meta-panel a\s*\{[^}]*overflow-wrap:\s*anywhere;/s);
});

test("existing mobile stack keeps the metadata below the title", () => {
  const mobile = css.slice(css.indexOf("@media (max-width: 700px)"));
  assert.match(mobile, /\.record-passport\s*\{\s*grid-template-columns:\s*minmax\(0, 1fr\);\s*\}/);
  assert.match(mobile, /\.rp-meta-panel\s*\{[^}]*border-top:\s*1px solid var\(--rule\)/s);
  assert.match(mobile, /\.rp-meta-panel\s*\{[^}]*border-left:\s*none;/s);
});

test("shared record header retains title, status, dates and both metadata links", () => {
  assert.match(page, /<h1 className="rp-title">\{record\.claim\.shortLabel\}<\/h1>/);
  assert.match(page, /<aside className="rp-meta-panel" aria-label="Record metadata">/);
  assert.match(page, /Last updated/);
  assert.match(page, /View change log/);
  assert.match(page, /View this record in Evidence Trajectories/);
  assert.match(page, /\{record\.status \?\? "Not specified"\}/);
  assert.ok(ALL_RECORDS.some(r => r.claim.shortLabel.length > 65), "long record title fixture must exist");
  assert.ok(ALL_RECORDS.some(r => r.claim.subject || r.claim.claimClass || r.reconstruction?.effectiveCreationDate), "expanded metadata fixture must exist");
});

test("RD-001 metadata hides only Open and qualifies Closed", () => {
  const panel = page.slice(page.indexOf('<aside className="rp-meta-panel"'), page.indexOf("</aside>", page.indexOf('<aside className="rp-meta-panel"')));
  assert.match(panel, /\{record\.status !== "open" && \(/);
  assert.match(panel, /Record status/);
  assert.match(panel, /\{record\.status \?\? "Not specified"\}/);
  assert.match(panel, /\{record\.status === "closed" && <p[^>]*>Administrative record status; not a scientific verdict or Pressure State\.<\/p>\}/);
  assert.doesNotMatch(panel, /Claim Subject|Claim Class|Effective Reconstruction|Last Assessment/);
  assert.equal(FROZEN_RECORDS.length, 32);
  assert.deepEqual(FROZEN_RECORDS.filter(r => r.status !== "open").map(r => r.id).sort(), ["FR-AM-0001", "FR-AM-0005"]);
  assert.match(page, /S4 reconstruction\{record\.reconstruction\?\.effectiveCreationDate/);
  assert.doesNotMatch(page, /className="record-stands-date"/);
});

test("record timeline and warrant values wrap unbreakable content without horizontal overflow", () => {
  const cleanCss = css.replace(/\/\*[\s\S]*?\*\//g, "");
  for (const selector of [".tl-content", ".wp-value"]) {
    const rule = cleanCss.match(new RegExp("(?:^|})\\s*" + selector.replace(".", "\\.") + "\\s*\\{([^}]*)\\}"))?.[1] ?? "";
    assert.match(rule, /(?:^|;)\s*min-width:\s*0\s*;/, selector);
    assert.match(rule, /(?:^|;)\s*overflow-wrap:\s*anywhere\s*;/, selector);
  }
});
