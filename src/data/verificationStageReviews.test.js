import { historicalRecord } from "../../tests/frozen-r2/historicalCheckpointTestSupport.js";
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { getCompactAssessmentTrajectory } from "./derive.js";
import { getRegisterRow, sortKey } from "./registerProjection.js";
import { getCardAssessmentHistory } from "./cardAssessmentHistory.js";

import { ALL_RECORDS } from "../../tests/frozen-r2/corpus.js";
import {
  getAssessmentHistory,
  getCurrentAssessment,
  getStateEnteredDate,
  getVerificationStages,
  getTransitionFeed,
} from "./derive.js";
import {
  HISTORICAL_EFFECTIVE_DATES,
  VERIFICATION_STAGE_REVIEWS,
  getHistoricalEffectiveDate,
  getVerificationStageReview,
} from "./verificationStageReviews.js";

test("October stage reconciliations preserve the ratified historical overlays and pressure states", () => {
  for (const [id, state, stage, stored, interpreted] of [
    ["FR-AM-0004", "escalating", "VS-03", ["VS-02", "VS-02", "VS-02"], ["VS-03", "VS-03", "VS-02"]],
    ["FR-BT-0003", "fragmenting", "VS-04", ["VS-03", "VS-03", "VS-03"], ["VS-04", "VS-03", "VS-03"]],
  ]) {
    const record = historicalRecord(ALL_RECORDS.find(r => r.id === id));
    const current = getCurrentAssessment(record);
    assert.equal(current.id, "AS-004");
    assert.equal(current.date, "2026-10-19");
    assert.equal(current.verificationStage, stage);
    assert.equal(current.pressureState, state);
    assert.equal(current.changeKind, "verification_stage_correction");
    assert.deepEqual(record.assessments.slice(0, -1).map(a => a.verificationStage), stored);
    assert.deepEqual(getAssessmentHistory(record).slice(0, -1).map(a => a.verificationStage), interpreted);
    assert.ok(record.assessments.every(a => a.pressureState === state));
    assert.equal(record.mutationLog.find(m => m.field === "assessment_correction").to, `AS-004 / ${state.toUpperCase()} / ${stage}`);
    assert.match(current.assessorNote, /Legacy VS Assignment Review \(23 July 2026\)/);
  }
  const biological = getCurrentAssessment(ALL_RECORDS.find(r => r.id === "FR-BT-0003"));
  assert.match(biological.summary, /population-level predictive associations/);
  assert.match(biological.summary, /VS-04 does not certify an individually useful prediction/);
  const fusion = historicalRecord(ALL_RECORDS.find(r => r.id === "FR-AM-0004"));
  assert.equal(fusion.instances.length, 7);
  const economics = fusion.instances.find(i => i.id === "IN-005");
  assert.equal(economics.sources[1].doi, "10.1016/j.enpol.2023.113511");
  assert.match(economics.sources[1].citation, /Energy Policy 177 \(2023\) 113511/);
});

test("ratified overlay covers 34 unique assignments with preserved stored codes", () => {
  assert.equal(VERIFICATION_STAGE_REVIEWS.length, 34);
  assert.equal(
    new Set(VERIFICATION_STAGE_REVIEWS.map((review) => review.id)).size,
    34,
  );

  for (const review of VERIFICATION_STAGE_REVIEWS) {
    assert.equal("authorityUrl" in review, false, `${review.id} exposes authorityUrl`);
    const record = ALL_RECORDS.find((candidate) => candidate.id === review.recordId);
    assert.ok(record, review.recordId);
    const stored = record.assessments.find(
      (assessment) => assessment.id === review.assessmentId,
    );
    assert.ok(stored, review.id);
    assert.equal(stored.verificationStage, review.storedStage, review.id);
  }
});

