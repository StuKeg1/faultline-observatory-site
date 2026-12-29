// Test-only reconstruction. Current runtime records are never replaced.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
const receipt=JSON.parse(readFileSync(new URL('../../docs/reviews/POST-24-OCTOBER-HISTORICAL-CHECKPOINTS.json',import.meta.url)));
const hash=o=>createHash('sha256').update(JSON.stringify(o)).digest('hex');
// FIP-A03 appends a prospective stage correction. Frozen 24-Oct receipts
// must continue to compare against their original snapshot, never a later AS.
function withoutFipA03StageCorrection(record) {
  if (record.id !== "FR-AM-0005" || record.assessments.at(-1)?.id !== "AS-005") return record;
  assert.equal(record.assessments.at(-1).changeKind, "verification_stage_correction");
  assert.equal(record.assessments.at(-1).verificationStage, "VS-04");
  assert.equal(record.assessments.at(-1).pressureState, "collapsed");
  assert.equal(record.mutationLog[0]?.id, "M-022");
  assert.equal(record.mutationLog[0]?.field, "assessment_correction");
  assert.equal(record.assessments.at(-2)?.id, "AS-004");
  assert.equal(record.mutationLog[1]?.id, "M-021");
  return { ...record, assessments: record.assessments.slice(0, -1), mutationLog: record.mutationLog.slice(1) };
}
// D94 is a provenance review with an unresolved bibliographic discrepancy.
// Reconstruct the exact D62 predecessor for frozen historical checks only.
// Test-only rewind of the approved IN-007 source-fidelity repair (M-018).
// Frozen checkpoints must see the exact pre-repair instance and mutation order.
function withoutRogueV2Repair(record) {
  if (record.id !== "FR-AI-0003" || record.mutationLog[0]?.id !== "M-018") return record;
  assert.equal(record.mutationLog[0].field, "reference_corrected");
  const restored = structuredClone(record);
  const instance = restored.instances.find(item => item.id === "IN-007");
  assert.ok(instance, "ROGUE IN-007 must exist");
  const revised = "high shutdown-rewiring rates among some tested models. The revised version qualifies the capability relationship: independent task capability does not itself guarantee corrigibility, and task success alone does not establish a general causal increase in human-control overrides.";
  const original = "an association between task success and human-control override rate, and high shutdown-rewiring rates among some high-performing models.";
  assert.ok(instance.description.includes(revised));
  instance.description = instance.description.replace(revised, original);
  assert.equal(instance.sources.length, 1);
  assert.equal(instance.sources[0].citation, "Tien, J. et al. (2026), ROGUE: Evaluating Corrigibility Failures in Frontier Computer-Use Agents, arXiv:2606.00341v2 (1 October 2026); v1 (29 May 2026): ROGUE: Misaligned Agent Behavior Arising from Ordinary Computer Use.");
  instance.sources[0].citation = "Tien, J. et al. (2026), ROGUE: Misaligned Agent Behavior Arising from Ordinary Computer Use, arXiv:2606.00341.";
  assert.equal(instance.sources[0].locator, "v2 abstract, benchmark design and results; v1 original title and interpretation");
  instance.sources[0].locator = "Abstract; benchmark design; results";
  restored.mutationLog.shift();
  return restored;
}
// D95 is a provenance-only PASS; restore the D63 predecessor in frozen checks.
// D96 is a provenance-only PASS; rewind its governed marker for frozen historical receipts.
// D97 is a provenance-only PASS; reconstruct D65 for frozen historical receipts.
// D98 is a provenance-only PASS; rewind the D66 predecessor for frozen historical receipts.
// Rewind the prospective D99 closure before restoring earlier historical receipts.
// Frozen snapshots must continue to show the original unresolved D99 outcome.
function withoutD99Closure(record) {
  if (record.id !== "FR-AM-0005" || record.mutationLog[0]?.id !== "M-027") return record;
  assert.equal(record.mutationLog[0].field, "provenance_review_completed");
  assert.equal(record.provenanceReviewId, "LPR-001-D99");
  assert.equal(record.lastProvenanceReview, "2026-12-06");
  assert.equal(record.provenanceOutcome, "discrepancies_corrected");
  assert.equal(record.provenanceRepairStatus, "completed");
  const restored = structuredClone(record);
  restored.provenanceOutcome = "discrepancies_found";
  restored.provenanceRepairStatus = "pending";
  restored.mutationLog.shift();
  return restored;
}
// Test-only rewind of M-026 sourceReference author spelling, before M-025
// and M-024 rewinds. Preserve the prior checkpoint, never mutate snapshots.
function withoutD99ResidualAuthorCorrection(record) {
  if (record.id !== "FR-AM-0005" || record.mutationLog[0]?.id !== "M-026") return record;
  assert.equal(record.mutationLog[0].field, "editorial_correction");
  const in002 = record.instances.find(item => item.id === "IN-002");
  assert.ok(in002);
  assert.equal(in002.sourceReference, "Guo, Li and Jia (2023), LK-99-like sample tests; Kumar et al. (2023), independent LK-99 negative replication; Nature (2023) synthesis");
  const restored = structuredClone(record);
  restored.instances.find(item => item.id === "IN-002").sourceReference =
    "Guo, Li and Jia (2023), LK-99-like sample tests; Karn et al. (2023), independent LK-99 negative replication; Nature (2023) synthesis";
  restored.mutationLog.shift();
  return restored;
}
// Test-only rewind of the post-receipt IN-001 vector metadata correction.
// Restore the exact old vector before D99 source and provenance rewinds;
// frozen historical receipts must never be rewritten to reflect a later label.
function withoutIn001VectorCorrection(record) {
  if (record.id !== "FR-AM-0005" || record.mutationLog[0]?.id !== "M-025") return record;
  assert.equal(record.mutationLog[0].field, "vector_corrected");
  assert.equal(record.instances[0]?.id, "IN-001");
  assert.deepEqual(record.instances[0].vectors, [
    "contesting--both-claims-retracted-data-integrity-and-provenance-concerns",
  ]);
  const restored = structuredClone(record);
  restored.instances[0].vectors = ["contesting--data-manipulation-both-papers-retracted"];
  restored.mutationLog.shift();
  return restored;
}
// Test-only rewind of proposed M-024 attribution-only update. Retain exact
// pre-repair citation objects so frozen 24-Oct receipts remain unchanged.
function withoutD99SourceAttribution(record) {
  if (record.id !== "FR-AM-0005" || record.mutationLog[0]?.id !== "M-024") return record;
  assert.equal(record.mutationLog[0].field, "source_attribution_correction");
  const prior = {
  "IN-002": { sourceReference: "Nature reporting and peer-reviewed LK-99 replication studies (2023)",
sources: [
        { citation: "Nature, ‘The search for room-temperature superconductors is heating up’ (2023)", locator: "Replication activity and absence of confirmed LK-99 superconductivity" },
        { citation: "Guo et al., ‘Pressure-induced zero resistance in a three-dimensional topological material’ is not LK-99 evidence; LK-99 replication literature finds no superconducting transition", locator: "Candidate-specific negative replication evidence" },
      ], },
  "IN-004": { sourceReference: "Post-LK-99 methodological commentary and replication literature",
sources: [
        { citation: "Nature Physics, commentary on the LK-99 episode and standards of evidence for superconductivity claims (2023)", locator: "Methodological scrutiny; not a formal universal three-signature rule" },
      ], },
  "IN-005": { sourceReference: "Candidate-specific replication and retraction evidence represented in IN-001 and IN-002",
sources: [
        { citation: "Nature reporting and peer-reviewed replication literature on LK-99; Nature retraction notices for Dias-associated claims", locator: "No represented candidate independently reproduced by 2024" },
      ], },
  "IN-006": { qualifiedEvent: "2025–26 activity — nickelate stabilisation, a new high-pressure record claim, and a field-wide roadmap",
sourceReference: "Stanford/SLAC nickelate Nature publication (Dec 2024); LaSc₂H₂₄ preprint submitted 29 Sep 2025",
sources: [
        { citation: "SLAC National Accelerator Laboratory, nickelate superconductivity announcement (4 Feb 2025)", locator: "Ambient-pressure nickelate stability; transition temperature far below room temperature" },
        { citation: "LaSc₂H₂₄ high-temperature-superconductivity preprint (submitted 29 Sep 2025)", locator: "195–266 GPa; onset up to 298 K; resistance, field suppression and thirteen repeat runs; no independent replication" },
      ], }
  };
  const restored = structuredClone(record);
  for (const [id, oldFields] of Object.entries(prior)) {
    const instance = restored.instances.find(item => item.id === id);
    assert.ok(instance, id + ": original instance must exist");
    Object.assign(instance, oldFields);
  }
  restored.mutationLog.shift();
  return restored;
}
// D99 is a review-only marker; preserve D67's pending discrepancies in frozen snapshots.
function withoutD99(record) {
  if (record.id !== "FR-AM-0005" || record.provenanceReviewId !== "LPR-001-D99") return record;
  assert.equal(record.mutationLog[0]?.id, "M-023");
  assert.equal(record.mutationLog[0]?.field, "provenance_review");
  assert.equal(record.provenanceOutcome, "discrepancies_found");
  assert.equal(record.provenanceRepairStatus, "pending");
  const restored = structuredClone(record);
  restored.lastProvenanceReview = "2026-10-31";
  restored.provenanceReviewId = "LPR-001-D67";
  restored.mutationLog.shift();
  return restored;
}
function withoutD98(record) {
  if (record.id !== "FR-AM-0004" || record.provenanceReviewId !== "LPR-001-D98") return record;
  assert.equal(record.mutationLog[0]?.id, "M-027");
  assert.equal(record.mutationLog[0]?.field, "provenance_review");
  assert.equal(record.provenanceOutcome, "verified");
  assert.equal(record.provenanceRepairStatus, "not_required");
  const restored = structuredClone(record);
  restored.lastProvenanceReview = "2026-10-30";
  restored.provenanceReviewId = "LPR-001-D66";
  restored.provenanceOutcome = "discrepancies_corrected";
  restored.provenanceRepairStatus = "completed";
  restored.mutationLog.shift();
  return restored;
}
function withoutD97(record) {
  if (record.id !== "FR-QE-0004" || record.provenanceReviewId !== "LPR-001-D97") return record;
  assert.equal(record.mutationLog[0]?.id, "M-023");
  assert.equal(record.mutationLog[0]?.field, "provenance_review");
  assert.equal(record.provenanceOutcome, "verified");
  assert.equal(record.provenanceRepairStatus, "not_required");
  const restored = structuredClone(record);
  restored.lastProvenanceReview = "2026-10-29";
  restored.provenanceReviewId = "LPR-001-D65";
  restored.provenanceOutcome = "discrepancies_corrected";
  restored.provenanceRepairStatus = "completed";
  restored.mutationLog.shift();
  return restored;
}
function withoutD96(record) {
  if (record.id !== "FR-QE-0003" || record.provenanceReviewId !== "LPR-001-D96") return record;
  assert.equal(record.mutationLog[0]?.id, "M-024");
  assert.equal(record.mutationLog[0]?.field, "provenance_review");
  assert.equal(record.provenanceOutcome, "verified");
  assert.equal(record.provenanceRepairStatus, "not_required");
  const restored = structuredClone(record);
  restored.lastProvenanceReview = "2026-10-28";
  restored.provenanceReviewId = "LPR-001-D64";
  restored.provenanceOutcome = "discrepancies_corrected";
  restored.provenanceRepairStatus = "completed";
  restored.mutationLog.shift();
  return restored;
}
function withoutD95(record) {
  if (record.id !== "FR-QE-0001" || record.provenanceReviewId !== "LPR-001-D95") return record;
  assert.equal(record.mutationLog[0]?.id, "M-013");
  assert.equal(record.mutationLog[0]?.field, "provenance_review");
  assert.equal(record.mutationLog[0]?.from, "LPR-001-D63");
  assert.equal(record.mutationLog[0]?.to, "LPR-001-D95");
  assert.equal(record.provenanceOutcome, "verified");
  assert.equal(record.provenanceRepairStatus, "not_required");
  const restored = structuredClone(record);
  restored.lastProvenanceReview = "2026-10-27";
  restored.provenanceReviewId = "LPR-001-D63";
  restored.mutationLog.shift();
  return restored;
}
function withoutD94(record) {
  if (record.id !== "FR-AI-0003" || record.provenanceReviewId !== "LPR-001-D94") return record;
  assert.equal(record.mutationLog[0]?.id, "M-017");
  assert.equal(record.mutationLog[0]?.field, "provenance_review");
  assert.equal(record.mutationLog[0]?.from, "LPR-001-D62");
  assert.equal(record.mutationLog[0]?.to, "LPR-001-D94");
  assert.equal(record.provenanceOutcome, "discrepancies_found");
  assert.equal(record.provenanceRepairStatus, "pending");
  const restored = structuredClone(record);
  restored.lastProvenanceReview = "2026-10-26";
  restored.provenanceReviewId = "LPR-001-D62";
  restored.provenanceOutcome = "verified";
  restored.provenanceRepairStatus = "not_required";
  restored.mutationLog.shift();
  return restored;
}
// D93 is a provenance-only PASS after the historical checkpoint.
function withoutD93(record) {
  if (record.id !== "FR-AI-0001" || record.provenanceReviewId !== "LPR-001-D93") return record;
  assert.equal(record.mutationLog[0]?.id, "M-020");
  assert.equal(record.mutationLog[0]?.field, "provenance_review");
  assert.equal(record.mutationLog[0]?.from, "LPR-001-D61");
  assert.equal(record.mutationLog[0]?.to, "LPR-001-D93");
  assert.equal(record.provenanceOutcome, "verified");
  assert.equal(record.provenanceRepairStatus, "not_required");
  const restored = structuredClone(record);
  restored.lastProvenanceReview = "2026-10-25";
  restored.provenanceReviewId = "LPR-001-D61";
  restored.mutationLog.shift();
  return restored;
}
// D91 is a later provenance-only PASS. Restore its D59 predecessor for
// frozen historical checkpoint tests; never modify the canonical record.
function withoutD91(record) {
  if (record.id !== "FR-BT-0007" || record.provenanceReviewId !== "LPR-001-D91") return record;
  assert.equal(record.mutationLog[0]?.id, "M-009");
  assert.equal(record.mutationLog[0]?.field, "provenance_review");
  assert.equal(record.mutationLog[0]?.from, "LPR-001-D59");
  assert.equal(record.mutationLog[0]?.to, "LPR-001-D91");
  assert.equal(record.provenanceOutcome, "verified");
  assert.equal(record.provenanceRepairStatus, "not_required");
  const restored = structuredClone(record);
  restored.lastProvenanceReview = "2026-10-23";
  restored.provenanceReviewId = "LPR-001-D59";
  restored.mutationLog.shift();
  return restored;
}
// D90 is a prospective provenance-only PASS. Frozen historical checkpoint
// assertions must see the exact D58 predecessor; canonical data is unchanged.
function withoutD90(record) {
  if (record.id !== "FR-BT-0006" || record.provenanceReviewId !== "LPR-001-D90") return record;
  assert.equal(record.mutationLog[0]?.id, "M-010");
  assert.equal(record.mutationLog[0]?.field, "provenance_review");
  assert.equal(record.mutationLog[0]?.from, "LPR-001-D58");
  assert.equal(record.mutationLog[0]?.to, "LPR-001-D90");
  assert.equal(record.provenanceOutcome, "verified");
  assert.equal(record.provenanceRepairStatus, "not_required");
  const restored = structuredClone(record);
  restored.lastProvenanceReview = "2026-10-22";
  restored.provenanceReviewId = "LPR-001-D58";
  restored.mutationLog.shift();
  return restored;
}
// D89 is a later provenance-only PASS; restore its exact D57 predecessor
// for frozen historical receipts without modifying the canonical record.
function withoutD89(record) {
  if (record.id !== "FR-BT-0005" || record.provenanceReviewId !== "LPR-001-D89") return record;
  assert.equal(record.mutationLog[0]?.id, "M-012");
  assert.equal(record.mutationLog[0]?.field, "provenance_review");
  assert.equal(record.mutationLog[0]?.from, "LPR-001-D57");
  assert.equal(record.mutationLog[0]?.to, "LPR-001-D89");
  assert.equal(record.provenanceOutcome, "verified");
  assert.equal(record.provenanceRepairStatus, "not_required");
  const restored = structuredClone(record);
  restored.lastProvenanceReview = "2026-10-21";
  restored.provenanceReviewId = "LPR-001-D57";
  restored.mutationLog.shift();
  return restored;
}
// D88 is a later provenance-only PASS. Reconstruct the D56 predecessor
// solely for frozen historical receipts; canonical content stays untouched.
function withoutD88(record) {
  if (record.id !== "FR-QE-0008" || record.provenanceReviewId !== "LPR-001-D88") return record;
  assert.equal(record.mutationLog[0]?.id, "M-023");
  assert.equal(record.mutationLog[0]?.field, "provenance_review");
  assert.equal(record.mutationLog[0]?.from, "LPR-001-D56");
  assert.equal(record.mutationLog[0]?.to, "LPR-001-D88");
  assert.equal(record.provenanceOutcome, "verified");
  assert.equal(record.provenanceRepairStatus, "not_required");
  const restored = structuredClone(record);
  restored.lastProvenanceReview = "2026-10-20";
  restored.provenanceReviewId = "LPR-001-D56";
  restored.mutationLog.shift();
  return restored;
}
// D87 provenance-only completion and IN-001 source enrichment postdate
// frozen historical checkpoint receipts. Restore exact predecessor in tests.
function withoutD87(record) {
  if (record.id !== "FR-BT-0003" || record.provenanceReviewId !== "LPR-001-D87") return record;
  assert.equal(record.mutationLog[0]?.id, "M-011");
  assert.equal(record.mutationLog[0]?.field, "provenance_review");
  assert.equal(record.mutationLog[0]?.from, "LPR-001-D55");
  assert.equal(record.mutationLog[0]?.to, "LPR-001-D87");
  const restored = structuredClone(record);
  restored.lastProvenanceReview = "2026-10-19";
  restored.provenanceReviewId = "LPR-001-D55";
  restored.mutationLog.shift();
  const instance = restored.instances.find(item => item.id === "IN-001");
  assert.equal(instance?.sources?.length, 2);
  delete instance.sources;
  return restored;
}
// D86 is a later provenance-only PASS; reconstruct its predecessor for
// frozen October checkpoint hashes without modifying the canonical record.
function withoutD86(record) {
  if (record.id !== "FR-BT-0002" || record.provenanceReviewId !== "LPR-001-D86") return record;
  assert.equal(record.mutationLog[0]?.id, "M-021");
  assert.equal(record.mutationLog[0]?.field, "provenance_review");
  assert.equal(record.mutationLog[0]?.from, "LPR-001-D54");
  assert.equal(record.mutationLog[0]?.to, "LPR-001-D86");
  assert.equal(record.provenanceOutcome, "verified");
  assert.equal(record.provenanceRepairStatus, "not_required");
  const restored = structuredClone(record);
  restored.lastProvenanceReview = "2026-10-18";
  restored.provenanceReviewId = "LPR-001-D54";
  restored.mutationLog.shift();
  return restored;
}
// D85 is a later provenance-only REVIEW REQUIRED completion. Reconstruct its
// predecessor for frozen October checkpoints; do not alter canonical metadata.
function withoutD85(record) {
  if (record.id !== "FR-BT-0001" || record.provenanceReviewId !== "LPR-001-D85") return record;
  assert.equal(record.mutationLog[0]?.id, "M-014");
  assert.equal(record.mutationLog[0]?.field, "provenance_review");
  assert.equal(record.mutationLog[0]?.from, "LPR-001-D53");
  assert.equal(record.mutationLog[0]?.to, "LPR-001-D85 REVIEW REQUIRED");
  assert.equal(record.provenanceOutcome, "discrepancies_found");
  assert.equal(record.provenanceRepairStatus, "pending");
  const restored = structuredClone(record);
  restored.lastProvenanceReview = "2026-10-17";
  restored.provenanceReviewId = "LPR-001-D53";
  restored.provenanceOutcome = "verified";
  restored.provenanceRepairStatus = "not_required";
  restored.mutationLog.shift();
  return restored;
}
// Strip the two later evidence admissions before reconstructing D83.
function withoutBatteryEvidenceAdmissions(record) {
  if (record.id !== "FR-AM-0006" || record.mutationLog[0]?.id !== "M-023") return record;
  assert.deepEqual(record.mutationLog.slice(0, 2).map(({ id, field, to }) => [id, field, to]), [
    ["M-023", "instance_appended", "IN-009"],
    ["M-022", "instance_appended", "IN-008"],
  ]);
  assert.deepEqual(record.instances.slice(-2).map(({ id }) => id), ["IN-008", "IN-009"]);
  return { ...record, instances: record.instances.slice(0, -2), mutationLog: record.mutationLog.slice(2) };
}
// D83 is a later provenance-only review; reconstruct its exact predecessor for
// frozen October hashes. This helper affects tests only, not canonical records.
function withoutD83(record) {
  if (record.id !== "FR-AM-0006" || record.provenanceReviewId !== "LPR-001-D83") return record;
  assert.equal(record.mutationLog[0]?.id, "M-021");
  assert.equal(record.mutationLog[0]?.field, "provenance_review");
  assert.equal(record.mutationLog[0]?.from, "LPR-001-D51");
  assert.equal(record.mutationLog[0]?.to, "LPR-001-D83");
  const restored = structuredClone(record);
  restored.lastProvenanceReview = "2026-10-15";
  restored.provenanceReviewId = "LPR-001-D51";
  restored.mutationLog.shift();
  for (const id of ["IN-002", "IN-004", "IN-006"]) {
    const item = restored.instances.find(instance => instance.id === id);
    assert.ok(item?.sources?.length, `D83 sources missing for ${id}`);
    delete item.sources;
  }
  return restored;
}
const priorMutationOrder = {
  "FR-AI-0004": ["M-014", "M-015"],
  "FR-AI-0005": ["M-012", "M-013"],
  "FR-AI-0006": ["M-016", "M-020", "M-019", "M-018"],
};

