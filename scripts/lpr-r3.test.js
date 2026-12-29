import test from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdtempSync, mkdirSync, readFileSync, writeFileSync, rmSync } from "node:fs";
import { join } from "node:path";
import { tmpdir } from "node:os";
import { ALL_RECORDS as frozen } from "../tests/frozen-r2/corpus.js";
import { FR_AM_0007 as original } from "../tests/frozen-r2/records/FR-AM-0007.js";
import { json, makePacket, planClose, resumeFindings, finalPath, renderGaps, describeClose } from "./lpr-r3-core.js";
import { prepare, close, renderRecord } from "./lpr-r3.js";
import { syntheticFindings, syntheticReview, sourceEdit, syntheticSource, syntheticAudit, scenarios } from "./lpr-r3-fixture.js";
import { validateRecordChanges, validateFinalReceipts, citedSources } from "./validate-r1-integrity.js";

const date = "2026-12-29";
const recordSource = new URL("../tests/frozen-r2/records/FR-AM-0007.js", import.meta.url);
const fixture = () => makePacket(original, "LPR-001-D116", "a".repeat(40), {});
const plan = (draft, review = syntheticReview(draft), packet = fixture()) => planClose({
  packet, record: original, records: [original], receipts: {}, findingsBytes: json(draft), reviewBytes: json(review), date,
});
for (const [scenario, outcome, status] of [
  ["clean", "verified", "not_required"], ["correction", "pass_after_correction", "completed"],
  ["gap", "reviewed_with_gaps", "gaps_open"], ["correction-gap", "reviewed_with_gaps", "gaps_open"],
]) {
  test(`R3 ${scenario} closes and passes R1 without changing assessments/vectors`, async () => {
    const draft = syntheticFindings(fixture(), scenario);
    const result = plan(draft);
    assert.equal(result.receipt.provenanceOutcome, outcome);
    assert.equal(result.receipt.provenanceRepairStatus, status);
    assert.equal(result.corrections.length, scenario.includes("correction") ? 1 : 0);
    assert.deepEqual(result.updated.assessments, original.assessments);
    assert.deepEqual(result.updated.instances.map(i => i.vectors), original.instances.map(i => i.vectors));
    assert.deepEqual(validateRecordChanges(result.records, [original]), []);
    assert.deepEqual(validateFinalReceipts(result.records, result.receipts, [original], {}), []);
    const rendered = await renderRecord(readFileSync(recordSource, "utf8"), original, result);
    assert.ok(rendered.includes(result.receipt.reviewId));
    if (scenario.includes("gap")) assert.match(renderGaps(result.receipts), /Retrieve the synthetic unavailable source/);
    else assert.match(renderGaps(result.receipts), /No open gaps/);
  });
}
test("all three exact correction kinds render across every evidence row of 32 frozen source layouts", async () => {
  for (const record of frozen) {
    const packet = makePacket(record, "LPR-001-D116", "a".repeat(40), {});
    const draft = syntheticFindings(packet);
    for (const [index, item] of draft.instances.entries()) {
      const oldText = packet.instances[index].description;
      const evidence = packet.instances[index];
      item.corrections.description = { oldValue: oldText, newValue: oldText + " Synthetic layout check." };
      item.corrections.title = { oldValue: evidence.qualifiedEvent, newValue: evidence.qualifiedEvent + " Synthetic title." };
      item.corrections.source = evidence.structuredSources.length ?
        sourceEdit("replace", "structured", 0, evidence.structuredSources[0], syntheticSource) :
        sourceEdit("add", "structured", 0, null, syntheticSource);
      item.disposition = "corrected";
    }
    const result = planClose({ packet, record, records: frozen, receipts: {}, findingsBytes: json(draft), reviewBytes: json(syntheticReview(draft)), date });
    assert.equal(result.corrections.length, 3 * record.instances.length, record.id);
    await renderRecord(readFileSync(new URL("../tests/frozen-r2/records/" + record.id + ".js", import.meta.url), "utf8"), record, result);
  }
});
for (const scenario of ["title", "source-add", "source-replace", "source-remove", "last-source-remove", "legacy-add", "legacy-replace", "legacy-remove", "mixed"]) {
  test(`R3 ${scenario}: final record, receipt, exact mutation and PR description agree`, async () => {
    const record = frozen.find(r => r.id === scenarios[scenario].recordId);
    const packet = makePacket(record, "LPR-001-D116", "a".repeat(40), {});
    const draft = syntheticFindings(packet, scenario);
    const result = planClose({ packet, record, records: frozen, receipts: {}, findingsBytes: json(draft), reviewBytes: json(syntheticReview(draft)), date });
    assert.equal(result.receipt.provenanceOutcome, scenarios[scenario].outcome);
    assert.deepEqual(result.updated.assessments, record.assessments);
    assert.deepEqual(result.updated.instances.map(i => i.vectors), record.instances.map(i => i.vectors));
    assert.deepEqual(result.updated.lineage, record.lineage);
    const item = result.corrections[0];
    const before = record.instances.find(i => i.id === item.instanceId);
    const after = result.updated.instances.find(i => i.id === item.instanceId);
    const receiptItem = result.receipt.instances.find(i => i.instanceId === item.instanceId);
    assert.deepEqual(receiptItem.sources.map(({ kind, reference }) => ({ kind, reference })), citedSources(after));
    assert.equal(result.corrections.length, scenario === "mixed" ? 3 : 1);
    assert.equal(result.mutations.length, result.corrections.length + 1);
    const description = describeClose(result);
    for (const c of result.corrections) {
      const expected = v => c.kind === "source" ? JSON.stringify(v) : v;
      assert.ok(description.includes("Before: " + expected(c.oldValue)));
      assert.ok(description.includes("After: " + expected(c.newValue)));
      const field = c.kind === "description" ? "description_corrected" : c.kind === "title" ? "evidence_correction" : "provenance_correction";
      assert.ok(result.mutations.some(m => m.field === field && m.note.includes(c.instanceId) && m.from === expected(c.oldValue) && m.to === expected(c.newValue)));
    }
    if (scenario === "title" || scenario === "mixed") {
      assert.notEqual(after.qualifiedEvent, before.qualifiedEvent);
      assert.ok(receiptItem.finding.includes(after.qualifiedEvent));
    }
    if (scenario === "source-add" || scenario === "legacy-add") {
      assert.equal(citedSources(before).length, 0);
      assert.equal(receiptItem.sources.length, 1);
      assert.equal(receiptItem.sources[0].status, "verified");
      assert.equal(receiptItem.disposition, "corrected");
    }
    if (scenario === "source-replace" || scenario === "mixed") {
      assert.deepEqual(after.sources[0], syntheticSource);
      assert.deepEqual(receiptItem.sources.find(s => s.kind === "structured").reference, syntheticSource);
      assert.deepEqual(receiptItem.sources.find(s => s.kind === "structured").finding, syntheticAudit.finding);
    }
    if (scenario === "source-remove" || scenario === "legacy-remove") assert.equal(citedSources(after).length, citedSources(before).length - 1);
    if (scenario === "last-source-remove") {
      assert.equal(receiptItem.sources.length, 0);
      assert.equal(receiptItem.disposition, "unresolved");
      assert.equal(Object.hasOwn(after, "sources"), false);
      assert.match(renderGaps(result.receipts), /No source cited/);
    }
    assert.deepEqual(validateRecordChanges(result.records, frozen), []);
    assert.deepEqual(validateFinalReceipts(result.records, result.receipts, frozen, {}), []);
    await renderRecord(readFileSync(new URL("../tests/frozen-r2/records/" + record.id + ".js", import.meta.url), "utf8"), record, result);
  });
}
test("wrong exact old structured source and wrong sourceReference rejected", () => {
  for (const scenario of ["source-replace", "legacy-replace"]) {
    const draft = syntheticFindings(fixture(), scenario);
    const edit = draft.instances.find(i => i.corrections.source).corrections.source;
    edit.oldValue = typeof edit.oldValue === "string" ? edit.oldValue + " wrong" : { ...edit.oldValue, citation: "Wrong citation" };
    assert.throws(() => plan(draft), /old source(?:Reference)? mismatch/);
  }
});
test("invalid new structured source rejected by the existing provenance validator", () => {
  const draft = syntheticFindings(fixture(), "source-replace");
  const edit = draft.instances.find(i => i.corrections.source).corrections.source;
  edit.newValue = { citation: "Synthetic invalid", url: "file:///tmp/no" };
  assert.throws(() => plan(draft), /url must use http or https/);
  edit.newValue = { citation: "Synthetic invalid", extraField: "not admitted" };
  assert.throws(() => plan(draft), /not admitted by PA-002/);
});
test("new source must have its own audit; unresolved additions keep a gap", () => {
  const draft = syntheticFindings(fixture(), "source-replace");
  const edit = draft.instances.find(i => i.corrections.source).corrections.source;
  edit.audit = null;
  assert.match(plan(draft).waiting.join(" "), /new source audit/);
  edit.audit = { ...syntheticAudit, status: "unresolved" };
  const closed = plan(draft);
  assert.equal(closed.receipt.provenanceOutcome, "reviewed_with_gaps");
});
test("unsupported field corrections or explicit operator issues cannot close", () => {
  const draft = syntheticFindings(fixture(), "mixed");
  draft.operatorIssue = "Lineage correction required";
  assert.throws(() => plan(draft), /Operator decision required: Lineage/);
  draft.operatorIssue = null;
  draft.instances[0].corrections.vectors = { oldValue: [], newValue: ["synthetic"] };
  assert.throws(() => plan(draft), /operator decision required/);
});
test("rejecting findings requires operator deletion and a new Prepare", () => {
  const draft = syntheticFindings(fixture());
  assert.throws(() => plan(draft, syntheticReview(draft, { decision: "CHANGES REQUIRED" })), /delete this lpr\/ branch and run Prepare again/);
});
test("unsupported claim and unresolved material discrepancy stop for operator", () => {
  for (const disposition of ["unsupported_claim", "material_discrepancy"]) {
    const draft = syntheticFindings(fixture());
    draft.instances[0].disposition = disposition;
    assert.throws(() => plan(draft), /operator decision required/);
  }
});
test("partial findings resume without overwriting fields, retained verification and unsourced gaps", () => {
  const packet = fixture();
  const partial = resumeFindings(packet);
  partial.auditor = "Existing auditor";
  partial.instances[0].finding = "Existing finding";
  const resumed = resumeFindings(packet, partial);
  assert.deepEqual(resumed, partial);
  assert.ok(plan(partial).waiting.length);
  const closed = plan(syntheticFindings(packet));
  const next = makePacket(closed.updated, "LPR-001-D117", "b".repeat(40), closed.receipts);
  assert.ok(next.instances[0].sources[0].retained);
  const retained = resumeFindings(next);
  assert.equal(retained.instances[0].sources[0].status, "verified");
  const changed = structuredClone(closed.updated);
  changed.instances[0].description += " Changed.";
  assert.equal(makePacket(changed, "LPR-001-D117", "b".repeat(40), closed.receipts).instances[0].sources[0].retained, null);
  const noSource = structuredClone(original);
  delete noSource.instances[0].sourceReference;
  delete noSource.instances[0].sources;
  const unsourced = makePacket(noSource, "LPR-001-D116", "a".repeat(40), {});
  const draft = syntheticFindings(unsourced);
  const result = planClose({ packet: unsourced, record: noSource, records: [noSource], receipts: {}, findingsBytes: json(draft), reviewBytes: json(syntheticReview(draft)), date });
  assert.equal(result.receipt.provenanceOutcome, "reviewed_with_gaps");
  assert.match(renderGaps(result.receipts), /No source cited/);
});
test("legacy amendment gaps are listed without changing the historical outcome, then superseded by a new final", () => {
  const legacy = { recordId: original.id, reviewId: original.provenanceReviewId, provenanceOutcome: "verified", amendments: [
    { remainingGaps: ["IN-001: earlier question"] },
    { remainingGaps: ["IN-002: latest question"], sourceChecks: [{ instanceId: "IN-002", sourceUrl: "https://example.invalid/source" }] },
  ] };
  const receipts = { "legacy.json": legacy };
  const before = renderGaps(receipts, [original]);
  assert.match(before, /Historical follow-up/);
  assert.match(before, /latest question/);
  assert.match(before, /https:\/\/example.invalid\/source/);
  assert.doesNotMatch(before, /earlier question/);
  const closed = plan(syntheticFindings(fixture()));
  assert.match(renderGaps({ ...receipts, ...closed.receipts }, closed.records), /No open gaps/);
});
test("findings edited after review require a new review, even whitespace changes", () => {
  const draft = syntheticFindings(fixture());
  const review = syntheticReview(draft);
  draft.instances[0].finding += " Revised.";
  assert.match(plan(draft, review).waiting.join(" "), /SHA-256/);
  const bytes = json(draft);
  assert.match(planClose({ packet: fixture(), record: original, records: [original], receipts: {}, findingsBytes: bytes + " ", reviewBytes: json(syntheticReview(draft)), date }).waiting.join(" "), /SHA-256/);
});
test("same auditor and reviewer rejected", () => {
  const draft = syntheticFindings(fixture());
  assert.throws(() => plan(draft, syntheticReview(draft, { reviewer: "  " + draft.auditor.toUpperCase() })), /distinct/);
});
test("wrong exact old text rejected", () => {
  const draft = syntheticFindings(fixture(), "correction");
  draft.instances.find(i => i.corrections.description).corrections.description.oldValue += " ";
  assert.throws(() => plan(draft), /old text mismatch/);
});