test("corrections affect derived interpretation without mutating assessments", () => {
  const record = ALL_RECORDS.find((candidate) => candidate.id === "FR-AM-0001");
  const stored = record.assessments.find((assessment) => assessment.id === "AS-003");
  const derived = getAssessmentHistory(record).find(
    (assessment) => assessment.id === "AS-003",
  );

  assert.equal(stored.verificationStage, "VS-05");
  assert.equal(derived.verificationStage, "VS-04");
  assert.equal(derived.verificationStageProvenance.storedStage, "VS-05");
  assert.equal("authorityUrl" in derived.verificationStageProvenance, false);
  assert.equal(getCurrentAssessment(record).id, "AS-006");
  assert.equal(getCurrentAssessment(record).verificationStage, "VS-04");
});

test("LAD-001 preserves recorded dates while deriving historical chronology for FR-AM-0001", () => {
  const record = ALL_RECORDS.find((candidate) => candidate.id === "FR-AM-0001");
  const history = getAssessmentHistory(record);

  assert.deepEqual(
    record.assessments.map((assessment) => assessment.date),
    ["2024-01-15", "2024-01-15", "2024-01-15", "2026-09-08", "2026-09-08", "2026-11-15"],
  );
  assert.deepEqual(
    history.map((assessment) => assessment.recordedDate),
    ["2024-01-15", "2024-01-15", "2024-01-15", undefined, undefined, undefined],
  );
  assert.deepEqual(
    history.map((assessment) => assessment.date),
    ["Mar 1989", "Apr–Nov 1989", "2004 or earlier", "2026-09-08", "2026-09-08", "2026-11-15"],
  );

  const stages = getVerificationStages(record);
  assert.equal(stages.find((stage) => stage.vsCode === "VS-01").date, "Mar 1989");
  assert.equal(stages.find((stage) => stage.vsCode === "VS-04").date, "2026-11-15");
  assert.equal(stages.find((stage) => stage.vsCode === "VS-04").status, "current");
  assert.equal(stages.find((stage) => stage.vsCode === "VS-05").date, "2026-09-08");
  assert.equal(stages.find((stage) => stage.vsCode === "VS-05").status, "reached");
  assert.equal(getStateEnteredDate(record), "2004 or earlier");
});

test("LAD-001 historical dates carry bounded precision and evidence-instance provenance", () => {
  assert.equal(HISTORICAL_EFFECTIVE_DATES.length, 15);
  assert.deepEqual(
    HISTORICAL_EFFECTIVE_DATES.map(({ recordId, assessmentId }) => `${recordId}:${assessmentId}`),
    ["FR-QE-0002:AS-001", "FR-AM-0003:AS-001", "FR-BT-0004:AS-001", "FR-QE-0003:AS-001", "FR-QE-0008:AS-001", "FR-AI-0001:AS-001", "FR-QE-0005:AS-001", "FR-AI-0002:AS-001", "FR-AM-0002:AS-001", "FR-BT-0001:AS-001", "FR-QE-0004:AS-001", "FR-AI-0008:AS-001", "FR-AM-0001:AS-001", "FR-AM-0001:AS-002", "FR-AM-0001:AS-003"],
  );

  for (const entry of HISTORICAL_EFFECTIVE_DATES) {
    const record = ALL_RECORDS.find((candidate) => candidate.id === entry.recordId);
    const instanceIds = new Set(record.instances.map((instance) => instance.id));
    assert.ok(entry.precision);
    assert.ok(entry.basis.length > 0);
    for (const instanceId of entry.basis) {
      assert.ok(instanceIds.has(instanceId), `${entry.assessmentId} basis ${instanceId}`);
    }
  }

  assert.equal(
    getHistoricalEffectiveDate("FR-AM-0001", "AS-003").precision,
    "upper-bound-year",
  );
});