// Restore the exact pre-cleanup sequence for frozen historical receipts.
function withoutMutationOrderCleanup(record) {
  const priorOrder = priorMutationOrder[record.id];
  if (!priorOrder) return record;

  const [restoration, ...laterMutations] = priorOrder;
  const log = record.mutationLog;
  const index = log.findIndex(entry => entry.id === laterMutations[0]);
  assert.ok(index > 0, `${record.id}: expected mutation block is missing`);
  if (log[index - 1].id === restoration) return record;

  const end = index + priorOrder.length;
  const block = log.slice(index, end);
  assert.deepEqual(block.map(entry => entry.id), [...laterMutations, restoration]);
  return {
    ...record,
    mutationLog: [...log.slice(0, index), block.at(-1), ...block.slice(0, -1), ...log.slice(end)],
  };
}

// D100 is an append-only provenance PASS; reconstruct D68 for frozen receipts.
// This test-only rewind must not change the canonical record.
function withoutD100(record) {
  if (record.id !== "FR-BT-0004" || record.provenanceReviewId !== "LPR-001-D100") return record;
  assert.equal(record.mutationLog[0]?.id, "M-021");
  assert.equal(record.mutationLog[0]?.field, "provenance_review");
  assert.equal(record.mutationLog[0]?.from, "LPR-001-D68 discrepancies_corrected / completed");
  assert.equal(record.mutationLog[0]?.to, "LPR-001-D100 verified / not_required");
  assert.equal(record.provenanceOutcome, "verified");
  assert.equal(record.provenanceRepairStatus, "not_required");
  const restored = structuredClone(record);
  restored.lastProvenanceReview = "2026-11-01";
  restored.provenanceReviewId = "LPR-001-D68";
  restored.provenanceOutcome = "discrepancies_corrected";
  restored.provenanceRepairStatus = "completed";
  restored.mutationLog.shift();
  return restored;
}
// D101 is a provenance-only PASS; rewind to the governed D69 state for frozen receipts.
function withoutD101(record) {
  if (record.id !== "FR-AI-0004" || record.provenanceReviewId !== "LPR-001-D101") return record;
  assert.equal(record.mutationLog[0]?.id, "M-019");
  assert.equal(record.mutationLog[0]?.field, "provenance_review");
  assert.equal(record.mutationLog[0]?.from, "LPR-001-D69 verified / not_required");
  assert.equal(record.mutationLog[0]?.to, "LPR-001-D101 verified / not_required");
  const restored = structuredClone(record);
  restored.lastProvenanceReview = "2026-11-02";
  restored.provenanceReviewId = "LPR-001-D69";
  restored.provenanceOutcome = "verified";
  restored.provenanceRepairStatus = "not_required";
  restored.mutationLog.shift();
  return restored;
}
// Test-only rewind of the D102 governed completion marker.
function withoutD102Completion(record) {
  if (record.id !== "FR-AI-0006" || record.provenanceReviewId !== "LPR-001-D102") return record;
  assert.equal(record.mutationLog[0]?.id, "M-025");
  const restored = structuredClone(record);
  restored.lastProvenanceReview = "2026-11-03";
  restored.provenanceReviewId = "LPR-001-D70";
  restored.mutationLog.shift();
  return restored;
}
// Rewind the authorised IN-007 URL pin only for frozen historical receipts.
function withoutD102SourcePin(record) {
  if (record.id !== "FR-AI-0006") return record;
  const instance = record.instances.find(item => item.id === "IN-007");
  if (instance?.sources?.[0]?.url !== "https://arxiv.org/abs/2605.17084v1") return record;
  const restored = structuredClone(record);
  restored.instances.find(item => item.id === "IN-007").sources[0].url = "https://arxiv.org/abs/2605.17084";
  return restored;
}
// Reconstruct the pre-D103 state for frozen historical checkpoint receipts only.
function withoutD103Completion(record) {
  if (record.id !== "FR-AI-0005" || record.provenanceReviewId !== "LPR-001-D103") return record;
  assert.equal(record.mutationLog[0]?.id, "M-020");
  const restored = structuredClone(record);
  restored.lastProvenanceReview = "2026-11-04";
  restored.provenanceReviewId = "LPR-001-D71";
  restored.mutationLog.shift();
  return restored;
}
// Test-only rewind of three approved D104 source URL pins for frozen receipts.
function withoutD104SourcePins(record) {
  if (record.id !== "FR-AI-0007") return record;
  const restored = structuredClone(record);
  for (const [id, arxiv] of [["IN-008", "2607.27191"], ["IN-009", "2608.23691"], ["IN-010", "2610.05197"]]) {
    const instance = restored.instances.find(item => item.id === id);
    assert.ok(instance, `Missing ${id} in historical rewind`);
    assert.equal(instance.sources[0].url, `https://arxiv.org/abs/${arxiv}v1`);
    instance.sources[0].url = `https://arxiv.org/abs/${arxiv}`;
  }
  return restored;
}
// Test-only rewind of D104 close-out metadata for frozen receipts.
function withoutD104Completion(record) {
  if (record.id !== "FR-AI-0007" || record.provenanceReviewId !== "LPR-001-D104") return record;
  assert.equal(record.mutationLog[0]?.id, "M-036");
  const restored = structuredClone(record);
  restored.lastProvenanceReview = "2026-11-05";
  restored.provenanceReviewId = "LPR-001-D72";
  restored.mutationLog.shift();
  return restored;
}
// Test-only rewind of D105; preserve the exact D73 historical predecessor.
function withoutD105Completion(record) {
  if (record.id !== "FR-QE-0002" || record.provenanceReviewId !== "LPR-001-D105") return record;
  assert.equal(record.mutationLog[0]?.id, "M-016");
  assert.equal(record.mutationLog[0]?.field, "provenance_review");
  assert.equal(record.lastProvenanceReview, "2026-12-16");
  assert.equal(record.provenanceOutcome, "verified");
  assert.equal(record.provenanceRepairStatus, "not_required");
  const restored = structuredClone(record);
  restored.lastProvenanceReview = "2026-11-06";
  restored.provenanceReviewId = "LPR-001-D73";
  restored.mutationLog.shift();
  return restored;
}
// Test-only rewind of the governed D94 closure; retain the exact historical pending state.
function withoutD94Closure(record) {
  if (record.id !== "FR-AI-0003" || record.mutationLog[0]?.id !== "M-019") return record;
  assert.equal(record.mutationLog[0].field, "provenance_review_completed");
  assert.equal(record.provenanceReviewId, "LPR-001-D94");
  assert.equal(record.lastProvenanceReview, "2026-12-01");
  assert.equal(record.provenanceOutcome, "discrepancies_corrected");
  assert.equal(record.provenanceRepairStatus, "completed");
  assert.equal(record.mutationLog[1]?.id, "M-018");
  const restored = structuredClone(record);
  restored.provenanceOutcome = "discrepancies_found";
  restored.provenanceRepairStatus = "pending";
  restored.mutationLog.shift();
  return restored;
}
// Rewind D85's approved citation and publication-type repair only for frozen receipts.
function withoutD85Closure(record) {
  if (record.id !== "FR-BT-0001" || record.mutationLog[0]?.id !== "M-015") return record;
  assert.equal(record.mutationLog[0].field, "provenance_repair");
  assert.equal(record.provenanceReviewId, "LPR-001-D85");
  assert.equal(record.lastProvenanceReview, "2026-11-22");
  assert.equal(record.provenanceOutcome, "discrepancies_corrected");
  assert.equal(record.provenanceRepairStatus, "completed");
  assert.equal(record.mutationLog[1]?.id, "M-014");
  const restored = structuredClone(record);
  const instance = restored.instances.find(item => item.id === "IN-003");
  assert.ok(instance.description.includes("the published Phase II conference abstract followed in 2021"));
  instance.description = instance.description.replace("the published Phase II conference abstract followed in 2021", "the peer-reviewed Phase II report followed in 2021");
  assert.equal(instance.sources[0].citation, "Lane et al., A phase 2, randomized, double-blind, placebo-controlled study of senolytic molecule UBX0101 in the treatment of painful knee osteoarthritis, Osteoarthritis and Cartilage 29, Supplement 1, S52–S53 (April 2021), conference abstract");
  assert.equal(instance.sources[0].doi, "10.1016/j.joca.2021.02.077");
  instance.sources[0].citation = "Lane et al., A phase 2, randomized, double-blind, placebo-controlled, multi-center study of UBX0101 in patients with painful knee osteoarthritis, Osteoarthritis and Cartilage 29, 1056–1065 (2021)";
  delete instance.sources[0].doi;
  restored.provenanceOutcome = "discrepancies_found";
  restored.provenanceRepairStatus = "pending";
  restored.mutationLog.shift();
  return restored;
}
// The 17 December integrity repair restores an October instance under a new ID.
// Reverse only these exact objects for earlier frozen receipts, before D97.
function withoutQe0004HeavyHexRecovery(record) {
  if (record.id !== "FR-QE-0004" || !record.mutationLog.some(item => item.id === "M-024")) return record;
  const evidence = record.instances.find(item => item.id === "IN-012");
  const mutation = record.mutationLog.find(item => item.id === "M-024");
  assert.equal(hash(evidence), "9727e21c806c0aadba1026219c0b80d0bd1d8aae711dd1c11bfdb1fbfce4de95");
  assert.equal(hash(mutation), "0041b5ec81c4b0a1fe971fc55438744964c5bd4316854f42d0dfeb3793fe407a");
  const restored = { ...record, instances: record.instances.filter(item => item.id !== "IN-012"), mutationLog: record.mutationLog.filter(item => item.id !== "M-024") };
  return restored;
}
// Reverse the exact November recovery additions for frozen historical receipts only.
// Keep the old historical hash tests intact, and assert the reconstructed 17 Dec baseline.
const novemberRecovery = {
  "FR-QE-0003": {
    "instances": {
      "IN-007": "56dd8a20e4f881a246fdecca3a5cd38769186ce95abb822f1a854424a93d5e48"
    },
    "mutations": {
      "M-025": "b59d2fd7eaa22e849898767bcc7c9807c4465e5b76b9ae349b5e60a8580d0259"
    },
    "baseline": "24c3816a6317d2ce6ad4be4e0ad565f8e07474761dee14c36ef546b65ed12d61"
  },
  "FR-QE-0008": {
    "instances": {
      "IN-013": "ee04e366158c5fdd4ad0ca808066221349ba609629cbe182240b2a947a1e6cba",
      "IN-014": "50229fd269cb8dc60aac36e045279961316ec8d2c7facc6924c852b9e95e7981",
      "IN-015": "5f17e18e60dd96d625b187a16e52126abe24e01a1ca2f80461f5e535d504cf09"
    },
    "mutations": {
      "M-026": "b33527c0938850c597b188ca4fb45b81f69b03bc9fc6200b4434551df14cfeaa",
      "M-025": "426a727fcf74303c63adf1fe271afce2fb80c1cb3b8434327bb968276d6e99ae",
      "M-024": "716b15fd1064fa2f3ea42fbe500ba8a02c4477ded93c2d5e1f36a54a8b66f185"
    },
    "baseline": "13e39da6651c969aa696504cd9c320889af40e8a81adcbf535b3775a410a6251"
  },
  "FR-AI-0007": {
    "instances": {
      "IN-022": "5b98c11eeb7a5570be91fc88e1a247e0cfb440f33f7def4a739929bfd704ffb4",
      "IN-023": "f8e0ee3a01587ddc37d4d67ad002fdae2c8a8f000bcd18e1cedfb34f0b150b17",
      "IN-024": "bb5296053d9adbde43ad68516d428f2850514c6f8b24fa3423c5e3e08ed9c865",
      "IN-025": "f290224412905e8194fcb6ae5ec86a00f80256560f7e6c71faf2a802aaa2da8f",
      "IN-026": "2ad5bcd2de36349211d39aa5bc1c61d45c12a611eb7ff770062ee6663260d979"
    },
    "mutations": {
      "M-041": "c41029228653b1b1658ccbeb9debf8b142061ea6c1f092b005b2ad4ed00e621f",
      "M-040": "7067bad4c70aa39dadf3aeb230e310400b02e424631d052e33cd823e6768d4da",
      "M-039": "0fe557048fde935113bd83888ef6f9e7e98938c7822753565b70c0218af53abd",
      "M-038": "0acdc3c85e65f0b4ff193c125ddfa373cfe8d95d5bfb9452ab97418e5033b74a",
      "M-037": "883b9fe8f91af793b8c609466e35c7449e2627f559e37a002cb77af6f8ebe353"
    },
    "baseline": "a5226ce37483de5bcd1d139568f19dfc26054f2251354a49642d66f26446cd35"
  },
  "FR-AM-0006": {
    "instances": {
      "IN-010": "18afe765c0c7af9968125c7aa984f672371461f0b529f30f97496c3aace0ad29",
      "IN-011": "8d01a33ace70dee2ad3a61bcd92911f36ae278c393bdb0a7245a7fd1f0eec17a",
      "IN-012": "0d3a129aa2225fce497c1e36d32dddccd35e68d00b9a036de73a8b0e77e0c847"
    },
    "mutations": {
      "M-026": "5b7de97c6f058396181b0a02746188dd6291be21d048028407878eb152889e8f",
      "M-025": "2c9ce4267527076addc21c25010c836808fd985a93b27abf934d29e961341389",
      "M-024": "fbde28d3de6981fa481d062aa6a9990438f8c04ba55f50a828ec36ef9ddc90da"
    },
    "baseline": "c764c5f71b3b0a9831c9f0a8b4255a7d89801b0cbdc6479feef8c6798444a693"
  }
};
function withoutNovemberScoutRecovery(record) {
  const expected = novemberRecovery[record.id];
  if (!expected) return record;
  const instanceIds = Object.keys(expected.instances);
  const mutationIds = Object.keys(expected.mutations);
  // Historical callers can pass a snapshot already rewound by this helper.
  // Skip only if none of the recovery IDs remains; partial recovery still fails.
  if (!record.instances.some(item => instanceIds.includes(item.id)) &&
      !record.mutationLog.some(item => mutationIds.includes(item.id))) return record;
  assert.deepEqual(record.instances.slice(-instanceIds.length).map(item => item.id), instanceIds);
  assert.deepEqual(record.mutationLog.slice(0, mutationIds.length).map(item => item.id), mutationIds);
  for (const item of record.instances.slice(-instanceIds.length)) assert.equal(hash(item), expected.instances[item.id]);
  for (const item of record.mutationLog.slice(0, mutationIds.length)) assert.equal(hash(item), expected.mutations[item.id]);
  const restored = { ...record, instances: record.instances.slice(0, -instanceIds.length), mutationLog: record.mutationLog.slice(mutationIds.length) };
  assert.equal(hash(restored), expected.baseline, record.id + ": November recovery predecessor mismatch");
  return restored;
}
// QAT #272 is a subsequent, operator-approved instance-only admission.
// Preserve frozen checkpoints by reversing only the exact receipted append.
function withoutQe0007Qat272(record) {
  if (record.id !== "FR-QE-0007") return record;
  if (record.mutationLog.some(item => item.id === "M-021")) {
    assert.deepEqual(record.mutationLog[0], {"id":"M-021","date":"2026-12-27","field":"provenance_enriched","from":"IN-008 describes #264 as the revised 277-T circuit without citing #264","to":"QAT #264 added to IN-008 sources","note":"Provenance enrichment only. The 277-T descriptor is sourced to #264; Nesner's 13 December 2026 comment is the source only for the exclusion of #264 from his #245 submission. IN-008 description, vectors, sourceReference, date and existing sources unchanged. No new evidence or reassessment; FRAGMENTING / VS-03 and AS-001–AS-003 retained."});
    const instance = record.instances.at(-1);
    assert.equal(instance.id, "IN-008");
    assert.deepEqual(instance.sources.at(-1), {"citation":"IBM / University of Chicago et al., Quantum Advantage Tracker #264 (10 November 2026).","url":"https://github.com/quantum-advantage-tracker/quantum-advantage-tracker.github.io/issues/264","locator":"Revised circuit: depth 70, 277 T gates, more uniform T-gate distribution, linear rank width 62. Cited for circuit identity only."});
    record = { ...record, instances: [...record.instances.slice(0, -1), { ...instance, sources: instance.sources.slice(0, -1) }], mutationLog: record.mutationLog.slice(1) };
  }
  if (!record.instances.some(item => item.id === "IN-008") &&
      !record.mutationLog.some(item => item.id === "M-020")) return record;
  assert.equal(record.instances.at(-1)?.id, "IN-008");
  assert.equal(record.mutationLog[0]?.id, "M-020");
  assert.equal(hash(record.instances.at(-1)), "997997f27b8609c03621b36b4864c9b3069f1d4ab3c73760b50ac4e30d72f073");
  assert.equal(hash(record.mutationLog[0]), "791e56c8867f1b204d5b310f4fb1568dc2babacea375e7fc9bf9b24707d8daa7");
  const restored = { ...record, instances: record.instances.slice(0, -1), mutationLog: record.mutationLog.slice(1) };
  assert.equal(hash(restored), "23b2ecc9d02d5ba73d0d7fc871de507290cd7f00714edb5b1dd0dd7f62be672d", "FR-QE-0007: QAT #272 predecessor mismatch");
  return restored;
}
const d114Rewind = JSON.parse(readFileSync(new URL('../../docs/reviews/D114-FR-QE-0007-REWIND-2026-12-27.json', import.meta.url)));

