import assert from "node:assert/strict";
import test from "node:test";
import { ALL_RECORDS } from "../../tests/frozen-r2/corpus.js";
import { getCurrentAssessment, getAssessmentHistory, getTransitionFeed } from "./derive.js";
import { recordSummary, canonicalRecordView } from "./mcpProjection.js";

const record = ALL_RECORDS.find((candidate) => candidate.id === "FR-AI-0007");

test("FR-AI-0007 recovers historically approved MechHypoBench objects without renumbering later history", () => {
  assert.ok(record);
  const evidenceIds = record.instances.map((item) => item.id);
  const assessmentIds = record.assessments.map((item) => item.id);
  const mutationIds = record.mutationLog.map((item) => item.id);
  assert.equal(new Set(evidenceIds).size, evidenceIds.length);
  assert.equal(new Set(assessmentIds).size, assessmentIds.length);
  assert.deepEqual(assessmentIds.slice(0, 5), ["AS-001", "AS-002", "AS-003", "AS-004", "AS-005"]);
  for (let i = 1; i <= 19; i++) assert.ok(evidenceIds.includes(`IN-${String(i).padStart(3, "0")}`));
  assert.equal(new Set(mutationIds).size, mutationIds.length);
  assert.ok(mutationIds.includes("M-020"));
  assert.ok(mutationIds.includes("M-031"));
  assert.ok(mutationIds.includes("M-032"));
  assert.ok(mutationIds.indexOf("M-032") < mutationIds.indexOf("M-031"));
  assert.equal(mutationIds.indexOf("M-020"), mutationIds.indexOf("M-021") + 1);
  assert.equal(mutationIds.indexOf("M-019"), mutationIds.indexOf("M-020") + 1);
});

test("recovered admission preserves its original semantics and latest assessment warrant", () => {
  const instance = record.instances.find((item) => item.id === "IN-010");
  assert.match(instance.qualifiedEvent, /MechHypoBench/);
  assert.equal(instance.date, "2026");
  assert.deepEqual(instance.vectors, ["CONTESTING"]);
  assert.equal(instance.sources[0].url, "https://arxiv.org/abs/2610.05197v1");
  const assessment = record.assessments.find(item => item.id === "AS-005");
  assert.equal(assessment.id, "AS-005");
  assert.equal(assessment.date, "2026-10-10");
  assert.equal(assessment.pressureState, "fragmenting");
  assert.equal(assessment.verificationStage, "VS-03");
  assert.match(assessment.summary, /MechHypoBench/);
  const recovered = record.mutationLog.find((item) => item.id === "M-020");
  assert.equal(recovered.date, "2026-10-10");
  assert.equal(recovered.to, "IN-010 / AS-005");
  const recovery = record.mutationLog.find(item => item.id === "M-032");
  assert.match(instance.sources[0].locator, /Sections 3\.2–3\.6 and 4\.1–4\.4; Tables 2–3/);
  assert.match(record.mutationLog.find(item => item.id === "M-033").note, /locator/);
  assert.match(record.mutationLog.find(item => item.id === "M-036").note, /original-version URL pins/);
  assert.equal(recovery.date, "2026-12-05");
  assert.equal(recovery.field, "historical_integrity_recovery");
  assert.match(recovery.note, /not represented as its provenance validation/);
});

test("recovered assessment flows into public and MCP projections, without a false state transition", () => {
  const history = getAssessmentHistory(record);
  assert.equal(history.find(item => item.id === "AS-005").id, "AS-005");
  const transitions = getTransitionFeed(record);
  assert.ok(!transitions.some((entry) => entry.to?.id === "AS-005"));
  // Public and MCP share the canonical record; no second authored version may replace AS-005.
  const summary = recordSummary(record);
  if (getCurrentAssessment(record).id === "AS-005") {
    assert.equal(summary.pressureState, "fragmenting");
    assert.equal(summary.verificationStage, "VS-03");
    assert.equal(summary.assessmentDate, "2026-10-10");
  }
  assert.equal(summary.assessments, record.assessments.length);
  assert.equal(summary.evidenceInstances, record.instances.length);
  assert.ok(JSON.stringify(canonicalRecordView(record)).includes("AS-005"));
});
