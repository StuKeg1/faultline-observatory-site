import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { ALL_RECORDS } from "../data/corpus.js";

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
  assert.match(page, /Last Assessment/);
  assert.match(page, /Last updated/);
  assert.match(page, /View change log/);
  assert.match(page, /View this record in Evidence Trajectories/);
  assert.match(page, /\{record\.status\}/);
  assert.ok(ALL_RECORDS.some(r => r.claim.shortLabel.length > 65), "long record title fixture must exist");
  assert.ok(ALL_RECORDS.some(r => r.claim.subject || r.claim.claimClass || r.reconstruction?.effectiveCreationDate), "expanded metadata fixture must exist");
});
