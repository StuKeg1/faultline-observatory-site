import test from "node:test";
import assert from "node:assert/strict";
import { recordLprAccessFailure } from "../../scripts/lpr-deferrals.js";
import { buildLprQueueManifest, getNextProvenanceReviewRecord, sortProvenanceReviewQueue } from "./provenanceReviewQueue.js";

test("LPR queue selects never-reviewed records first with a deterministic ID tie-break", () => {
  const records = [
    { id: "FR-QE-0002", lastProvenanceReview: "2026-08-20" },
    { id: "FR-AI-0003" },
    { id: "FR-AI-0001" },
  ];

  assert.deepEqual(sortProvenanceReviewQueue(records).map(({ id }) => id), [
    "FR-AI-0001",
    "FR-AI-0003",
    "FR-QE-0002",
  ]);
});

test("LPR queue selects the oldest review after every record has a marker", () => {
  const records = [
    { id: "FR-AI-0002", lastProvenanceReview: "2026-08-30" },
    { id: "FR-QE-0001", lastProvenanceReview: "2026-08-12" },
  ];

  assert.equal(getNextProvenanceReviewRecord(records).id, "FR-QE-0001");
  assert.equal(getNextProvenanceReviewRecord([]), null);
});

test("LPR deferral expires after seven days without changing the manifest or record", () => {
  const oldest = Object.freeze({ id: "FR-AM-0003", lastProvenanceReview: "2026-11-13", provenanceReviewId: "LPR-001-D79" });
  const records = Object.freeze([oldest, Object.freeze({ id: "FR-AM-0004", lastProvenanceReview: "2026-11-14" })]);
  const original = Object.freeze({});
  const deferrals = recordLprAccessFailure(original, oldest.id, { date: "2026-12-23", reason: "source_access_failure" });
  assert.deepEqual(original, {});
  assert.deepEqual(deferrals[oldest.id], { deferredUntil: "2026-12-30", attemptCount: 1, escalated: false });
  const before = JSON.stringify(buildLprQueueManifest(records, deferrals));
  assert.equal(getNextProvenanceReviewRecord(records, { deferrals, date: "2026-12-29" }).id, "FR-AM-0004");
  assert.equal(getNextProvenanceReviewRecord(records, { deferrals, date: "2026-12-30" }), oldest);
  assert.equal(JSON.stringify(buildLprQueueManifest(records, deferrals)), before);
  assert.equal(JSON.parse(before).nextRecordId, oldest.id);
  assert.equal(JSON.parse(before).records[0].deferredUntil, "2026-12-30");
});

test("third access failure escalates until operator release", () => {
  const records = [{ id: "FR-AM-0003" }];
  const id = records[0].id;
  const fail = (deferrals, date) => recordLprAccessFailure(deferrals, id, { date, reason: "source_access_failure" });
  const first = fail({}, "2026-12-23");
  assert.throws(() => fail(first, "2026-12-23"), /already deferred/);
  const second = fail(first, "2026-12-30");
  assert.equal(second[id].attemptCount, 2);
  const third = fail(second, "2027-01-06");
  assert.deepEqual(third[id], { deferredUntil: "2027-01-13", attemptCount: 3, escalated: true });
  assert.equal(getNextProvenanceReviewRecord(records, { deferrals: third, date: "2027-06-01" }), null);
  assert.throws(() => fail(third, "2027-06-01"), /operator release/);
  assert.equal(getNextProvenanceReviewRecord(records, { deferrals: {}, date: "2027-06-01" }).id, id);
});

test("material discrepancies never qualify for deferral", () => {
  assert.throws(() => recordLprAccessFailure({}, "FR-AM-0003", {
    date: "2026-12-23", reason: "material_discrepancy",
  }), /Only a source access failure/);
});
