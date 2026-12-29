import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { withoutDecemberScout } from "../../tests/frozen-r2/historicalCheckpointTestSupport.js";
import { FR_AM_0005 as currentRecord } from "../../tests/frozen-r2/records/FR-AM-0005.js";

// D99 controls govern the pre-19 December checkpoint, not the later Scout admission.
const record = withoutDecemberScout(currentRecord);
const evidence = (id) => record.instances.find((entry) => entry.id === id);
const urls = (id) => evidence(id).sources.map((source) => source.url);
const dois = (id) => evidence(id).sources.map((source) => source.doi).filter(Boolean);

test("D99 attributed repairs retained and formal closure changes governance only", () => {
  assert.equal(record.instances.length, 7);
  assert.equal(record.assessments.at(-1).id, "AS-005");
  assert.equal(record.assessments.at(-1).verificationStage, "VS-04");
  assert.equal(record.assessments.at(-1).pressureState, "collapsed");
  assert.equal(record.status, "closed");
  assert.equal(record.provenanceReviewId, "LPR-001-D99");
  assert.equal(record.provenanceOutcome, "discrepancies_corrected");
  assert.equal(record.provenanceRepairStatus, "completed");
  assert.equal(record.mutationLog[0].id, "M-027");
  assert.equal(record.mutationLog[0].field, "provenance_review_completed");
  assert.equal(record.mutationLog[0].from, "LPR-001-D99 discrepancies_found / pending");
  assert.equal(record.mutationLog[0].to, "LPR-001-D99 discrepancies_corrected / completed");
  assert.equal(record.mutationLog[1].id, "M-026");
  assert.equal(record.mutationLog[1].field, "editorial_correction");
  assert.equal(record.mutationLog[2].id, "M-025");
  assert.equal(record.mutationLog[2].field, "vector_corrected");
  assert.equal(record.mutationLog[3].id, "M-024");
  assert.equal(record.mutationLog[3].field, "source_attribution_correction");
  assert.match(record.mutationLog[3].note, /No new evidence admitted/);
});

test("IN-002 replaces unrelated Guo citation with sample-specific primary studies", () => {
  assert.deepEqual(dois("IN-002").sort(), [
    "10.1007/s11433-023-2201-9",
    "10.1021/acsomega.3c06096",
  ].sort());
  assert.ok(urls("IN-002").includes("https://www.nature.com/articles/d41586-023-02585-7"));
  assert.ok(evidence("IN-002").sources.some((s) => /in the tested samples/.test(s.locator)));
  assert.ok(!JSON.stringify(evidence("IN-002").sources).includes("three-dimensional topological material"));
  assert.match(evidence("IN-002").sources[1].citation, /^Kumar et al\./);
  assert.ok(evidence("IN-005").sources.some((source) => /^Kumar et al\./.test(source.citation)));
});

test("IN-004 editorial is identifiable without claiming formal policy", () => {
  assert.deepEqual(dois("IN-004"), ["10.1038/s41567-023-02225-x"]);
  assert.match(evidence("IN-004").sources[0].locator, /not a binding journal policy/);
});

test("IN-005 inherits retraction and replication sources without implying separate events", () => {
  assert.equal(evidence("IN-005").sources.length, 4);
  for (const doi of [
    "10.1038/s41586-022-05294-9",
    "10.1038/s41586-023-06774-2",
    "10.1007/s11433-023-2201-9",
    "10.1021/acsomega.3c06096",
  ]) assert.ok(dois("IN-005").includes(doi), doi);
  assert.match(evidence("IN-005").sourceReference, /Synthesis/);
  assert.ok(evidence("IN-005").sources.every((source) => /IN-00[12]|synthesis/i.test(source.locator)));
});

test("IN-006 links Ko and Song primary records with corrected title", () => {
  const item = evidence("IN-006");
  assert.doesNotMatch(item.qualifiedEvent, /roadmap/i);
  assert.match(item.description, /roadmap was not verified and is removed/);
  assert.ok(dois("IN-006").includes("10.1038/s41586-024-08525-3"));
  assert.ok(dois("IN-006").includes("10.48550/arXiv.2510.01273"));
  assert.ok(urls("IN-006").includes("https://arxiv.org/abs/2510.01273v2"));
  assert.ok(urls("IN-006").some((url) => url.includes("slac.stanford.edu/news/2025-02-04")));
  assert.match(item.sources[1].citation, /In a first, researchers stabilize a promising new class of high-temperature superconductors at room pressure/);
  assert.match(item.sources.at(-1).locator, /single-team preprint/);
});