function git(root, ...args) {
  return execFileSync("git", args, { cwd: root, encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] }).trim();
}
function author(root) {
  git(root, "config", "user.name", "Synthetic R3");
  git(root, "config", "user.email", "r3@example.invalid");
}
async function withRepo(fn) {
  const dir = mkdtempSync(join(tmpdir(), "faultline-r3-test-"));
  try {
    const remote = join(dir, "origin.git"), root = join(dir, "main"), audit = join(dir, "audit");
    mkdirSync(remote); mkdirSync(root);
    git(remote, "init", "--bare", "--initial-branch=main");
    git(root, "init", "--initial-branch=main"); author(root);
    mkdirSync(join(root, "src/data/records"), { recursive: true });
    mkdirSync(join(root, "docs/reviews"), { recursive: true });
    mkdirSync(join(root, "data"));
    writeFileSync(join(root, "src/data/records/FR-AM-0007.js"), readFileSync(recordSource));
    writeFileSync(join(root, "docs/reviews/.gitkeep"), "");
    writeFileSync(join(root, "data/.gitkeep"), "");
    git(root, "add", "."); git(root, "commit", "-m", "Synthetic baseline");
    git(root, "remote", "add", "origin", remote); git(root, "push", "-u", "origin", "main");
    const options = { root, records: [original], deferrals: {}, date };
    const prepared = prepare(options);
    git(dir, "clone", "--branch", prepared.branch, remote, audit); author(audit);
    const draft = syntheticFindings(prepared.packet, "correction-gap");
    const pushData = (extra = false, overrides = {}) => {
      writeFileSync(join(audit, "findings.json"), json(draft));
      writeFileSync(join(audit, "review.json"), json(syntheticReview(draft, overrides)));
      if (extra) writeFileSync(join(audit, "unexpected.txt"), "not permitted");
      git(audit, "add", "."); git(audit, "commit", "-m", "Synthetic audit data"); git(audit, "push");
    };
    const remoteHead = () => git(remote, "rev-parse", "refs/heads/" + prepared.branch);
    await fn({ root, remote, audit, options, prepared, draft, pushData, remoteHead });
  } finally { rmSync(dir, { recursive: true, force: true }); }
}

