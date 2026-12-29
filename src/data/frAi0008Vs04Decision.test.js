import test from "node:test";
import assert from "node:assert/strict";
import { FR_AI_0008 as record } from "../../tests/frozen-r2/records/FR-AI-0008.js";
import { getCurrentAssessment, getAssessmentHistory, getTransitionFeed } from "./derive.js";
import { canonicalRecordView, recordSummary } from "./mcpProjection.js";
import { detectMutationType } from "./mutationClassifier.js";

test("FR-AI-0008 decision is append-only, preserves VSC-001 and records dated VSC-002 resolution", () => {
  assert.deepEqual(record.assessments.map(({ id }) => id), ["AS-001", "AS-002", "AS-003", "AS-004", "AS-005"]);
  assert.equal(record.assessments.at(-2).verificationStage, "VS-05");
  assert.equal(record.assessments.at(-1).verificationStage, "VS-04");
  assert.equal(record.instances.length, 6);
  assert.deepEqual(record.verificationStageChallenges.map(({ id }) => id), ["VSC-001", "VSC-002"]);
  assert.equal(record.verificationStageChallenges[0].status, "awaiting_operator_decision");
  assert.equal(record.verificationStageChallenges[1].status, "resolved");
  assert.equal(record.verificationStageChallenges[1].resolvesChallengeId, "VSC-001");
  assert.equal(record.verificationStageChallenges[1].assessmentId, "AS-005");
  // Later provenance reviews must not invalidate the historical decision assertion.
  const index = record.mutationLog.findIndex(({ id }) => id === "M-019");
  assert.ok(index >= 0);
  const decision = record.mutationLog[index];
  assert.equal(decision.date, "2026-12-05");
  assert.equal(decision.field, "assessment_correction");
  assert.equal(detectMutationType(decision, record), "assessment_verification_stage_changed");
  assert.equal(record.mutationLog[index + 1].id, "M-018");
});

test("ratified VS-04 projects consistently without projecting the closed AS-004 challenge", () => {
  const current = getCurrentAssessment(record);
  assert.equal(current.id, "AS-005");
  assert.equal(current.date, "2026-12-05");
  assert.equal(current.pressureState, "fragmenting");
  assert.equal(current.verificationStage, "VS-04");
  assert.equal(current.verificationStageChallenge, undefined);
  assert.equal(getAssessmentHistory(record).at(-1).verificationStage, "VS-04");
  assert.equal(getTransitionFeed(record).some(({ to }) => to.id === "AS-005"), false);
  const projected = canonicalRecordView(record);
  assert.equal(projected.currentAssessment.id, "AS-005");
  assert.equal(projected.currentAssessment.verificationStageChallenge, undefined);
  assert.equal(recordSummary(record).verificationStage, "VS-04");
  assert.equal(recordSummary(record).assessments, 5);
  assert.equal(recordSummary(record).evidenceInstances, 6);
});

test("warrant retains the necessary rival interpretation and reproduction limits", () => {
  const summary = record.assessments.at(-1).summary;
  assert.match(summary, /Zech/);
  assert.match(summary, /four-radiologist F1/);
  assert.match(summary, /MASAI/);
  assert.match(summary, /Operation/);
  assert.match(summary, /medium confidence/);
  assert.match(summary, /No new evidence instance/);
});