// Reverse the #423 admission before the D114 and QAT rewinds.
function withoutDecemberQuantumEchoesAdmission(record) {
  if (record.id !== "FR-QE-0007" ||
      (!record.instances.some(item => item.id === "IN-009") &&
       !record.mutationLog.some(item => item.id === "M-024"))) return record;
  assert.equal(hash(record.instances.at(-1)), "006b8bfcfd78ae1f67d4dac2aa69ff76130b148eb12a211880e612251e4684cc");
  assert.equal(hash(record.mutationLog[0]), "856cc5ba5034e9ade19d4cafd0fda700d5361ebbe017b956a35be0c0a56f86f8");
  const restored = { ...record, instances: record.instances.slice(0, -1), mutationLog: record.mutationLog.slice(1) };
  assert.equal(hash(restored), "614fc8e5e7fc1f85318a4e7cf22ef5cc5379bdac4a3bbacf07f03fdaf7736567", "FR-QE-0007: Normal Record Review #423 predecessor mismatch");
  return restored;
}

function withoutD114Corrections(record) {
  if (record.id !== d114Rewind.recordId ||
      !record.mutationLog.some(item => d114Rewind.mutationIds.includes(item.id))) return record;

  assert.equal(hash(record), d114Rewind.currentRecordHash, 'FR-QE-0007: D114 content mismatch');
  const restored = structuredClone(record);
  const mutations = restored.mutationLog.splice(0, d114Rewind.mutationIds.length);
  assert.deepEqual(mutations.map(item => item.id), d114Rewind.mutationIds);
  for (const { id, fields } of d114Rewind.changes) {
    const instance = restored.instances.find(item => item.id === id);
    assert.ok(instance, `FR-QE-0007: D114 instance ${id} is missing`);
    Object.assign(instance, fields);
  }
  assert.equal(hash(restored), d114Rewind.predecessorHash, 'FR-QE-0007: D114 predecessor mismatch');
  return restored;
}