test("repeated Prepare and incomplete/repeated Close do not commit; real Git closure removes work files", async () => {
  await withRepo(async ({ remote, options, prepared, pushData, remoteHead }) => {
    assert.match(prepare(options).waiting.join(" "), /Open LPR branch/);
    assert.equal(remoteHead(), prepared.head);
    assert.match((await close({ ...options, branch: prepared.branch })).waiting.join(" "), /findings.json/);
    assert.equal(remoteHead(), prepared.head);
    pushData();
    const closed = await close({ ...options, branch: prepared.branch });
    assert.equal(closed.head, remoteHead());
    assert.match(closed.description, /Before:.*\n {2}After:/);
    assert.match(closed.description, /Open gaps/);
    for (const path of ["packet.json", "findings.json", "review.json"]) assert.equal(git(remote, "ls-tree", closed.head, "--", path), "");
    assert.ok(git(remote, "ls-tree", closed.head, "--", finalPath(closed.receipt)));
    assert.match((await close({ ...options, branch: prepared.branch })).waiting.join(" "), /Already closed/);
    assert.equal(remoteHead(), closed.head);
    assert.match(prepare(options).waiting.join(" "), /Open LPR branch/);
  });
});

test("record changed on main since packet stops without a commit", async () => {
  await withRepo(async ({ root, options, prepared, pushData, remoteHead }) => {
    pushData();
    const head = remoteHead();
    const path = join(root, "src/data/records/FR-AM-0007.js");
    writeFileSync(path, readFileSync(path, "utf8") + "\n// Synthetic main change\n");
    git(root, "add", "."); git(root, "commit", "-m", "Main changed"); git(root, "push");
    await assert.rejects(close({ ...options, branch: prepared.branch }), /Record changed on main.*delete this lpr\/ branch and run Prepare again/);
    assert.equal(remoteHead(), head);
  });
});
test("extra branch file stops without a commit", async () => {
  await withRepo(async ({ options, prepared, pushData, remoteHead }) => {
    pushData(true);
    const head = remoteHead();
    await assert.rejects(close({ ...options, branch: prepared.branch }), /Unexpected branch change/);
    assert.equal(remoteHead(), head);
  });
});

test("a rejected review branch cannot be resurrected with a subsequent ACCEPT", async () => {
  await withRepo(async ({ options, prepared, pushData, remoteHead }) => {
    pushData(false, { decision: "CHANGES REQUIRED" });
    const rejected = remoteHead();
    await assert.rejects(close({ ...options, branch: prepared.branch }), /delete this lpr\/ branch and run Prepare again/);
    assert.equal(remoteHead(), rejected);
    pushData(false, { decision: "ACCEPT" });
    const replaced = remoteHead();
    await assert.rejects(close({ ...options, branch: prepared.branch }), /Review rejected/);
    assert.equal(remoteHead(), replaced);
  });
});