test("three-record date pilot qualifies history while preserving every canonical record field", () => {
  const receipt = JSON.parse(readFileSync(new URL("../../docs/reviews/LEGACY-DATE-PILOT-STEP-5B-2026-10-19.json", import.meta.url)));
  assert.deepEqual(receipt.records.map(entry => entry.recordId), ["FR-QE-0002", "FR-AM-0003", "FR-BT-0004"]);
  for (const entry of receipt.records) {
    let record = historicalRecord(ALL_RECORDS.find(record => record.id === entry.recordId));
    // Reverse the bounded D111 repair before replaying the D79 checkpoint.
    if (entry.recordId === "FR-AM-0003" && record.provenanceReviewId === "LPR-001-D111") {
      const restored = structuredClone(record);
      const instance = restored.instances.find(({ id }) => id === "IN-007");
      const corrected = "and report that any contribution to pairing on the scale of the bare on-site interaction U is negligible";
      const historical = ", with no pair-forming or pair-breaking processes on the scale of the bare on-site interaction U";
      assert.ok(instance.description.includes(` ${corrected}`));
      instance.description = instance.description.replace(` ${corrected}`, historical);
      assert.equal(restored.mutationLog[0]?.id, "M-014");
      assert.equal(restored.mutationLog[0]?.field, "provenance_correction");
      restored.mutationLog = restored.mutationLog.slice(1);
      restored.lastProvenanceReview = "2026-11-13";
      restored.provenanceReviewId = "LPR-001-D79";
      restored.provenanceOutcome = "verified";
      restored.provenanceRepairStatus = "not_required";
      record = restored;
    }
    // The October date-pilot receipt predates D79. Reconstruct the exact
    // pre-D79 governed metadata before comparing its frozen canonical hash.
    if (entry.recordId === "FR-AM-0003" && record.provenanceReviewId === "LPR-001-D79") {
      const restored = structuredClone(record);
      assert.equal(restored.mutationLog[0]?.id, "M-013");
      assert.equal(restored.mutationLog[0]?.field, "provenance_review");
      restored.mutationLog = restored.mutationLog.slice(1);
      restored.lastProvenanceReview = "2026-10-09";
      restored.provenanceReviewId = "LPR-001-D46";
      assert.equal(restored.provenanceOutcome, "verified");
      assert.equal(restored.provenanceRepairStatus, "not_required");
      record = restored;
    }
    assert.equal(createHash("sha256").update(JSON.stringify(record)).digest("hex"), entry.canonicalRecordHash);
    const history = getAssessmentHistory(record);
    assert.equal(history[0].date, "date uncertain (legacy)");
    assert.equal(history[0].recordedDate, "2024-01-15");
    assert.equal(history[0].historicalEffectiveDate.precision, "unknown");
    assert.equal(getStateEnteredDate(record), "date uncertain (legacy)");
    assert.equal(getCompactAssessmentTrajectory(record).currentStateEnteredDate, "date uncertain (legacy)");
    assert.equal(getCardAssessmentHistory(record).states[0].date, "date uncertain (legacy)");
    assert.equal(sortKey(getRegisterRow(record).sortDate), "");
    assert.doesNotMatch(getRegisterRow(record).reason, /2024-01-15/);
    assert.equal(getCurrentAssessment(record).date, record.assessments.at(-1).date);
    assert.ok(getVerificationStages(record).some(stage => stage.date === "date uncertain (legacy)"));
    assert.deepEqual(getTransitionFeed(record), []);
  }
  const otherRecords = HISTORICAL_EFFECTIVE_DATES.filter(entry => !receipt.records.some(record => record.recordId === entry.recordId));
  assert.deepEqual([...new Set(otherRecords.map(entry => entry.recordId))].sort(), ["FR-AI-0001", "FR-AI-0002", "FR-AI-0008", "FR-AM-0001", "FR-AM-0002", "FR-BT-0001", "FR-QE-0003", "FR-QE-0004", "FR-QE-0005", "FR-QE-0008"].sort());
});