test("IN-001 vector reflects two retractions without alleging established manipulation of both datasets", () => {
  const item = evidence("IN-001");
  assert.deepEqual(item.vectors, ["contesting--both-claims-retracted-data-integrity-and-provenance-concerns"]);
  assert.match(item.description, /Both Nature papers were later retracted/);
  assert.match(item.description, /do not themselves establish that both datasets were falsified/);
  assert.deepEqual(dois("IN-001"), [
    "10.1038/s41586-022-05294-9",
    "10.1038/s41586-023-06774-2",
  ]);
  assert.equal(record.mutationLog[2].from, "IN-001: contesting--data-manipulation-both-papers-retracted");
  assert.equal(record.mutationLog[2].to, "IN-001: contesting--both-claims-retracted-data-integrity-and-provenance-concerns");
  assert.match(record.mutationLog[2].note, /No evidence instance added/);
  assert.equal(record.instances.length, 7);
  assert.equal(record.assessments.at(-1).verificationStage, "VS-04");
  assert.equal(record.assessments.at(-1).pressureState, "collapsed");
  assert.equal(record.status, "closed");
  assert.equal(record.provenanceOutcome, "discrepancies_corrected");
  assert.equal(record.provenanceRepairStatus, "completed");
});

test("D99 residual R1 lead-author correction is exact, append-only and preserves status", () => {
  const item = evidence("IN-002");
  assert.equal(item.sourceReference,
    "Guo, Li and Jia (2023), LK-99-like sample tests; Kumar et al. (2023), independent LK-99 negative replication; Nature (2023) synthesis");
  assert.match(item.sources[1].citation, /^Kumar et al\./);
  assert.match(record.mutationLog[1].from, /Karn et al\. \(2023\)/);
  assert.match(record.mutationLog[1].to, /Kumar et al\. \(2023\)/);
  assert.deepEqual(record.mutationLog.slice(1, 4).map(item => item.id), ["M-026", "M-025", "M-024"]);
  assert.equal(record.assessments.at(-1).id, "AS-005");
  assert.equal(record.provenanceOutcome, "discrepancies_corrected");
  assert.equal(record.provenanceRepairStatus, "completed");
});

test("D99 residual R2 canonical review document exists at exact M-025 receipt path", () => {
  const note = record.mutationLog[2].note;
  const path = "docs/reviews/FR-AM-0005-IN001-VECTOR-ALIGNMENT-SCOPE-2026-12-06.md";
  assert.ok(note.includes(path));
  const document = readFileSync(new URL("../../" + path, import.meta.url), "utf8");
  assert.match(document, /^# FR-AM-0005 IN-001 — bounded vector-alignment investigation/);
  assert.match(document, /data-manipulation-both-papers-retracted/);
  assert.match(document, /both-claims-retracted-data-integrity-and-provenance-concerns/);
  assert.match(document, /Status:.*Investigation complete/);
});

test("D99 governance closure preserves existing science and historical trail", () => {
  assert.equal(record.provenanceReviewId, "LPR-001-D99");
  assert.equal(record.lastProvenanceReview, "2026-12-06");
  assert.equal(record.provenanceOutcome, "discrepancies_corrected");
  assert.equal(record.provenanceRepairStatus, "completed");
  assert.deepEqual(record.mutationLog.slice(0, 5).map(row => row.id), ["M-027", "M-026", "M-025", "M-024", "M-023"]);
  assert.match(record.mutationLog[0].note, /No new evidence/);
  assert.equal(record.instances.length, 7);
  assert.equal(record.assessments.length, 5);
  assert.equal(record.assessments.at(-1).id, "AS-005");
  assert.equal(record.assessments.at(-1).pressureState, "collapsed");
  assert.equal(record.assessments.at(-1).verificationStage, "VS-04");
  assert.equal(record.status, "closed");
  const closure = readFileSync(new URL("../../docs/provenance/LPR-001-D99-FR-AM-0005-CLOSURE-2026-12-06.md", import.meta.url), "utf8");
  const audit = readFileSync(new URL("../../docs/reviews/LPR-001-D99-RESIDUAL-AUDIT-2026-12-06.md", import.meta.url), "utf8");
  assert.match(closure, /discrepancies_corrected/);
  assert.match(audit, /D99 NOT YET CLOSED/); // Frozen pre-closure receipt remains intact.
});

