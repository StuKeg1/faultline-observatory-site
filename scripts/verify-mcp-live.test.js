import test from "node:test";
import assert from "node:assert/strict";
import { ALL_RECORDS, PROGRAMMES } from "../src/data/corpus.js";
import { assertDeployment, assertRecordParity, assertProgrammeParity, expectedFullRecord, retryCompleteMcpCheck } from "./verify-mcp-live.js";

test("live MCP gate rejects a stale fingerprint even when the corpus count matches", () => {
  const commit = "a".repeat(40);
  assertDeployment({ commit, canonical: true }, commit);
  assert.throws(() => assertDeployment({ commit: "b".repeat(40), canonical: true }, commit));
});

test("live MCP gate checks field parity, not only record counts", () => {
  const records = ALL_RECORDS.slice(0, 2);
  const response = { count: records.length, records: records.map(expectedFullRecord) };
  assertRecordParity(response, records);
  const changed = structuredClone(response);
  changed.records[0].instances[0].description = "stale evidence";
  assert.throws(() => assertRecordParity(changed, records));
  const missing = structuredClone(response);
  missing.records.pop();
  assert.throws(() => assertRecordParity(missing, records));
  const duplicate = structuredClone(response);
  duplicate.records[1] = duplicate.records[0];
  assert.throws(() => assertRecordParity(duplicate, records));
});

test("live MCP gate checks programme boundaries and metadata", () => {
  const programmes = PROGRAMMES.map(p => ({ ...p, recordCount: ALL_RECORDS.filter(r => r.programme === p.id).length }));
  assertProgrammeParity(programmes);
  programmes[0].recordCount++;
  assert.throws(() => assertProgrammeParity(programmes));
});

test("full MCP parity is retried even when the fingerprint already matches", async () => {
  const expected = "a".repeat(40);
  const previous = "b".repeat(40);
  const observations = [];
  const sleeps = [];
  const result = await retryCompleteMcpCheck({
    attempts: 3, intervalMs: 5,
    sleep: async ms => { sleeps.push(ms); },
    onRetry: (error, attempt) => observations.push({ message: error.message, attempt }),
    check: async attempt => {
      // Simulate the observed failure: HTTP fingerprint is current each time,
      // but the first MCP faultline_about response still reports the old version.
      assertDeployment({ commit: expected, canonical: true }, expected);
      assert.equal(attempt === 1 ? previous : expected, expected, "MCP about reports stale version");
      return "full parity passed";
    },
  });
  assert.equal(result, "full parity passed");
  assert.deepEqual(sleeps, [5]);
  assert.equal(observations.length, 1);
  assert.match(observations[0].message, /stale version/);
});

test("retry gate fails closed after bounded stale MCP protocol responses", async () => {
  let checks = 0;
  await assert.rejects(() => retryCompleteMcpCheck({
    attempts: 3,
    intervalMs: 0,
    sleep: async () => {},
    check: async () => {
      checks++;
      assert.equal("old", "new", "MCP about mismatch");
    },
  }), /MCP about mismatch/);
  assert.equal(checks, 3);
});

test("retry gate rejects invalid configuration and propagates parity errors", async () => {
  await assert.rejects(() => retryCompleteMcpCheck({ attempts: 0, check: async () => {} }), /attempts/);
  await assert.rejects(() => retryCompleteMcpCheck({ attempts: 1, check: async () => { throw Error("record field mismatch"); } }), /record field mismatch/);
});