test("FIP-A02 date-only qualification preserves canonical history and interpretation for four records", () => {
  for (const id of ["FR-QE-0003", "FR-QE-0008", "FR-AI-0001", "FR-QE-0005"]) {
    const record = ALL_RECORDS.find(r => r.id === id);
    const original = JSON.stringify(record);
    const before = getTransitionFeed(record);
    const canonicalFirst = record.assessments[0];
    const history = getAssessmentHistory(record);
    const first = history[0];
    const overlay = getHistoricalEffectiveDate(id, "AS-001");
    assert.equal(overlay.precision, "unknown");
    assert.equal(first.id, "AS-001");
    assert.equal(first.date, "date uncertain (legacy)");
    assert.equal(first.recordedDate, "2024-01-15");
    assert.equal(canonicalFirst.date, "2024-01-15");
    assert.equal(first.pressureState, canonicalFirst.pressureState);
    assert.equal(first.verificationStage,
      getVerificationStageReview(id, "AS-001")?.reconstructedStage ?? canonicalFirst.verificationStage);
    assert.equal(getCardAssessmentHistory(record).states[0].date, "date uncertain (legacy)");
    assert.equal(getStateEnteredDate(record), "date uncertain (legacy)");
    assert.equal(getCurrentAssessment(record).date, record.assessments.at(-1).date);
    assert.deepEqual(getTransitionFeed(record), before);
    assert.equal(JSON.stringify(record), original);
  }
});


test("F1-04 four approved AS-001 display dates preserve immutable canonical and current assessments", () => {
  const targetBasis = [
    ["FR-AI-0002", "IN-005"],
    ["FR-AM-0002", "IN-004"],
    ["FR-BT-0001", "IN-003"],
    ["FR-QE-0004", "IN-004"],
  ];
  const keys = HISTORICAL_EFFECTIVE_DATES.map(x => `${x.recordId}:${x.assessmentId}`);
  assert.equal(new Set(keys).size, keys.length);

  for (const [id, expectedBasis] of targetBasis) {
    const record = ALL_RECORDS.find(r => r.id === id);
    assert.ok(record, id);
    const storedBefore = JSON.stringify(record);
    const transitions = getTransitionFeed(record);
    const original = record.assessments[0];
    const overlay = getHistoricalEffectiveDate(id, "AS-001");
    const history = getAssessmentHistory(record);
    const first = history[0];
    const current = getCurrentAssessment(record);
    const card = getCardAssessmentHistory(record);

    assert.deepEqual(overlay.basis, [expectedBasis]);
    assert.equal(overlay.precision, "unknown");
    assert.equal(overlay.value, "date uncertain (legacy)");
    assert.ok(record.instances.some(instance => instance.id === expectedBasis));
    assert.equal(first.id, "AS-001");
    assert.equal(first.date, "date uncertain (legacy)");
    assert.equal(first.recordedDate, "2024-01-15");
    assert.equal(first.historicalEffectiveDate.precision, "unknown");
    assert.equal(original.date, "2024-01-15");
    assert.equal(record.claim.openedDate, "2024-01-15");
    assert.equal(first.pressureState, original.pressureState);
    assert.equal(first.verificationStage,
      getVerificationStageReview(id, "AS-001")?.reconstructedStage ?? original.verificationStage);
    assert.deepEqual(history.slice(1).map(a => a.date), record.assessments.slice(1).map(a => a.date));
    assert.equal(current.id, record.assessments.at(-1).id);
    assert.equal(current.date, record.assessments.at(-1).date);
    assert.equal(card.assessmentCount, record.assessments.length);
    assert.equal(card.currentDate, current.date);
    assert.equal(card.states[0].date, "date uncertain (legacy)");
    assert.deepEqual(getTransitionFeed(record), transitions);
    assert.equal(JSON.stringify(record), storedBefore);
    assert.doesNotMatch(getRegisterRow(record).reason, /2024-01-15/);
    assert.ok(getCompactAssessmentTrajectory(record));
    assert.ok(getVerificationStages(record).length > 0);
  }
});

