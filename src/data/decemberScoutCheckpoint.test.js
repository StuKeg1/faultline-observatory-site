import test from "node:test";
import assert from "node:assert/strict";
import { ALL_RECORDS } from "../../tests/frozen-r2/corpus.js";
import { withoutIssue431, withoutD115FollowUp, withoutChangesAfterIssue427, withoutIssue427, withoutD115, withoutDecember26Scout, withoutDecemberScout, withoutF313Pilot } from "../../tests/frozen-r2/historicalCheckpointTestSupport.js";

const expected = [
  ["FR-QE-0008", ["IN-016"], [], ["M-027"]],
  ["FR-AI-0002", ["IN-010"], [], ["M-018"]],
  ["FR-AM-0005", ["IN-008", "IN-009"], ["AS-006"], ["M-030", "M-029", "M-028"]],
  ["FR-BT-0004", ["IN-010"], [], ["M-022"]],
];
test("19 December admissions are exact, independently reversible append-only checkpoints", () => {
  for (const [id, instanceIds, assessmentIds, mutationIds] of expected) {
    const record = withoutF313Pilot(withoutDecember26Scout(ALL_RECORDS.find(r => r.id === id)));
    const previous = withoutDecemberScout(record);
    assert.deepEqual(record.instances.slice(previous.instances.length).map(x => x.id), instanceIds);
    assert.deepEqual(record.assessments.slice(previous.assessments.length).map(x => x.id), assessmentIds);
    assert.deepEqual(record.mutationLog.slice(0, mutationIds.length).map(x => x.id), mutationIds);
    const latest = record.assessments.at(-1);
    assert.equal(latest.pressureState, previous.assessments.at(-1).pressureState);
    assert.equal(latest.verificationStage, previous.assessments.at(-1).verificationStage);
    for (const item of record.instances.slice(previous.instances.length)) assert.ok(item.sourceReference);
    const tampered = structuredClone(record);
    tampered.instances.at(-1).description += " altered";
    assert.throws(() => withoutDecemberScout(tampered));
    const missing = structuredClone(record);
    missing.mutationLog.shift();
    assert.throws(() => withoutDecemberScout(missing));
    const historicalDrift = structuredClone(record);
    historicalDrift.instances[0].description += " altered";
    assert.throws(() => withoutDecemberScout(historicalDrift), /predecessor mismatch/);
  }
});

test("26 December instance admissions preserve their exact predecessors", () => {
  const expected = [
    ["FR-QE-0008", "IN-017", "M-029"],
    ["FR-AI-0007", "IN-027", "M-042"],
    ["FR-AM-0006", "IN-015", "M-035"],
  ];
  for (const [id, instanceId, mutationId] of expected) {
    const record = withoutD115(withoutIssue427(withoutChangesAfterIssue427(ALL_RECORDS.find(item => item.id === id))));
    const previous = withoutDecember26Scout(record);
    assert.deepEqual(record.instances.slice(previous.instances.length).map(item => item.id), [instanceId]);
    assert.deepEqual(record.mutationLog.slice(0, record.mutationLog.length - previous.mutationLog.length).map(item => item.id), [mutationId]);
    assert.deepEqual(record.assessments, previous.assessments);
    const altered = structuredClone(record);
    altered.instances.at(-1).description += " altered";
    assert.throws(() => withoutDecember26Scout(altered));
  }
});

test("D115 corrections are exactly reversible and reject drift", () => {
  const record = withoutIssue427(withoutChangesAfterIssue427(ALL_RECORDS.find(item => item.id === "FR-AM-0006")));
  const previous = withoutD115(record);
  assert.equal(previous.provenanceReviewId, "LPR-001-D83");
  assert.equal(previous.mutationLog[0].id, "M-035");
  assert.deepEqual(record.assessments, previous.assessments);
  assert.deepEqual(record.instances.map(item => item.vectors), previous.instances.map(item => item.vectors));
  const altered = structuredClone(record);
  altered.instances[4].description += " altered";
  assert.throws(() => withoutD115(altered), /D115 current record mismatch/);
});

test("Issue #427 admission is an exact append that keeps the D115 marker", () => {
  const record = withoutChangesAfterIssue427(ALL_RECORDS.find(item => item.id === "FR-AM-0006"));
  const previous = withoutIssue427(record);
  assert.deepEqual(record.instances.slice(previous.instances.length).map(item => item.id), ["IN-016"]);
  assert.deepEqual(record.assessments, previous.assessments);
  assert.equal(record.provenanceReviewId, "LPR-001-D115");
  assert.equal(previous.mutationLog[0].id, "M-041");
  const altered = structuredClone(record);
  altered.instances.at(-1).description += " altered";
  assert.throws(() => withoutIssue427(altered));
});

test("D115 follow-up corrects only the IN-009 preprint date", () => {
  const record = withoutIssue431(ALL_RECORDS.find(item => item.id === "FR-AM-0006"));
  const previous = withoutD115FollowUp(record);
  assert.deepEqual(record.instances.filter((item, i) => JSON.stringify(item) !== JSON.stringify(previous.instances[i])).map(item => item.id), ["IN-009"]);
  assert.deepEqual(record.assessments, previous.assessments);
  assert.equal(record.provenanceReviewId, "LPR-001-D115");
  assert.equal(previous.mutationLog[0].id, "M-042");
  const altered = structuredClone(record);
  altered.instances[8].description += " altered";
  assert.throws(() => withoutD115FollowUp(altered), /revision current record mismatch/);
});

test("Issue #431 revises only IN-005 and keeps its vector", () => {
  const record = ALL_RECORDS.find(item => item.id === "FR-AM-0006");
  const previous = withoutIssue431(record);
  assert.deepEqual(record.instances.filter((item, i) => JSON.stringify(item) !== JSON.stringify(previous.instances[i])).map(item => item.id), ["IN-005"]);
  assert.deepEqual(record.instances[4].vectors, previous.instances[4].vectors);
  assert.equal(record.instances[4].sources.length, 3);
  assert.equal("sources" in previous.instances[4], false);
  assert.deepEqual(record.assessments, previous.assessments);
  assert.equal(record.provenanceReviewId, "LPR-001-D115");
  assert.equal(previous.mutationLog[0].id, "M-043");
  const altered = structuredClone(record);
  altered.instances[4].description += " altered";
  assert.throws(() => withoutIssue431(altered), /revision current record mismatch/);
});
