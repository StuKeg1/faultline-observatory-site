import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { ALL_RECORDS } from "../../tests/frozen-r2/corpus.js";
import { withoutDecemberScout, withoutD109Completion, withoutCallistoAdmission } from "../../tests/frozen-r2/historicalCheckpointTestSupport.js";
import { getCurrentAssessment } from "./derive.js";
import { ISSUANCE_STATUS_CLARIFICATIONS, getIssuanceStatusClarifications, assertIssuanceStatusClarifications } from "./issuanceStatusClarifications.js";
import { canonicalRecordView, recordSummary, searchRecords } from "./mcpProjection.js";

const cases = [
  { id: "FR-AM-0001", assessmentId: "AS-006", mutationId: "M-017", previousId: "AS-005", assessments: 6, mutations: 17 },
  { id: "FR-AM-0005", assessmentId: "AS-005", mutationId: "M-022", previousId: "AS-004", assessments: 5, mutations: 22 },
];
const getRecord = id => ALL_RECORDS.find(record => record.id === id);

test("FIP-A03 issuance annotations bind only to exact retained records, assessment IDs and mutation IDs", () => {
  assert.equal(ISSUANCE_STATUS_CLARIFICATIONS.length, 2);
  assert.deepEqual([...new Set(ISSUANCE_STATUS_CLARIFICATIONS.map(item => item.id))].length, 2);
  assert.doesNotThrow(() => assertIssuanceStatusClarifications(ALL_RECORDS));
  for (const item of cases) {
    const record = getRecord(item.id);
    const original = structuredClone(record);
    const annotations = getIssuanceStatusClarifications(record);
    assert.equal(annotations.length, 1);
    assert.equal(annotations[0].assessmentId, item.assessmentId);
    assert.equal(annotations[0].mutationId, item.mutationId);
    assert.equal(annotations[0].scope, "issuance_authority_status_only");
    assert.equal(annotations[0].reviewDate, "2026-11-15");
    assert.equal(annotations[0].mergeCommit, "2a4b2f7c2623fb66f800e45e60aabd94eff88456");
    assert.match(annotations[0].text, /not pending/);
    assert.deepEqual(record, original, "read-only annotation must leave canonical source untouched");
    assert.equal(getCurrentAssessment(record).verificationStage, "VS-04");
    assert.equal(getCurrentAssessment(record).pressureState, "collapsed");
    const issued = withoutDecemberScout(withoutD109Completion(withoutCallistoAdmission(record)));
    assert.equal(issued.assessments.at(-1).id, item.assessmentId);
    assert.equal(record.mutationLog.find(m => m.id === item.mutationId)?.id, item.mutationId);
    assert.equal(issued.assessments.at(-2).id, item.previousId);
    assert.equal(issued.assessments.at(-2).verificationStage, "VS-05");
    assert.equal(issued.assessments.length, item.assessments);
    assert.equal(issued.mutationLog.length, item.mutations + (issued.id === "FR-AM-0005" && issued.mutationLog[0]?.id === "M-027" ? 5 : record.id === "FR-AM-0005" && issued.mutationLog[0]?.id === "M-026" ? 4 : record.id === "FR-AM-0005" && issued.mutationLog[0]?.id === "M-025" ? 3 : record.id === "FR-AM-0005" && issued.mutationLog[0]?.id === "M-024" ? 2 : record.provenanceReviewId === "LPR-001-D99" ? 1 : 0));
  }
  for (const record of ALL_RECORDS.filter(item => !cases.some(c => c.id === item.id))) {
    assert.deepEqual(getIssuanceStatusClarifications(record), [], `${record.id} must not receive a clarification`);
  }
});

test("FIP-A03 issue note annotations fail closed under source drift, mismatched transitions and missing targets", () => {
  for (const item of cases) {
    const record = getRecord(item.id);
    const mutate = (fn) => {
      const clone = structuredClone(record);
      fn(clone);
      assert.deepEqual(getIssuanceStatusClarifications(clone), []);
      assert.throws(() => assertIssuanceStatusClarifications(ALL_RECORDS.map(r => r.id === item.id ? clone : r)), /source mismatch/);
    };
    mutate(r => { r.assessments.find(a => a.id === item.assessmentId).assessorNote += " altered"; });
    mutate(r => { r.mutationLog.find(m => m.id === item.mutationId).note += " altered"; });
    mutate(r => { r.mutationLog.find(m => m.id === item.mutationId).to = "AS-OTHER / COLLAPSED / VS-04"; });
    mutate(r => { r.assessments.find(a => a.id === item.assessmentId).verificationStage = "VS-05"; });
    mutate(r => { r.assessments.find(a => a.id === item.assessmentId).date = "2026-11-16"; });
    mutate(r => { r.assessments.splice(r.assessments.findIndex(a => a.id === item.assessmentId), 1); });
    mutate(r => { r.mutationLog.splice(r.mutationLog.findIndex(m => m.id === item.mutationId), 1); });
    mutate(r => { r.assessments.push(structuredClone(r.assessments.find(a => a.id === item.assessmentId))); });
    mutate(r => { r.mutationLog.push(structuredClone(r.mutationLog.find(m => m.id === item.mutationId))); });
  }
});