test("AI-0008 stage correction preserves historical assignments without a false 2024 operation date", () => {
  const record = ALL_RECORDS.find(r => r.id === "FR-AI-0008");
  const history = getAssessmentHistory(record);
  assert.deepEqual(record.assessments.map(a => a.verificationStage), ["VS-03", "VS-03", "VS-03", "VS-05", "VS-04"]);
  assert.deepEqual(history.map(a => a.verificationStage), ["VS-05", "VS-03", "VS-03", "VS-05", "VS-04"]);
  assert.equal(history[0].recordedDate, "2024-01-15");
  assert.equal(history[0].historicalEffectiveDate.precision, "unknown");
  assert.equal(history[0].date, "date uncertain (legacy)");
  assert.equal(getCurrentAssessment(record).changeKind, "verification_stage_correction");
  assert.equal(getCurrentAssessment(record).pressureState, "fragmenting");
  const current = getVerificationStages(record).find(s => s.status === "current");
  assert.equal(current.vsCode, "VS-04");
  assert.equal(current.date, "2026-12-05");
  assert.deepEqual(getTransitionFeed(record), []);
});

test("historically unverified entries retain their stored stage", () => {
  const record = ALL_RECORDS.find((candidate) => candidate.id === "FR-QE-0004");
  const derived = getAssessmentHistory(record).find(
    (assessment) => assessment.id === "AS-001",
  );

  assert.equal(derived.verificationStage, "VS-04");
  assert.equal(
    derived.verificationStageProvenance.disposition,
    "historically-unverified",
  );
  assert.equal(
    getVerificationStageReview("FR-QE-0004", "AS-001").reconstructedStage,
    null,
  );
});

test("non-reference records remain outside LAD-001 date semantics", () => {
  const record = ALL_RECORDS.find((candidate) => candidate.id === "FR-QE-0001");
  const current = getCurrentAssessment(record);

  assert.equal(
    HISTORICAL_EFFECTIVE_DATES.some((entry) => entry.recordId === "FR-QE-0001"),
    false,
  );
  assert.equal(getHistoricalEffectiveDate("FR-QE-0001", current.id), null);
  assert.equal(current.recordedDate, undefined);
  assert.equal(current.historicalEffectiveDate, undefined);
});

test("FR-QE-0001 remains outside the legacy stage overlay", () => {
  assert.equal(
    VERIFICATION_STAGE_REVIEWS.some((review) => review.recordId === "FR-QE-0001"),
    false,
  );
  const record = ALL_RECORDS.find((candidate) => candidate.id === "FR-QE-0001");
  assert.equal(getCurrentAssessment(record).verificationStage, "VS-04");
  assert.equal(getCurrentAssessment(record).verificationStageProvenance, undefined);
});

test("historical pending challenge remains inspectable but resolved decision does not qualify the latest assessment", () => {
  const record = ALL_RECORDS.find(r => r.id === "FR-AI-0008");
  const before = JSON.stringify(record);
  const current = getCurrentAssessment(record);
  assert.equal(record.assessments.length, 5);
  assert.equal(record.assessments.at(-2).id, "AS-004");
  assert.equal(record.assessments.at(-2).verificationStage, "VS-05");
  assert.equal(record.verificationStageChallenges[0].assessmentId, "AS-004");
  assert.equal(record.verificationStageChallenges[0].status, "awaiting_operator_decision");
  assert.equal(record.verificationStageChallenges[1].resolvesChallengeId, "VSC-001");
  assert.equal(record.verificationStageChallenges[1].status, "resolved");
  assert.equal(current.id, "AS-005");
  assert.equal(current.verificationStage, "VS-04");
  assert.equal(current.verificationStageChallenge, undefined);
  assert.equal(getTransitionFeed(record).length, 0);
  assert.equal(JSON.stringify(record), before);
});