// Rewind only the exact December 19 append, including the authorised assessment.
// A hash of the full predecessor prevents unreceipted historical edits.
const decemberScout = JSON.parse(readFileSync(new URL('../../docs/reviews/SCOUT-2026-12-19-CHECKPOINT-HASHES.json', import.meta.url)));
const december26Scout = {
  "FR-QE-0008": {
    "baseline": "e9fcc204c68e0d5a13801c5a64cc7a515754b7b09a728338cf30957d676cb091",
    "instances": {
      "IN-017": "7b0a3cb25a05755da379bf8451822b06ad5db0542ddff0e68fe803e6f688d136"
    },
    "assessments": {},
    "mutations": {
      "M-029": "acccf3ac2e29af64e564f530646a544881e4388d4259dbbf0087f49aa980a45a"
    }
  },
  "FR-AI-0007": {
    "baseline": "fde36cc5c747e6ecbbe80a1831f085cbbc25a856261568b6d48d0b6529343e06",
    "instances": {
      "IN-027": "f71f0e0aa31473d31b4b19887b798235be75eb3965350ed2294c9fe5650f790a"
    },
    "assessments": {},
    "mutations": {
      "M-042": "08354bc3d268292ac911bc4d0db14709d347997388f3a4cd8be44a85e90e7fda"
    }
  },
  "FR-AM-0006": {
    "baseline": "feaa4659075c9d8d54307cbfa89ada3f164afee58a285b13a4b996fbbc22f6fb",
    "instances": {
      "IN-015": "8ddd8a7a25c912ec4a063aa69932d1e701ac0b5c08b1af2228c7b8734e11f8b7"
    },
    "assessments": {},
    "mutations": {
      "M-035": "bd61ecec64d0d36f90cf2be4fcb65498d99d29a6aea66b320db40722605880e2"
    }
  }
};