test("FIP-A03 full MCP views expose the same annotations without altering thin summaries", () => {
  for (const item of cases) {
    const record = getRecord(item.id);
    const full = canonicalRecordView(record);
    const annotation = getIssuanceStatusClarifications(record);
    assert.deepEqual(full.issuanceStatusClarifications, annotation);
    assert.deepEqual(full.mutationLog, record.mutationLog);
    assert.equal(full.assessments.length, record.assessments.length);
    assert.equal(full.currentAssessment.verificationStage, "VS-04");
    assert.equal(recordSummary(record).issuanceStatusClarifications, undefined);
    const found = searchRecords({ query: item.id, detail: "full" });
    const fullHit = found.records.find(r => r.id === item.id);
    assert.ok(fullHit, `full search must find ${item.id}`);
    assert.deepEqual(fullHit.issuanceStatusClarifications, annotation);
    const thin = searchRecords({ query: item.id, detail: "summary" });
    assert.equal(thin.records.find(r => r.id === item.id)?.issuanceStatusClarifications, undefined);
  }
  for (const other of ALL_RECORDS.filter(record => !cases.some(c => c.id === record.id))) {
    assert.equal(canonicalRecordView(other).issuanceStatusClarifications, undefined);
  }
});

test("FIP-A03 site annotations appear adjacent to original notes in all three intended render paths", () => {
  const source = readFileSync(new URL("../pages/FrontierRecord.jsx", import.meta.url), "utf8");
  assert.match(source, /function IssuanceStatusNote/);
  assert.match(source, /Post-issuance clarification/);
  assert.match(source, /<IssuanceStatusNote clarification={issuanceClarification} \/>/);
  assert.match(source, /<IssuanceStatusNote clarification={issuanceClarifications\.find\(item => item\.assessmentId === a\.id\)} \/>/);
  assert.match(source, /<IssuanceStatusNote clarification={issuanceClarifications\.find\(item => item\.mutationId === m\.id\)} \/>/);
  assert.match(source, /<p>{m.note}<\/p><IssuanceStatusNote/);
  assert.match(source, /<OriginalAssessmentWording assessment={a} reading={reading} \/>/);
});

test("FIP-A03 issuance annotations survive newer append-only LPR markers without losing fail-closed checks", () => {
  for (const item of cases) {
    const original = getRecord(item.id);
    const appended = structuredClone(original);
    const marker = {
      id: "M-TEST-LPR-APPEND",
      date: "2099-01-01",
      field: "provenance_review",
      from: "previous provenance review",
      to: "synthetic test-only review",
      note: "Synthetic append-only provenance marker for regression testing; not canonical evidence",
    };
    appended.mutationLog.unshift(marker);
    assert.deepEqual(getIssuanceStatusClarifications(appended), getIssuanceStatusClarifications(original));
    assert.doesNotThrow(() => assertIssuanceStatusClarifications(
      ALL_RECORDS.map(record => record.id === item.id ? appended : record)
    ));
    const altered = structuredClone(appended);
    altered.mutationLog.find(mutation => mutation.id === item.mutationId).note += " altered";
    assert.deepEqual(getIssuanceStatusClarifications(altered), []);
    assert.throws(() => assertIssuanceStatusClarifications(
      ALL_RECORDS.map(record => record.id === item.id ? altered : record)
    ), /source mismatch/);
    assert.deepEqual(getRecord(item.id), original, "synthetic marker must not mutate canonical records");
  }
});


import { createHash } from "node:crypto";
import { getOperatorNameClarifications } from "./operatorNameClarifications.js";
import { withoutIssue415 } from "../../tests/frozen-r2/historicalCheckpointTestSupport.js";
test("operator name clarification is additive, exact, and exposed in full MCP and page provenance", () => {
  const record = getRecord("FR-QE-0001");
  const receipt = JSON.parse(readFileSync(new URL("../../docs/reviews/FR-QE-0001-ISSUE-415-2026-12-24.json", import.meta.url)));
  const as = record.assessments.find(a => a.id === "AS-002");
  assert.equal(createHash("sha256").update(JSON.stringify(as)).digest("hex"), receipt.assessmentHash);
  const annotation = getOperatorNameClarifications(record);
  assert.equal(annotation.length, 1);
  assert.equal(annotation[0].text, receipt.clarification);
  assert.deepEqual(canonicalRecordView(record).operatorNameClarifications, annotation);
  assert.deepEqual(withoutIssue415(record).assessments, record.assessments);
  const source = readFileSync(new URL("../pages/FrontierRecord.jsx", import.meta.url), "utf8");
  assert.match(source, /current\.provenanceNote\}\{getOperatorNameClarifications\(record\)/);
  for (const other of ALL_RECORDS.filter(r => r.id !== record.id)) assert.deepEqual(getOperatorNameClarifications(other), []);
  const altered = structuredClone(record);
  altered.assessments.find(a => a.id === "AS-002").provenanceNote += " altered";
  assert.deepEqual(getOperatorNameClarifications(altered), []);
  const duplicate = structuredClone(record);
  duplicate.assessments.push(structuredClone(as));
  assert.deepEqual(getOperatorNameClarifications(duplicate), []);
});
