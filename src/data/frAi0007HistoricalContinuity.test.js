import assert from "node:assert/strict";
import test from "node:test";
import { ALL_RECORDS } from "./corpus.js";
import { getCurrentAssessment, getAssessmentHistory, getTransitionFeed } from "./derive.js";
import { recordSummary, canonicalRecordView } from "./mcpProjection.js";

const record = ALL_RECORDS.find((candidate) => candidate.id === "FR-AI-0007");

test("FR-AI-0007 recovers historically approved MechHypoBench objects without renumbering later history", () => {
  assert.ok(record);
  const evidenceIds = record.instances.map((item) => item.id);
  const assessmentIds = record.assessments.map((item) => item.id);
  const mutationIds = record.mutationLog.map((item) => item.id);
  assert.equal(record.instances.length, 19);
  assert.deepEqual(assessmentIds, ["AS-001", "AS-002", "AS-003", "AS-004", "AS-005"]);
  assert.deepEqual(evidenceIds, Array.from({ length: 19 }, (_, i) => `IN-${String(i + 1).padStart(3, "0")}`));
  assert.equal(new Set(mutationIds).size, mutationIds.length);
  assert.ok(mutationIds.includes("M-020"));
  assert.ok(mutationIds.includes("M-031"));
  assert.equal(mutationIds[0], "M-032");
  assert.equal(mutationIds.indexOf("M-020"), mutationIds.indexOf("M-021") + 1);
  assert.equal(mutationIds.indexOf("M-019"), mutationIds.indexOf("M-020") + 1);
});

test("recovered admission preserves its original semantics and latest assessment warrant", () => {
  const instance = record.instances.find((item) => item.id === "IN-010");
  assert.match(instance.qualifiedEvent, /MechHypoBench/);
  assert.equal(instance.date, "2026");
  assert.deepEqual(instance.vectors, ["CONTESTING"]);
  assert.equal(instance.sources[0].url, "https://arxiv.org/abs/2610.05197");
  const assessment = getCurrentAssessment(record);
  assert.equal(assessment.id, "AS-005");
  assert.equal(assessment.date, "2026-10-10");
  assert.equal(assessment.pressureState, "fragmenting");
  assert.equal(assessment.verificationStage, "VS-03");
  assert.match(assessment.summary, /MechHypoBench/);
  const recovered = record.mutationLog.find((item) => item.id === "M-020");
  assert.equal(recovered.date, "2026-10-10");
  assert.equal(recovered.to, "IN-010 / AS-005");
  const recovery = record.mutationLog[0];
  assert.equal(recovery.date, "2026-12-05");
  assert.equal(recovery.field, "historical_integrity_recovery");
  assert.match(recovery.note, /not represented as its provenance validation/);
});

test("recovered assessment flows into public and MCP projections, without a false state transition", () => {
  const history = getAssessmentHistory(record);
  assert.equal(history.at(-1).id, "AS-005");
  const transitions = getTransitionFeed(record);
  assert.ok(!transitions.some((entry) => entry.to?.id === "AS-005"));
  // Public and MCP share the canonical record; no second authored version may replace AS-005.
  const summary = recordSummary(record);
  assert.equal(summary.pressureState, "fragmenting");
  assert.equal(summary.verificationStage, "VS-03");
  assert.equal(summary.assessmentDate, "2026-10-10");
  assert.equal(summary.assessments, 5);
  assert.equal(summary.evidenceInstances, 19);
  assert.ok(JSON.stringify(canonicalRecordView(record)).includes("AS-005"));
});