export function withoutDecember26Scout(record) {
  return withoutScoutAdmissions(record, december26Scout[record.id]);
}

export function withoutDecemberScout(record) {
  return withoutScoutAdmissions(record, decemberScout.records[record.id]);
}

function withoutScoutAdmissions(record, expected) {
  if (!expected) return record;
  const instanceIds = Object.keys(expected.instances);
  const assessmentIds = Object.keys(expected.assessments);
  const mutationIds = Object.keys(expected.mutations);
  const present = record.instances.some(item => instanceIds.includes(item.id)) ||
    record.assessments.some(item => assessmentIds.includes(item.id)) ||
    record.mutationLog.some(item => mutationIds.includes(item.id));
  if (!present) return record; // Earlier frozen snapshot.
  assert.deepEqual(record.instances.slice(-instanceIds.length).map(item => item.id), instanceIds);
  assert.deepEqual(record.mutationLog.slice(0, mutationIds.length).map(item => item.id), mutationIds);
  for (const item of record.instances.slice(-instanceIds.length)) assert.equal(hash(item), expected.instances[item.id]);
  for (const item of record.mutationLog.slice(0, mutationIds.length)) assert.equal(hash(item), expected.mutations[item.id]);
  if (assessmentIds.length) {
    assert.deepEqual(record.assessments.slice(-assessmentIds.length).map(item => item.id), assessmentIds);
    for (const item of record.assessments.slice(-assessmentIds.length)) assert.equal(hash(item), expected.assessments[item.id]);
  }
  const restored = { ...record, instances: record.instances.slice(0, -instanceIds.length),
    assessments: assessmentIds.length ? record.assessments.slice(0, -assessmentIds.length) : record.assessments,
    mutationLog: record.mutationLog.slice(mutationIds.length) };
  assert.equal(hash(restored), expected.baseline, record.id + ": December Scout predecessor mismatch");
  return restored;
}
// D108 provenance-only completion: restore the exact D76 predecessor in tests.
function withoutD108Completion(record) {
  if (record.id !== "FR-AI-0009" || record.provenanceReviewId !== "LPR-001-D108") return record;
  assert.equal(record.mutationLog[0]?.id, "M-017");
  assert.equal(record.mutationLog[0]?.field, "provenance_review");
  assert.equal(record.lastProvenanceReview, "2026-12-19");
  assert.equal(record.provenanceOutcome, "verified");
  assert.equal(record.provenanceRepairStatus, "not_required");
  return { ...record, lastProvenanceReview: "2026-11-10", provenanceReviewId: "LPR-001-D76", provenanceOutcome: "discrepancies_corrected", provenanceRepairStatus: "completed", mutationLog: record.mutationLog.slice(1) };
}
// D109: exact test-only rewind of the governed D77 predecessor.
export function withoutD109Completion(record) {
  if (record.id !== "FR-AM-0001" || record.provenanceReviewId !== "LPR-001-D109") return record;
  assert.equal(record.mutationLog[0]?.id, "M-018");
  assert.equal(record.mutationLog[0]?.field, "provenance_review");
  assert.equal(record.mutationLog[0]?.from, "LPR-001-D77");
  assert.equal(record.mutationLog[0]?.to, "LPR-001-D109");
  assert.equal(record.lastProvenanceReview, "2026-12-21");
  assert.equal(record.provenanceOutcome, "verified");
  assert.equal(record.provenanceRepairStatus, "not_required");
  return { ...record, lastProvenanceReview: "2026-11-11", provenanceReviewId: "LPR-001-D77", provenanceOutcome: "discrepancies_corrected", provenanceRepairStatus: "completed", mutationLog: record.mutationLog.slice(1) };
}
// Rewind the exact instance-only Callisto admission for frozen checkpoints.
export function withoutCallistoAdmission(record) {
  if (record.id !== "FR-AM-0001" || !record.instances.some(item => item.id === "IN-010")) return record;
  assert.equal(record.instances.at(-1)?.id, "IN-010");
  assert.equal(record.mutationLog[0]?.id, "M-019");
  assert.equal(record.mutationLog[0]?.field, "instances_added");
  assert.equal(record.mutationLog[0]?.to, "IN-010");
  assert.equal(record.mutationLog[1]?.id, "M-018");
  return { ...record, instances: record.instances.slice(0, -1), mutationLog: record.mutationLog.slice(1) };
}
const f313 = JSON.parse(readFileSync(new URL('../../docs/reviews/F3-13-STAGE2-2026-12-24.json', import.meta.url)));
export function withoutF313Pilot(record) {
  const entry = f313.records.find(item => item.recordId === record.id);
  if (!entry || !record.mutationLog.some(item => item.id === entry.mutationId)) return record;
  const restored = structuredClone(record);
  const instance = restored.instances.find(item => item.id === entry.instanceId);
  assert.equal(instance.description, entry.current);
  assert.equal(restored.mutationLog[0]?.id, entry.mutationId);
  assert.equal(restored.mutationLog[0]?.field, "editorial_correction");
  instance.description = entry.previous;
  restored.mutationLog.shift();
  return restored;
}
// Issue #411: rewind only the receipted IN-001 enrichment and IN-003 correction.
const issue411 = JSON.parse(readFileSync(new URL('../../docs/reviews/FR-AM-0006-ISSUE-411-2026-12-24.json', import.meta.url)));
export function withoutIssue411(record) {
  if (record.id !== issue411.recordId || !record.mutationLog.some(item => ["M-027", "M-028"].includes(item.id))) return record;
  assert.deepEqual(record.mutationLog.slice(0, 2).map(item => item.id), ["M-028", "M-027"]);
  const restored = structuredClone(record);
  const changed = [...restored.instances.filter(item => ["IN-001", "IN-003"].includes(item.id)), ...restored.mutationLog.slice(0, 2)];
  assert.deepEqual(Object.fromEntries(changed.map(item => [item.id, hash(item)])), issue411.currentHashes);
  for (const id of ["IN-001", "IN-003"]) delete restored.instances.find(item => item.id === id).sources;
  restored.instances.find(item => item.id === "IN-003").description = issue411.changes["IN-003.description"].previous;
  restored.mutationLog = restored.mutationLog.slice(2);
  assert.equal(hash(restored), issue411.predecessorHash, "FR-AM-0006: issue #411 predecessor mismatch");
  return restored;
}
const issue415 = JSON.parse(readFileSync(new URL('../../docs/reviews/FR-QE-0001-ISSUE-415-2026-12-24.json', import.meta.url)));
export function withoutIssue415(record) {
  if (record.id !== issue415.recordId || !record.mutationLog.some(m => m.id === issue415.mutationId)) return record;
  assert.equal(record.mutationLog[0].id, issue415.mutationId);
  assert.equal(hash(record.mutationLog[0]), issue415.mutationHash);
  assert.equal(hash(record.assessments.find(a => a.id === issue415.assessmentId)), issue415.assessmentHash);
  const restored = { ...record, mutationLog: record.mutationLog.slice(1) };
  assert.equal(hash(restored), issue415.predecessorHash);
  return restored;
}
const issue414 = JSON.parse(readFileSync(new URL('../../docs/reviews/FR-AM-0006-ISSUE-414-2026-12-24.json', import.meta.url)));
function withoutIssue414(record) {
  if (record.id !== issue414.recordId || !record.mutationLog.some(m => m.id === "M-034")) return record;
  const c = issue414.current;
  assert.deepEqual(record.mutationLog.slice(0,6), c.mutations);
  assert.deepEqual(record.instances.slice(-2), c.instances);
  assert.deepEqual(record.assessments.at(-1), c.assessment);
  const restored = structuredClone(record);
  assert.deepEqual(restored.instances[0].vectors, c.vectors);
  assert.equal(restored.mechanisms.find(m => m.id === "RM-001").description, c.RM001);
  assert.equal(restored.mechanisms.find(m => m.id === "AT-001").description, c.AT001);
  restored.instances[0].vectors = issue414.previous.vectors;
  restored.mechanisms.find(m => m.id === "RM-001").description = issue414.previous.RM001;
  restored.mechanisms.find(m => m.id === "AT-001").description = issue414.previous.AT001;
  restored.instances = restored.instances.slice(0,-2);
  restored.assessments = restored.assessments.slice(0,-1);
  restored.mutationLog = restored.mutationLog.slice(6);
  return restored;
}
// D113: reverse only the operator-approved IN-006 publication-status correction
// and governed marker when reconstructing frozen historical checkpoints.
const d113 = JSON.parse(readFileSync(new URL('../../docs/reviews/LPR-001-D113-FR-QE-0006-2026-12-25.json', import.meta.url)));
function withoutD113(record) {
  if (record.id !== d113.recordId || !record.mutationLog.some(m => m.id === d113.mutationId)) return record;
  assert.equal(record.provenanceReviewId, d113.reviewId);
  assert.equal(record.lastProvenanceReview, d113.reviewDate);
  assert.equal(record.provenanceOutcome, d113.provenanceOutcome);
  assert.equal(record.provenanceRepairStatus, d113.provenanceRepairStatus);
  assert.equal(record.mutationLog[0]?.id, d113.mutationId);
  assert.equal(hash(record.mutationLog[0]), d113.mutationHash);
  assert.equal(hash(record), d113.currentRecordHash, "FR-QE-0006: D113 current record mismatch");
  const restored = structuredClone(record);
  const instance = restored.instances.find(i => i.id === d113.correction.instanceId);
  assert.equal(instance.description, d113.correction.currentDescription);
  assert.deepEqual(instance.sources, d113.correction.currentSources);
  instance.description = d113.correction.previousDescription;
  instance.sources = d113.correction.previousSources;
  Object.assign(restored, d113.previousReviewFields);
  restored.mutationLog.shift();
  assert.equal(hash(restored), d113.predecessorHash, "FR-QE-0006: D113 predecessor mismatch");
  return restored;
}
// D115: reverse only the operator-approved corrections, enrichments and governed
// marker when reconstructing frozen historical checkpoints.
const d115 = JSON.parse(readFileSync(new URL('../../docs/reviews/LPR-001-D115-FR-AM-0006-2026-12-28.json', import.meta.url)));
export function withoutD115(record) {
  if (record.id !== d115.recordId || !record.mutationLog.some(m => d115.mutationIds.includes(m.id))) return record;
  assert.equal(hash(record), d115.currentRecordHash, "FR-AM-0006: D115 current record mismatch");
  const restored = structuredClone(record);
  const mutations = restored.mutationLog.splice(0, d115.mutationIds.length);
  assert.deepEqual(mutations.map(m => m.id), d115.mutationIds);
  for (const { id, previous, current } of d115.instanceChanges) {
    const instance = restored.instances.find(i => i.id === id);
    for (const field of Object.keys(current)) assert.deepEqual(instance[field], current[field]);
    Object.assign(instance, previous);
  }
  for (const { index, previous, current } of d115.lineageChanges) {
    assert.deepEqual(restored.lineage.items[index], current);
    restored.lineage.items[index] = previous;
  }
  Object.assign(restored, d115.previousReviewFields);
  assert.equal(hash(restored), d115.predecessorHash, "FR-AM-0006: D115 predecessor mismatch");
  return restored;
}
// Issue #427: reverse only the exact IN-016 / M-042 append.
const issue427 = JSON.parse(readFileSync(new URL('../../docs/reviews/FR-AM-0006-ISSUE-427-2026-12-28.json', import.meta.url)));
export function withoutIssue427(record) {
  return record.id === issue427.recordId ? withoutScoutAdmissions(record, issue427.checkpoint) : record;
}
// Reverse one exact operator-approved revision of existing instances.
function withoutRevision(record, checkpoint) {
  if (!record.mutationLog.some(m => checkpoint.mutationIds.includes(m.id))) return record;
  assert.equal(hash(record), checkpoint.currentRecordHash, record.id + ": revision current record mismatch");
  const restored = structuredClone(record);
  const mutations = restored.mutationLog.splice(0, checkpoint.mutationIds.length);
  assert.deepEqual(mutations.map(m => m.id), checkpoint.mutationIds);
  for (const { id, previous, current } of checkpoint.instanceChanges) {
    const instance = restored.instances.find(i => i.id === id);
    for (const field of Object.keys(current)) {
      assert.deepEqual(instance[field], current[field]);
      if (field in previous) instance[field] = previous[field];
      else delete instance[field];
    }
  }
  assert.equal(hash(restored), checkpoint.predecessorHash, record.id + ": revision predecessor mismatch");
  return restored;
}
const d115FollowUp = d115.amendments.find(a => a.checkpoint).checkpoint;
export function withoutD115FollowUp(record) {
  return record.id === d115.recordId ? withoutRevision(record, d115FollowUp) : record;
}
// Issue #431: reverse only the exact IN-005 wording and source revision.
const issue431 = JSON.parse(readFileSync(new URL('../../docs/reviews/FR-AM-0006-ISSUE-431-2026-12-28.json', import.meta.url)));
export function withoutIssue431(record) {
  return record.id === issue431.recordId ? withoutRevision(record, issue431.checkpoint) : record;
}
// Every FR-AM-0006 change made after IN-016, newest first.
export function withoutChangesAfterIssue427(record) {
  return withoutD115FollowUp(withoutIssue431(record));
}
function atReceipt(record) {
  record = withoutChangesAfterIssue427(record);
  record = withoutIssue427(record);
  record = withoutD115(record);
  record = withoutDecember26Scout(record);
  record = withoutD113(record);
  record = withoutIssue414(record);
  record = withoutIssue415(record);
  record = withoutIssue411(record);
  record = withoutF313Pilot(record);
  record = withoutCallistoAdmission(record);
  record = withoutD109Completion(record);
  record = withoutD108Completion(record);
  record = withoutDecemberScout(record);
  if (record.id === "FR-QE-0007" && record.provenanceReviewId === "LPR-001-D114") {
    const closure = JSON.parse(readFileSync(new URL("../../docs/reviews/LPR-001-D114-FR-QE-0007-2026-12-27.json", import.meta.url)));
    assert.equal(hash(record), closure.currentRecordHash, "FR-QE-0007: D114 closure mismatch");
    assert.equal(record.mutationLog[0]?.id, closure.mutationId);
    record = { ...record, ...closure.previousReviewFields, mutationLog: record.mutationLog.slice(1) };
    assert.equal(hash(record), closure.predecessorHash, "FR-QE-0007: D114 closure predecessor mismatch");
  }
  record = withoutDecemberQuantumEchoesAdmission(record);
  record = withoutD114Corrections(record);
  record = withoutQe0007Qat272(record);
  record = withoutNovemberScoutRecovery(record);
  record = withoutQe0004HeavyHexRecovery(record);
  record = withoutD85Closure(record);
  record = withoutD94Closure(record);
  record = withoutD105Completion(record);
  return withoutMutationOrderCleanup(
    withoutFipA03StageCorrection(withoutD83(withoutBatteryEvidenceAdmissions(withoutD85(withoutD86(withoutD87(withoutD88(withoutD89(withoutD90(withoutD91(withoutD93(withoutD94(withoutRogueV2Repair(withoutD95(withoutD96(withoutD97(withoutD98(withoutD99(withoutD99SourceAttribution(withoutIn001VectorCorrection(withoutD99ResidualAuthorCorrection(withoutD99Closure(withoutD100(withoutD101(withoutD102SourcePin(withoutD102Completion(withoutD103Completion(withoutD104SourcePins(withoutD104Completion(record)))))))))))))))))))))))))))))
  );
}

export function historicalRecord(record){
  const checked = atReceipt(record);
  const entry=receipt.records.find(e=>e.recordId===record.id);
  if(!entry || hash(checked)===entry.previousHash)return checked;
  assert.equal(hash(checked),entry.currentHash,`${record.id}: current content differs from explicit checkpoint receipt`);
  const restored=structuredClone(checked);
  for(const change of entry.changes){assert.deepEqual(checked[change.field],change.current);if(change.previous===undefined)delete restored[change.field];else restored[change.field]=change.previous;}
  assert.equal(hash(restored),entry.previousHash,`${record.id}: reconstruction differs from pinned checkpoint`);
  return restored;
}
export async function verifyHistoricalCheckpoints(){
  assert.equal(receipt.checkpointCommit,'8d8968ef683118f00b43f05df7d646d3b7fb84dc');
  for(const e of receipt.records){const record=atReceipt(Object.values(await import(`./records/${e.recordId}.js`))[0]);assert.equal(hash(record),e.currentHash);assert.equal(hash(historicalRecord(record)),e.previousHash);}
}

// R0 large-write test
