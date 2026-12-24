import test from "node:test";
import assert from "node:assert/strict";
import { ALL_RECORDS } from "./corpus.js";
import { withoutDecemberScout, withoutF313Pilot } from "./historicalCheckpointTestSupport.js";

const expected = [
  ["FR-QE-0008", ["IN-016"], [], ["M-027"]],
  ["FR-AI-0002", ["IN-010"], [], ["M-018"]],
  ["FR-AM-0005", ["IN-008", "IN-009"], ["AS-006"], ["M-030", "M-029", "M-028"]],
  ["FR-BT-0004", ["IN-010"], [], ["M-022"]],
];
test("19 December admissions are exact, independently reversible append-only checkpoints", () => {
  for (const [id, instanceIds, assessmentIds, mutationIds] of expected) {
    const record = withoutF313Pilot(ALL_RECORDS.find(r => r.id === id));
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
