import test from "node:test";
import assert from "node:assert/strict";
import { ALL_RECORDS } from "./corpus.js";
import { frozenSearchRecords } from "../../tests/frozen-r2/frozenMcpSearch.js";
import { ALL_RECORDS as FROZEN_RECORDS } from "../../tests/frozen-r2/corpus.js";
import { getCurrentAssessment, getAssessmentHistory } from "./derive.js";
import { canonicalRecordView, recordSummary, searchRecords, mcpHttpExample } from "./mcpProjection.js";

test("shared MCP view preserves canonical fields and governed assessment projections", () => {
  for (const record of ALL_RECORDS) {
    const view = canonicalRecordView(record);
    for (const [key, value] of Object.entries(record)) assert.deepEqual(view[key], key === "assessments" ? getAssessmentHistory(record) : value);
    assert.deepEqual(view.currentAssessment, getCurrentAssessment(record));
    assert.equal(recordSummary(record).verificationStage, view.currentAssessment.verificationStage);
  }
});

test("MCP history and search distinguish qualified display dates from retained storage dates", () => {
  const search = frozenSearchRecords({ query: "2024-01-15", limit: 50, detail: "full" });
  for (const id of ["FR-QE-0002", "FR-AM-0003", "FR-BT-0004"]) {
    const record = FROZEN_RECORDS.find(record => record.id === id);
    const history = canonicalRecordView(record).assessments;
    assert.equal(history[0].date, "date uncertain (legacy)");
    assert.equal(history[0].recordedDate, "2024-01-15");
    const match = search.matches.find(match => match.recordId === id).references.find(reference => reference.field === "assessments.AS-001.date");
    assert.equal(match.date, "date uncertain (legacy)");
    assert.equal(match.recordedDate, "2024-01-15");
    assert.equal(match.assessmentStatus, "historical");
    assert.equal(recordSummary(record).assessmentDate, record.assessments.at(-1).date);
    assert.equal(recordSummary(record).openedDate, record.claim.openedDate);
  }
});

test("MCP exposes five reviewed links and the explicit QE limitation without replacing original targets", () => {
  const views = FROZEN_RECORDS.map(canonicalRecordView);
  const reviews = views.flatMap(v => v.assessmentMutationReferenceReviews ?? []);
  assert.equal(reviews.filter(r => r.disposition === "linked").length, 5);
  assert.equal(reviews.filter(r => r.disposition === "historical_target_unavailable").length, 1);
  const qe = views.find(v => v.id === "FR-QE-0001");
  assert.equal(qe.assessmentMutationReferenceReviews[0].assessmentId, null);
  assert.equal(qe.mutationLog.find(m => m.id === "M-003").to, "Original assessment (approximate)");
  assert.equal(qe.assessments.length, 2);
});

test("withdrawn AGI architecture wording is attributed to historical AS-001", () => {
  const result = frozenSearchRecords({ query: "the path is bifurcating architecturally" });
  assert.deepEqual(result.records.map(r => r.id), ["FR-AI-0005"]);
  const references = result.matches.find(m => m.recordId === "FR-AI-0005").references;
  assert.ok(references.some(r => r.field === "assessments.AS-001.summary" && r.assessmentStatus === "historical"));
  assert.ok(references.every(r => r.context === "historical_assessment"));
  assert.match(result.matchPolicy, /historical matches do not endorse superseded claims/);
});

test("search preserves record selection and response projections while adding attribution", () => {
  for (const query of ["scaling", "sources", '"pressureState": "fragmenting"', " ", "nonexistent-unique-string"]) {
    const expected = ALL_RECORDS.filter(record => JSON.stringify({ record,
      programmeMetadata: canonicalRecordView(record).programmeMetadata }, null, 2).toLowerCase().includes(query.trim().toLowerCase())).slice(0, 20);
    const result = searchRecords({ query });
    assert.deepEqual(result.records, expected.map(recordSummary));
    assert.equal(result.count, expected.length);
    assert.deepEqual(result.matches.map(m => m.recordId), expected.map(r => r.id));
    assert.ok(result.matches.every(m => m.references.length > 0));
  }
});

test("search attributes current assessment, evidence and mutation fields independently", () => {
  const current = frozenSearchRecords({ query: "unresolved path-definition and scaling-regime changes", detail: "full" });
  assert.ok(current.matches.find(m => m.recordId === "FR-AI-0005").references.some(r => r.assessmentStatus === "current" && r.assessmentId === "AS-003"));
  const evidence = frozenSearchRecords({ query: "The specific target-migration event previously attributed to IN-006 is withdrawn" });
  assert.ok(evidence.matches.find(m => m.recordId === "FR-AI-0005").references.some(r => r.context === "evidence_instance" && r.entryId === "IN-006"));
  const mutation = frozenSearchRecords({ query: "completed the bounded downstream consistency repair" });
  assert.ok(mutation.matches.find(m => m.recordId === "FR-AI-0005").references.some(r => r.context === "mutation_history" && r.entryId === "M-017"));
});

