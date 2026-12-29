import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { FR_QE_0001 } from "../../tests/frozen-r2/records/FR-QE-0001.js";
import { FR_QE_0003 } from "../../tests/frozen-r2/records/FR-QE-0003.js";
import { FR_BT_0004 } from "../../tests/frozen-r2/records/FR-BT-0004.js";
import { FR_AI_0009 } from "../../tests/frozen-r2/records/FR-AI-0009.js";
import { getCitationDate, recordCitation, currentAssessmentCitation, evidenceInstanceCitation } from "./recordCitation.js";
import { getAssessmentHistory } from "./derive.js";
import { getRecordReference, getRecordVersionLabel } from "./recordReference.js";

test("record citation preserves FR ID and canonical URL", () => {
  assert.match(recordCitation(FR_QE_0001), /Frontier Record FR-QE-0001/);
  assert.match(recordCitation(FR_QE_0001), /https:\/\/faultlinewatch\.com\/the-record\/fr-qe-0001\/$/);
  assert.match(recordCitation(FR_QE_0001), /Record as of M-014 \(2026-12-24\)/);
});
test("current assessment citation uses AS-ID and assessed date, not later mutation", () => {
  const citation = currentAssessmentCitation(FR_QE_0001);
  assert.match(citation, /assessment AS-002 \(assessed 2026-07-22\)/);
  assert.match(citation, /Record as of M-014 \(2026-12-24\)/);
});
test("same-date assessment identities remain distinct in canonical history", () => {
  const history = getAssessmentHistory(FR_BT_0004);
  assert.equal(history.at(-2).date, "2026-11-01");
  assert.equal(history.at(-1).date, "2026-11-01");
  assert.equal(history.at(-2).id, "AS-004");
  assert.equal(history.at(-1).id, "AS-005");
  assert.match(currentAssessmentCitation(FR_BT_0004), /assessment AS-005 \(assessed 2026-11-01\)/);
  assert.match(currentAssessmentCitation(FR_BT_0004), /Record as of M-023 \(2026-12-24\)/);
});
test("legacy date never becomes a false issued date", () => {
  const historical = getAssessmentHistory(FR_QE_0003).find((assessment) => assessment.id === "AS-001");
  assert.equal(getCitationDate(historical), "date unconfirmed");
  assert.equal(historical.recordedDate, "2024-01-15");
  assert.doesNotMatch(getCitationDate(historical), /^2024-01-15$/);
});
test("evidence citation identifies IN-ID and existing anchor without inventing DOI", () => {
  const citation = evidenceInstanceCitation(FR_AI_0009, "IN-001");
  assert.match(citation, /FR-AI-0009, evidence instance IN-001/);
  assert.match(citation, /#evidence-IN-001$/);
  assert.match(citation, /Record as of M-017 \(2026-12-19\)/);
  assert.doesNotMatch(citation, /doi:/i);
});
test("unknown evidence instance is not cited", () => assert.equal(evidenceInstanceCitation(FR_AI_0009, "IN-999"), null));
test("missing provenance does not fabricate stored issue dates", () => {
  assert.equal(getCitationDate({ date: "2026-11-01" }), "2026-11-01");
  assert.match(getCitationDate({ date: "Mar 1989", recordedDate: "2024-01-15", historicalEffectiveDate: { precision: "month" } }), /historical chronology/);
});


test("metadata and all citations derive their version from the same projection", () => {
  const reference = getRecordReference(FR_QE_0001);
  assert.equal(reference.latestMutationId, "M-014");
  assert.equal(reference.updateDate, "2026-12-24");
  assert.equal(reference.assessmentId, "AS-002");
  assert.equal(reference.mutationCount, 14);
  for (const text of [recordCitation(FR_QE_0001), currentAssessmentCitation(FR_QE_0001), evidenceInstanceCitation(FR_QE_0001, "IN-001")]) {
    assert.ok(text.includes(getRecordVersionLabel(reference)));
  }
});
test("version chooses last same-day mutation by ID, not array ordering", () => {
  const record = { id: "FR-QE-TEST", claim: { shortLabel: "Test" }, assessments: [{ id: "AS-001", date: "2026-01-01" }], mutationLog: [
    { id: "M-002", date: "2026-01-02" },
    { id: "M-010", date: "2026-01-02" },
    { id: "M-009", date: "2026-01-02" },
  ] };
  const ref = getRecordReference(record);
  assert.equal(ref.latestMutationId, "M-010");
  assert.equal(ref.updateDate, "2026-01-02");
});
test("no dated mutation cannot masquerade as immutable version", () => {
  const record = { id: "FR-QE-TEST", claim: { shortLabel: "Test" }, assessments: [{ id: "AS-001", date: "2026-01-01" }], mutationLog: [] };
  const ref = getRecordReference(record);
  assert.equal(ref.latestMutationId, null);
  assert.match(getRecordVersionLabel(ref), /not established/);
});


test("metadata shows a single last-updated row, without redundant version or mutation count rows", () => {
  const page = readFileSync(new URL("../pages/FrontierRecord.jsx", import.meta.url), "utf8");
  const panel = page.slice(page.indexOf('<aside className="rp-meta-panel"'), page.indexOf("</aside>", page.indexOf('<aside className="rp-meta-panel"')));
  assert.match(panel, /Last updated/);
  assert.doesNotMatch(panel, /Last Assessment|recordReference\.assessedDate/);
  assert.match(page, /Assessed \{current\.date\}/);
  assert.match(panel, /recordReference\.updateDate/);
  assert.match(panel, /recordReference\.latestMutationId/);
  assert.doesNotMatch(panel, /Record version|Mutation Count|Latest record update/);
});

test("citation explains M-ID limitations and still retains version in citation text", () => {
  const ui = readFileSync(new URL("../components/RecordCitation.jsx", import.meta.url), "utf8");
  assert.match(ui, /current living record, not a preserved copy/);
  assert.match(ui, /M-ID identifies a logged change/);
  assert.match(currentAssessmentCitation(FR_QE_0001), /Record as of M-014 \(2026-12-24\)/);
});

test("citation shortcut lives exactly once under the sidebar trajectory link and the disclosure remains after evidence", () => {
  const page = readFileSync(new URL("../pages/FrontierRecord.jsx", import.meta.url), "utf8");
  const top = page.indexOf('className="rp-record-identity"');
  const recordId = page.indexOf('className="rp-record-id"', top);
  const trajectory = page.indexOf('className="rp-trajectory-link"');
  const sidebarCitation = page.indexOf('<a className="rp-cite-link" href="#cite-this-record">Cite this record</a>');
  const sidebarEnd = page.indexOf("</aside>", trajectory);
  const evidence = page.indexOf('id="s-evidence"');
  const related = page.indexOf('id="s-related"');
  const zone = page.indexOf('id="cite-this-record"');
  const disclosure = page.indexOf('<RecordCitation key={record.id} record={record} />');
  const footer = page.indexOf('<SiteFooter />');
  assert.ok(top >= 0 && recordId > top && trajectory > recordId);
  assert.ok(sidebarCitation > trajectory && sidebarCitation < sidebarEnd && sidebarCitation < evidence);
  assert.doesNotMatch(page.slice(top, page.indexOf("</div>", recordId)), /rp-cite-link/);
  assert.equal(page.match(/href="#cite-this-record"/g)?.length, 1);
  assert.equal(page.split("<RecordCitation key={record.id} record={record} />").length - 1, 1);
  assert.ok(evidence > 0 && related > evidence && zone > related && disclosure > zone && footer > disclosure);
  assert.match(page.slice(zone - 120, disclosure), /aria-label="Citation tools"/);
});

test("citation section remains a closed native disclosure with keyboard focus and small-screen access", () => {
  const ui = readFileSync(new URL("../components/RecordCitation.jsx", import.meta.url), "utf8");
  const css = readFileSync(new URL("../pages/FrontierRecord.css", import.meta.url), "utf8");
  const citationCss = readFileSync(new URL("../components/RecordCitation.css", import.meta.url), "utf8");
  assert.match(ui, /<details className="record-citation">/);
  assert.doesNotMatch(ui, /<details[^>]*\bopen(?:=|\s|>)/);
  assert.match(ui, /<summary>Cite this record<\/summary>/);
  assert.match(ui, /Current assessment/);
  assert.match(ui, /Evidence instance/);
  assert.match(ui, /Copy citation/);
  assert.match(css, /\.rp-record-identity\s*\{[^}]*flex-wrap:\s*wrap/);
  assert.match(css, /\.rp-cite-link:focus-visible/);
  assert.match(css, /\.rp-meta-panel > \.rp-cite-link/);
  assert.match(css, /\.record-citation-zone\s*\{[^}]*scroll-margin-top/);
  assert.doesNotMatch(css, /\.record-citation-zone:target \.record-citation > summary/);
  assert.match(citationCss, /\.record-citation > summary:focus-visible/);
});