test("HTTP documentation example uses the same live corpus projection as MCP search", () => {
  const sample = JSON.parse(mcpHttpExample());
  const body = JSON.parse(sample.result.content[0].text);
  assert.deepEqual(body, searchRecords({ query: "room-temperature superconductivity", limit: 1 }));
  const record = ALL_RECORDS.find(r => r.id === "FR-AM-0005");
  assert.equal(body.records[0].id, record.id);
  assert.equal(body.records[0].verificationStage, getCurrentAssessment(record).verificationStage);
  assert.equal(body.records[0].assessments, record.assessments.length);
  assert.equal(body.records[0].assessmentDate, getCurrentAssessment(record).date);
});

test("resolved challenge is preserved historically but absent from current public and MCP projections", () => {
  const record = FROZEN_RECORDS.find(r => r.id === "FR-AI-0008");
  assert.equal(record.verificationStageChallenges[0].status, "awaiting_operator_decision");
  assert.equal(record.verificationStageChallenges[1].resolvesChallengeId, "VSC-001");
  assert.equal(record.verificationStageChallenges[1].status, "resolved");
  assert.equal(recordSummary(record).verificationStageChallenge, undefined);
  assert.equal(canonicalRecordView(record).currentAssessment.verificationStageChallenge, undefined);
  assert.equal(canonicalRecordView(record).currentAssessment.id, "AS-005");
  assert.equal(recordSummary(record).verificationStage, "VS-04");
  for (const other of FROZEN_RECORDS.filter(r => r.id !== record.id)) {
    assert.equal(recordSummary(other).verificationStageChallenge, undefined);
  }
});

test("FIP-A02 four qualified historical assessment dates carry recordedDate in MCP without changing summary", () => {
  for (const id of ["FR-QE-0003", "FR-QE-0008", "FR-AI-0001", "FR-QE-0005"]) {
    const record = FROZEN_RECORDS.find(r => r.id === id);
    const full = canonicalRecordView(record);
    const summary = recordSummary(record);
    assert.equal(full.assessments[0].date, "date uncertain (legacy)");
    assert.equal(full.assessments[0].recordedDate, "2024-01-15");
    assert.equal(full.currentAssessment.id, record.assessments.at(-1).id);
    assert.equal(summary.assessmentDate, record.assessments.at(-1).date);
    assert.equal(summary.openedDate, record.claim.openedDate);
    assert.equal(summary.assessments, record.assessments.length);
    assert.equal(summary.pressureState, getCurrentAssessment(record).pressureState);
    assert.equal(summary.verificationStage, getCurrentAssessment(record).verificationStage);
  }
});

test("F1-04 exact-date qualifications propagate to MCP full records and historical search references", () => {
  const search = frozenSearchRecords({ query: "2024-01-15", limit: 50, detail: "full" });
  for (const id of ["FR-AI-0002", "FR-AM-0002", "FR-BT-0001", "FR-QE-0004"]) {
    const record = FROZEN_RECORDS.find(r => r.id === id);
    const snapshot = JSON.stringify(record);
    const full = canonicalRecordView(record);
    const summary = recordSummary(record);
    const result = search.matches.find(m => m.recordId === id);
    const match = result?.references.find(reference => reference.field === "assessments.AS-001.date");
    assert.ok(match, `Missing historical date match for ${id}`);
    assert.equal(match.date, "date uncertain (legacy)");
    assert.equal(match.recordedDate, "2024-01-15");
    assert.equal(match.assessmentStatus, "historical");
    assert.equal(full.assessments[0].date, "date uncertain (legacy)");
    assert.equal(full.assessments[0].recordedDate, "2024-01-15");
    assert.equal(full.assessments[0].historicalEffectiveDate.precision, "unknown");
    assert.equal(full.assessments.length, record.assessments.length);
    assert.equal(full.currentAssessment.id, record.assessments.at(-1).id);
    assert.equal(full.currentAssessment.date, record.assessments.at(-1).date);
    assert.equal(summary.assessmentDate, record.assessments.at(-1).date);
    assert.equal(summary.openedDate, "2024-01-15");
    assert.equal(summary.assessments, record.assessments.length);
    assert.equal(summary.pressureState, getCurrentAssessment(record).pressureState);
    assert.equal(summary.verificationStage, getCurrentAssessment(record).verificationStage);
    assert.equal(record.assessments[0].date, "2024-01-15");
    assert.equal(JSON.stringify(record), snapshot);
  }
});
