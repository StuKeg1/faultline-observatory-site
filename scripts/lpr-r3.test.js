import test from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdtempSync, mkdirSync, readFileSync, writeFileSync, rmSync } from "node:fs";
import { join } from "node:path";
import { tmpdir } from "node:os";
import { ALL_RECORDS as frozen } from "../tests/frozen-r2/corpus.js";
import { FR_AM_0007 as original } from "../tests/frozen-r2/records/FR-AM-0007.js";
import { json, makePacket, planClose, resumeFindings, finalPath, renderGaps, describeClose } from "./lpr-r3-core.js";
import { FOLLOWUPS_DATA, FOLLOWUPS_DOC, renderFollowUps, checkFollowUpHistory, checkFollowUpList } from "./lpr-followups.js";
import { prepare, weeklyClose, renderRecord, auditStatus } from "./lpr-r3.js";
import { syntheticFindings, syntheticReview, sourceLists, syntheticSource, syntheticSources, syntheticAudit, scenarios } from "./lpr-r3-fixture.js";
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
      item.corrections.source = sourceLists(evidence, evidence.sourceReference, [syntheticSource, ...evidence.structuredSources.slice(1)]);
      item.disposition = "corrected";
    }
    const result = planClose({ packet, record, records: frozen, receipts: {}, findingsBytes: json(draft), reviewBytes: json(syntheticReview(draft)), date });
    assert.equal(result.corrections.length, 3 * record.instances.length, record.id);
    await renderRecord(readFileSync(new URL("../tests/frozen-r2/records/" + record.id + ".js", import.meta.url), "utf8"), record, result);
  }
});
for (const scenario of ["title", "source-add", "source-replace", "source-remove", "last-source-remove", "legacy-add", "legacy-replace", "legacy-remove", "mixed", "three-source-add", "multi-replace-remove", "legacy-to-structured"]) {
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
      const field = c.kind === "description" ? "description_corrected" : c.kind === "title" ? "evidence_correction" : "provenance_correction";
      const mutation = result.mutations.find(m => m.field === field && m.note.includes(c.instanceId));
      assert.ok(mutation);
      if (c.kind === "source") {
        assert.match(mutation.from, /^(Sources removed:|No sources removed)/);
        assert.match(mutation.to, /^(Sources added:|No sources added)/);
        assert.ok(description.includes(mutation.from));
        assert.ok(description.includes(mutation.to));
        for (const [rows, value] of [[c.removed, mutation.from], [c.added, mutation.to]]) {
          for (const { reference } of rows) {
            for (const part of typeof reference === "string" ? [reference] :
              [reference.citation, reference.doi, reference.url, reference.locator].filter(Boolean)) {
              assert.ok(value.includes(part));
            }
          }
        }
      } else {
        assert.equal(mutation.from, c.oldValue);
        assert.equal(mutation.to, c.newValue);
        assert.ok(description.includes("Before: " + c.oldValue));
        assert.ok(description.includes("After: " + c.newValue));
      }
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
    if (scenario === "three-source-add") {
      assert.equal(citedSources(before).length, 0);
      assert.deepEqual(after.sources, syntheticSources);
      assert.equal(receiptItem.sources.length, 3);
      assert.ok(receiptItem.sources.every(s => s.status === "verified"));
      assert.equal(item.added.length, 3);
      assert.equal(item.removed.length, 0);
    }
    if (scenario === "multi-replace-remove") {
      assert.equal(item.removed.length, 3);
      assert.equal(item.added.length, 2);
      assert.deepEqual(after.sources, [...syntheticSources.slice(0, 2), ...before.sources.slice(3)]);
      assert.equal(receiptItem.sources.find(s => s.finding === "Retained fourth original source audit.").reference.citation, before.sources[3].citation);
    }
    if (scenario === "legacy-to-structured") {
      assert.ok(before.sourceReference);
      assert.equal(Object.hasOwn(after, "sourceReference"), false);
      assert.deepEqual(after.sources, [...before.sources, ...syntheticSources]);
      assert.equal(item.removed.length, 1);
      assert.equal(item.removed[0].kind, "sourceReference");
      assert.equal(item.added.length, 3);
    }
    assert.deepEqual(validateRecordChanges(result.records, frozen), []);
    assert.deepEqual(validateFinalReceipts(result.records, result.receipts, frozen, {}), []);
    await renderRecord(readFileSync(new URL("../tests/frozen-r2/records/" + record.id + ".js", import.meta.url), "utf8"), record, result);
  });
}
test("wrong exact old structured source list and wrong sourceReference rejected", () => {
  for (const scenario of ["source-replace", "legacy-replace"]) {
    const draft = syntheticFindings(fixture(), scenario);
    const edit = draft.instances.find(i => i.corrections.source).corrections.source;
    if (scenario === "legacy-replace") edit.oldSourceReference += " wrong";
    else edit.oldSources[0] = { ...edit.oldSources[0], citation: "Wrong citation" };
    assert.throws(() => plan(draft), /old source list mismatch/);
  }
});
test("invalid new structured source rejected by the existing provenance validator", () => {
  const draft = syntheticFindings(fixture(), "source-replace");
  const edit = draft.instances.find(i => i.corrections.source).corrections.source;
  edit.newSources[0] = { citation: "Synthetic invalid", url: "file:///tmp/no" };
  assert.throws(() => plan(draft), /url must use http or https/);
  edit.newSources[0] = { citation: "Synthetic invalid", extraField: "not admitted" };
  assert.throws(() => plan(draft), /not admitted by PA-002/);
});
test("new source must have its own audit; unresolved additions keep a gap", () => {
  const draft = syntheticFindings(fixture(), "source-replace");
  const edit = draft.instances.find(i => i.corrections.source).corrections.source;
  const audit = edit.audits.pop();
  assert.match(plan(draft).waiting.join(" "), /new source audit/);
  edit.audits.push({ ...audit, status: "unresolved" });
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
test("CHANGES REQUIRED waits without a closure, and later ACCEPT can withdraw the objection", () => {
  const draft = syntheticFindings(fixture());
  assert.match(plan(draft, syntheticReview(draft, { decision: "CHANGES REQUIRED" })).waiting.join(" "), /CHANGES REQUIRED/);
  assert.equal(plan(draft).receipt.provenanceOutcome, "verified");
  // A reviewer may reject a malformed proposal rather than accept it.
  const invalid = syntheticFindings(fixture(), "source-replace");
  invalid.instances.find(i => i.corrections.source).corrections.source.oldSources = [];
  assert.match(plan(invalid, syntheticReview(invalid, { decision: "CHANGES REQUIRED" })).waiting.join(" "), /CHANGES REQUIRED/);
});
test("missing middle new audit waits and duplicate occurrences cannot reuse one audit", () => {
  const record = frozen.find(r => r.id === "FR-AI-0001");
  const packet = makePacket(record, "LPR-001-D116", "a".repeat(40), {});
  const draft = syntheticFindings(packet, "three-source-add");
  const item = draft.instances.find(i => i.corrections.source);
  const edit = item.corrections.source;
  const middle = edit.audits.splice(1, 1)[0];
  const finish = () => planClose({ packet, record, records: frozen, receipts: {}, findingsBytes: json(draft), reviewBytes: json(syntheticReview(draft)), date });
  assert.match(finish().waiting.join(" "), /second source/);
  edit.audits.push(middle);
  edit.newSources.push(structuredClone(syntheticSources[0]));
  assert.match(finish().waiting.join(" "), /new source audit/);
  edit.audits.push({ ...edit.audits[0], finding: "Independent duplicate occurrence audit." });
  const result = finish();
  const receipt = result.receipt.instances.find(i => i.instanceId === item.instanceId);
  assert.equal(receipt.sources.length, 4);
  assert.equal(receipt.sources[3].finding, "Independent duplicate occurrence audit.");
});
test("reordered exact unchanged sources retain their original audited results; extra new audit is rejected", () => {
  const packet = fixture();
  const draft = syntheticFindings(packet);
  const row = packet.instances.find(i => i.structuredSources.length >= 2);
  const item = draft.instances.find(i => i.instanceId === row.instanceId);
  item.sources.forEach((s, i) => { s.finding = "Original audit " + i; });
  item.corrections.source = sourceLists(row, row.sourceReference, [...row.structuredSources].reverse());
  item.disposition = "corrected";
  assert.equal(item.corrections.source.audits.length, 0);
  const result = plan(draft);
  const receipt = result.receipt.instances.find(i => i.instanceId === item.instanceId);
  for (const source of receipt.sources) assert.equal(source.finding, item.sources.find(s => JSON.stringify(s.reference) === JSON.stringify(source.reference)).finding);
  assert.match(describeClose(result), /Sources reordered only/);
  item.corrections.source.audits.push({ ...item.sources[0] });
  assert.throws(() => plan(draft), /audit does not match a new or changed source/);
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
async function withRepo(fn, records = [original]) {
  const dir = mkdtempSync(join(tmpdir(), "faultline-r3-test-"));
  try {
    const remote = join(dir, "origin.git"), root = join(dir, "main"), audit = join(dir, "audit");
    mkdirSync(remote); mkdirSync(root);
    git(remote, "init", "--bare", "--initial-branch=main");
    git(root, "init", "--initial-branch=main"); author(root);
    mkdirSync(join(root, "src/data/records"), { recursive: true });
    mkdirSync(join(root, "docs/reviews"), { recursive: true });
    mkdirSync(join(root, "data"));
    for (const record of records) {
      const name = `records/${record.id}.js`;
      writeFileSync(join(root, "src/data", name), readFileSync(new URL(`../tests/frozen-r2/${name}`, import.meta.url)));
    }
    writeFileSync(join(root, "docs/reviews/.gitkeep"), "");
    writeFileSync(join(root, FOLLOWUPS_DATA), json([]));
    writeFileSync(join(root, FOLLOWUPS_DOC), renderFollowUps([]));
    git(root, "add", "."); git(root, "commit", "-m", "Synthetic baseline");
    git(root, "remote", "add", "origin", remote); git(root, "push", "-u", "origin", "main");
    const options = { root, records, deferrals: {}, date };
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

test("Prepare skips an open record and Weekly Close preserves the audit branch", async () => {
  await withRepo(async ({ remote, options, prepared, pushData, remoteHead }) => {
    assert.match(prepare(options).waiting.join(" "), /No eligible record/);
    assert.equal(remoteHead(), prepared.head);
    assert.match((await weeklyClose(options)).waiting.join(" "), /findings.json/);
    assert.equal(remoteHead(), prepared.head);
    pushData();
    const closed = await weeklyClose(options);
    assert.notEqual(closed.head, remoteHead());
    assert.match(closed.description, /Before:.*\n {2}After:/);
    assert.match(closed.description, /Open gaps/);
    for (const path of ["packet.json", "findings.json", "review.json"]) assert.equal(git(remote, "ls-tree", closed.head, "--", path), "");
    assert.ok(git(remote, "ls-tree", closed.head, "--", finalPath(closed.accepted[0].receipt)));
    assert.deepEqual(JSON.parse(git(remote, "show", closed.head + ":" + FOLLOWUPS_DATA)), []);
    const rebuilt = await weeklyClose(options);
    assert.equal(rebuilt.branch, closed.branch);
    assert.deepEqual(rebuilt.accepted, closed.accepted);
    assert.match(prepare(options).waiting.join(" "), /No eligible record/);
  });
});

test("record changed on main since packet stops without a commit", async () => {
  await withRepo(async ({ root, options, prepared, pushData, remoteHead }) => {
    pushData();
    const head = remoteHead();
    const path = join(root, "src/data/records/FR-AM-0007.js");
    writeFileSync(path, readFileSync(path, "utf8") + "\n// Synthetic main change\n");
    git(root, "add", "."); git(root, "commit", "-m", "Main changed"); git(root, "push");
    assert.match((await weeklyClose(options)).waiting.join(" "), /Record changed on main/);
    assert.equal(remoteHead(), head);
  });
});
test("extra branch file stops without a commit", async () => {
  await withRepo(async ({ options, prepared, pushData, remoteHead }) => {
    pushData(true);
    const head = remoteHead();
    assert.match((await weeklyClose(options)).waiting.join(" "), /Unexpected audit change/);
    assert.equal(remoteHead(), head);
  });
});

for (const revised of [true, false]) {
  test(`CHANGES REQUIRED then ACCEPT on the same branch (${revised ? "revised findings" : "unchanged findings"})`, async () => {
    await withRepo(async ({ options, prepared, draft, pushData, remoteHead, audit }) => {
      pushData(false, { decision: "CHANGES REQUIRED" });
      const rejected = remoteHead();
      let result = await weeklyClose(options);
      assert.match(result.waiting.join(" "), /CHANGES REQUIRED/);
      assert.equal(remoteHead(), rejected);
      if (revised) {
        const oldReview = syntheticReview(draft);
        draft.instances[0].finding += " Revised following reviewer feedback.";
        // Push revised findings without touching the old review.
        writeFileSync(join(audit, "findings.json"), json(draft));
        git(audit, "add", "findings.json"); git(audit, "commit", "-m", "Revised findings"); git(audit, "push");
        const changed = remoteHead();
        result = await weeklyClose(options);
        assert.match(result.waiting.join(" "), /SHA-256/);
        assert.equal(remoteHead(), changed);
        // An ACCEPT for the older version must also wait.
        writeFileSync(join(audit, "review.json"), json(oldReview));
        git(audit, "add", "review.json"); git(audit, "commit", "-m", "Old acceptance"); git(audit, "push");
        const stale = remoteHead();
        result = await weeklyClose(options);
        assert.match(result.waiting.join(" "), /SHA-256/);
        assert.equal(remoteHead(), stale);
      }
      pushData(false, { decision: "ACCEPT" });
      const accepted = remoteHead();
      const closed = await weeklyClose(options);
      assert.ok(closed.accepted[0].receipt);
      assert.notEqual(closed.head, accepted);
      assert.equal(remoteHead(), accepted);
    });
  });
}

const resolution = (item, sources) => ({
  instanceId: item.instanceId,
  finding: "Reviewer resolved the specified source questions.",
  sources: sources.map(({ kind, reference }) => ({ kind, reference, depth: "Full text", finding: "Reviewer verified the source." })),
});

test("current acceptance resolves source occurrences and preserves a remaining gap", () => {
  const draft = syntheticFindings(fixture());
  const item = draft.instances.find(row => row.sources.length >= 2);
  const [first, second] = item.sources;
  first.status = second.status = "unresolved";
  item.disposition = "unresolved";
  const review = gapResolutions => syntheticReview(draft, { gapResolutions });
  const one = [resolution(item, [first])];
  const partial = plan(draft, review(one));
  assert.equal(partial.receipt.provenanceOutcome, "reviewed_with_gaps");
  assert.ok(partial.mutations[0].note.includes(`Source gaps closed by reviewer: ${item.instanceId} (1 of 2)`));
  const both = [resolution(item, [first, second])];
  const result = plan(draft, review(both));
  const audited = result.receipt.instances.find(row => row.instanceId === item.instanceId);
  assert.equal(result.receipt.provenanceOutcome, "verified");
  assert.equal(audited.finding, both[0].finding);
  assert.match(audited.sources[0].depth, /^Read by reviewer .* not by the auditor: Full text$/);
  assert.ok(result.mutations[0].note.includes(`Source gaps closed by reviewer: ${item.instanceId} (2 of 2)`));
  assert.throws(() => plan(draft, review([resolution(item, [{ ...first, reference: "Wrong" }])])), /no matching unresolved/);
  assert.throws(() => plan(draft, review([resolution(item, [first, first])])), /no matching unresolved/);
  assert.match(plan(draft, { ...review(one), findingsSha256: "0".repeat(64) }).waiting[0], /current findings/);
  assert.match(plan(draft, { ...review(one), decision: "CHANGES REQUIRED" }).waiting[0], /CHANGES REQUIRED/);
  first.status = second.status = "verified";
  item.disposition = "verified";
  assert.throws(() => plan(draft, review(one)), /no matching unresolved/);
});

test("reviewer matches duplicate newly added source occurrences one to one", () => {
  const packet = fixture();
  const draft = syntheticFindings(packet);
  const row = packet.instances[0];
  const item = draft.instances[0];
  const source = sourceLists(row, row.sourceReference, [...row.structuredSources, syntheticSource, syntheticSource]);
  item.corrections.source = source;
  item.disposition = "corrected";
  for (const audit of source.audits) audit.status = "unresolved";
  const resolve = sources => plan(draft, syntheticReview(draft, { gapResolutions: [resolution(item, sources)] }));
  assert.equal(resolve(source.audits.slice(0, 1)).receipt.provenanceOutcome, "reviewed_with_gaps");
  assert.equal(resolve(source.audits).receipt.provenanceOutcome, "pass_after_correction");
  assert.throws(() => resolve([...source.audits, source.audits[0]]), /no matching unresolved/);
});

test("a locator-only replacement is visible in the source mutation and closure text", () => {
  const packet = fixture();
  const draft = syntheticFindings(packet);
  const index = packet.instances.findIndex(row => row.structuredSources.some(source => source.locator));
  const row = packet.instances[index];
  const replacement = row.structuredSources.map(source => ({ ...source, locator: "Replacement locator" }));
  draft.instances[index].corrections.source = sourceLists(row, row.sourceReference, replacement);
  draft.instances[index].disposition = "corrected";
  const result = plan(draft);
  const mutation = result.mutations.find(m => m.field === "provenance_correction");
  assert.ok(mutation.from.includes(row.structuredSources.find(source => source.locator).locator));
  assert.ok(mutation.to.includes("Replacement locator"));
  assert.ok(describeClose(result).includes(mutation.from));
  assert.ok(describeClose(result).includes(mutation.to));
});

test("accepted normal review follow-ups update both files and preserve history", async () => {
  await withRepo(async ({ remote, options, pushData }) => {
    const followUps = [{ location: "IN-001", issue: "Check wording at the next normal review." }];
    pushData(false, { followUps });
    const result = await weeklyClose(options);
    const rows = JSON.parse(git(remote, "show", result.head + ":" + FOLLOWUPS_DATA));
    assert.deepEqual(rows, [{
      recordId: original.id, reviewId: result.accepted[0].receipt.reviewId, ...followUps[0], status: "open",
    }]);
    assert.equal(git(remote, "show", result.head + ":" + FOLLOWUPS_DOC).trim(), renderFollowUps(rows).trim());
    assert.throws(() => checkFollowUpList(rows, renderFollowUps([])), /list is stale/);
    assert.throws(() => checkFollowUpHistory(rows, []), /preserved/);
    checkFollowUpHistory(rows, [{ ...rows[0], status: "closed", reason: "Wording checked." }]);
  });
});

// Freeze the actual pilot inputs by full commit ID. CI fetches complete
// history, including the data branches preserved as parents of Close commits.
for (const [day, first, resolved, edited, remaining] of [
  [117, "f686e40ea5e181b5c9d3eca5120d61a8f748665b", "92bc9fdf019ace6057457d48c18e888c33857ec5", ["IN-003"], ["IN-002"]],
  [118, "ea5b3d1727f2860c9591d0a1f8e09050977de8fb", "9aa9ac8acacfd2863b1c89c1d96a6e7295e9a634", ["IN-006", "IN-007"], []],
  [120, "9b91fdc1dcd4b15d81f336203fe450aafc06fb09", "fee639e92c09a82f57500d0f636068c9095de6e8", [], []],
]) {
  test(`D${day} pilot replay binds reviewer fixes to the first complete findings`, async () => {
    const root = new URL("../", import.meta.url);
    const run = (...args) => execFileSync("git", args, { cwd: root, encoding: "utf8" });
    const read = (ref, path) => run("show", `${ref}:${path}`);
    const packet = JSON.parse(read(first, "packet.json"));
    const findingsBytes = read(first, "findings.json");
    const draft = JSON.parse(findingsBytes);
    const later = JSON.parse(read(resolved, "findings.json"));
    const paths = prefix => run("ls-tree", "-r", "--name-only", packet.baseCommit, prefix).trim().split("\n");
    const records = await Promise.all(paths("src/data/records").filter(path => /\/FR-[A-Z]{2}-\d{4}\.js$/.test(path)).map(async path => {
      const module = await import("data:text/javascript;base64," + Buffer.from(read(packet.baseCommit, path)).toString("base64"));
      return module[path.match(/FR-[A-Z]{2}-\d{4}/)[0].replaceAll("-", "_")];
    }));
    const receipts = Object.fromEntries(paths("docs/reviews").filter(path => path.endsWith(".json"))
      .map(path => [path, JSON.parse(read(packet.baseCommit, path))]));
    const allAudits = item => [...item.sources, ...item.corrections.source?.audits ?? []];
    const gapResolutions = draft.instances.flatMap((item, index) => {
      const next = later.instances[index];
      const sources = allAudits(item).filter(source => source.status === "unresolved").flatMap(({ kind, reference }) => {
        const checked = allAudits(next).find(source => source.status === "verified" && source.kind === kind &&
          JSON.stringify(source.reference) === JSON.stringify(reference));
        return checked ? [{ kind, reference, depth: checked.depth, finding: checked.finding }] : [];
      });
      return sources.length ? [{ instanceId: item.instanceId, finding: next.finding, sources }] : [];
    });
    assert.equal(gapResolutions.flatMap(row => row.sources).length, day === 120 ? 6 : 2);
    const review = syntheticReview(draft, { reviewer: "Claude", gapResolutions });
    const input = {
      packet, record: records.find(record => record.id === packet.recordId), records, receipts, findingsBytes, date,
    };
    assert.deepEqual(draft.instances.filter((item, index) =>
      JSON.stringify(item.corrections.description) !== JSON.stringify(later.instances[index].corrections.description) ||
      JSON.stringify(item.corrections.title) !== JSON.stringify(later.instances[index].corrections.title)
    ).map(item => item.instanceId), edited);
    if (edited.length) {
      assert.match(planClose({ ...input, reviewBytes: json({ ...review, decision: "CHANGES REQUIRED" }) }).waiting[0], /CHANGES REQUIRED/);
      assert.match(planClose({ ...input, findingsBytes: json(later), reviewBytes: json(review) }).waiting[0], /current findings/);
    }
    // Exercise gap-only acceptance independently of the earlier wording objections.
    const result = planClose({ ...input, reviewBytes: json(review) });
    assert.deepEqual(result.receipt.instances.filter(item => item.disposition === "unresolved").map(item => item.instanceId), remaining);
    if (day === 117) {
      const mutation = result.mutations.find(row => row.field === "provenance_correction" && row.note.includes("IN-005"));
      assert.match(mutation.to, /^Sources added: \(1\) [^\n]+; \(2\) [^\n]+; \(3\) [^\n]+$/);
      assert.ok(describeClose(result).includes(mutation.to));
    }
    if (day === 118) {
      const notes = result.mutations.filter(row => row.field !== "provenance_review" && row.note.includes("IN-006"));
      assert.ok(notes.length > 0);
      const replacement = gapResolutions.find(row => row.instanceId === "IN-006").finding;
      for (const { note } of notes) {
        assert.ok(note.endsWith(replacement));
        assert.doesNotMatch(note, /source gap/i);
      }
    }
    if (day === 120) {
      assert.equal(result.receipt.provenanceOutcome, "pass_after_correction");
      const wordingRevision = read("0d2474df212cbf461976d96ad1724efb41f572fc", "findings.json");
      assert.match(planClose({ ...input, findingsBytes: wordingRevision, reviewBytes: json(review) }).waiting[0], /current findings/);
    }
  });
}

function publishAudit(root, prepared, mode = "accept") {
  const work = join(root, "..", prepared.packet.auditId);
  git(root, "clone", "--branch", prepared.branch, git(root, "remote", "get-url", "origin"), work);
  author(work);
  const draft = syntheticFindings(prepared.packet);
  const review = syntheticReview(draft, mode === "reject" ? { decision: "CHANGES REQUIRED" } :
    mode === "same" ? { reviewer: draft.auditor } : {});
  if (mode === "incomplete") draft.instances[0].finding = "";
  if (mode === "stale") draft.instances[0].finding += " Changed after acceptance.";
  if (mode === "invalid") writeFileSync(join(work, "extra.txt"), "Unexpected branch change.");
  writeFileSync(join(work, "findings.json"), json(draft));
  if (mode !== "incomplete") writeFileSync(join(work, "review.json"), json(review));
  git(work, "add", ".");
  git(work, "commit", "-m", "Synthetic weekly audit");
  git(work, "push");
  return work;
}

async function mergeWeek(root, result, squash) {
  git(root, "fetch", "origin", result.branch);
  git(root, "merge", squash ? "--squash" : "--no-ff", "--no-commit", "FETCH_HEAD");
  git(root, "commit", "-m", "Synthetic weekly merge");
  git(root, "push", "origin", "main");
  const next = [];
  for (const { receipt } of result.accepted) {
    const path = join(root, "src/data/records", receipt.recordId + ".js");
    const loaded = await import("data:text/javascript;base64," + readFileSync(path).toString("base64"));
    next.push(loaded[receipt.recordId.replaceAll("-", "_")]);
  }
  return next;
}

const batchRecords = [original, ...frozen.filter(row => row.id !== original.id).slice(0, 10)];
for (const squash of [false, true]) {
  test(`weekly batch orders five audits, rebuilds on fresh main, and recognises ${squash ? "squash" : "merge"}`, async () => {
    await withRepo(async ({ root, remote, options, prepared }) => {
      const audits = [prepared, ...batchRecords.slice(1, 5).map((record, index) =>
        prepare({ ...options, recordId: record.id, date: `2026-12-${29 - index}` }))];
      for (const audit of audits) {
        assert.equal(audit.packet.schemaVersion, "LPR-PACKET-2");
        assert.ok(!Object.hasOwn(audit.packet, "reviewId"));
        publishAudit(root, audit);
      }
      assert.deepEqual(auditStatus(options).map(row => row.status), Array(5).fill("accepted"));
      const closeOptions = { ...options, date: "2027-01-01" };
      const first = await weeklyClose(closeOptions);
      assert.equal(first.branch, "lpr/week-2026-W53");
      assert.deepEqual(first.accepted.map(row => row.audit.branch), audits.map(audit => audit.branch).sort());
      assert.deepEqual(first.accepted.map(row => row.receipt.reviewId), Array.from({ length: 5 }, (_, index) => `LPR-001-D${116 + index}`));
      assert.equal(git(remote, "show", "-s", "--format=%P", first.head).split(" ").length, 6);
      writeFileSync(join(root, "unrelated.md"), "New main work.");
      git(root, "add", "."); git(root, "commit", "-m", "Advance main"); git(root, "push");
      const main = git(root, "rev-parse", "HEAD");
      const rebuilt = await weeklyClose(closeOptions);
      assert.equal(rebuilt.branch, first.branch);
      assert.notEqual(rebuilt.head, first.head);
      assert.equal(git(remote, "rev-parse", rebuilt.head + "^1"), main);
      assert.equal(git(remote, "show", rebuilt.head + ":unrelated.md"), "New main work.");
      const records = await mergeWeek(root, rebuilt, squash);
      const afterMerge = await weeklyClose({ ...closeOptions, records });
      assert.deepEqual(afterMerge.waiting, ["No open audits"]);
      assert.deepEqual(afterMerge.warnings, []);
      assert.equal(git(remote, "rev-parse", rebuilt.branch), rebuilt.head);
    }, batchRecords.slice(0, 5));
  });
}

test("weekly rejection skips the middle audit and it receives the next number the following week", async () => {
  await withRepo(async ({ root, options, prepared }) => {
    const audits = [prepared, ...batchRecords.slice(1, 5).map(record => prepare({ ...options, recordId: record.id }))];
    audits.sort((a, b) => a.branch.localeCompare(b.branch));
    const work = audits.map((audit, index) => publishAudit(root, audit, index === 2 ? "reject" : "accept"));
    const result = await weeklyClose(options);
    assert.equal(result.accepted.length, 4);
    assert.match(result.waiting[0], /CHANGES REQUIRED/);
    const updated = await mergeWeek(root, result, true);
    const waiting = work[2];
    const draft = JSON.parse(readFileSync(join(waiting, "findings.json"), "utf8"));
    writeFileSync(join(waiting, "review.json"), json(syntheticReview(draft)));
    git(waiting, "add", "."); git(waiting, "commit", "-m", "Accept current audit"); git(waiting, "push");
    const records = options.records.map(row => updated.find(record => record.id === row.id) ?? row);
    const next = await weeklyClose({ ...options, records, date: "2027-01-04" });
    assert.equal(next.branch, "lpr/week-2027-W01");
    assert.deepEqual(next.accepted.map(row => [row.audit.branch, row.receipt.reviewId]), [[audits[2].branch, "LPR-001-D120"]]);
  }, batchRecords.slice(0, 5));
});

test("invalid, incomplete, stale, record drift and same-author audits leave the valid audit unaffected", async () => {
  await withRepo(async ({ root, options, prepared }) => {
    publishAudit(root, prepared);
    const modes = ["invalid", "incomplete", "stale", "accept", "same"];
    const audits = modes.map((mode, index) => {
      const audit = prepare({ ...options, recordId: batchRecords[index + 1].id });
      publishAudit(root, audit, mode);
      return audit;
    });
    const changed = join(root, "src/data/records", audits[3].packet.recordId + ".js");
    writeFileSync(changed, readFileSync(changed, "utf8") + "\n// Changed on main\n");
    git(root, "add", "."); git(root, "commit", "-m", "Change one record"); git(root, "push");
    const result = await weeklyClose(options);
    assert.deepEqual(result.accepted.map(row => row.audit.branch), [prepared.branch]);
    assert.equal(result.waiting.length, 5);
    for (const [index, reason] of [/Unexpected audit change/, /finding/, /SHA-256/, /Record changed on main/, /must be distinct/].entries()) {
      assert.match(result.waiting.find(row => row.startsWith(audits[index].branch + ":")), reason);
    }
  }, batchRecords.slice(0, 6));
});

test("scheduled Prepare is disabled without exact opt-in and the queue stops at ten open audits", async () => {
  assert.match(prepare({ root: "/unavailable", records: [], event: "schedule", schedule: "" }).waiting[0], /not on/);
  await withRepo(({ root, options, prepared }) => {
    const deferred = batchRecords.find(record => record.id !== prepared.packet.recordId);
    const deferrals = { [deferred.id]: { deferredUntil: "2027-01-01" } };
    const next = prepare({ ...options, deferrals });
    assert.notEqual(next.packet.recordId, prepared.packet.recordId);
    assert.notEqual(next.packet.recordId, deferred.id);
    assert.match(prepare({ ...options, deferrals, recordId: deferred.id }).waiting[0], /deferred/);
    for (let count = 2; count < 10; count++) assert.ok(prepare({ ...options, deferrals }).head);
    assert.match(prepare(options).waiting[0], /10 audit branches/);
    assert.equal(auditStatus({ ...options, root }).length, 10);
  }, batchRecords);
});

test("weekly Close requires exact names and leaves invalid audits waiting", async () => {
  await withRepo(async ({ root, options, prepared }) => {
    publishAudit(root, prepared);
    for (const [index, name] of ["Claude Opus", "ChatGPT 5"].entries()) {
      const audit = prepare({ ...options, recordId: batchRecords[index + 1].id });
      const work = publishAudit(root, audit);
      const draft = JSON.parse(readFileSync(join(work, "findings.json"), "utf8"));
      draft.auditor = name;
      writeFileSync(join(work, "findings.json"), json(draft));
      writeFileSync(join(work, "review.json"), json(syntheticReview(draft, { reviewer: "Claude" })));
      git(work, "add", "."); git(work, "commit", "-m", "Test invalid auditor identity"); git(work, "push");
    }
    const result = await weeklyClose(options);
    assert.deepEqual(result.accepted.map(row => row.audit.branch), [prepared.branch]);
    assert.equal(result.waiting.length, 2);
    for (const reason of result.waiting) assert.match(reason, /must each sign exactly ChatGPT or Claude/);
  }, batchRecords.slice(0, 3));
});

test("superseded Sunday branch and withdrawn acceptance warn without moving the old refs", async () => {
  await withRepo(async ({ root, remote, options, prepared }) => {
    const work = publishAudit(root, prepared);
    const sunday = await weeklyClose({ ...options, date: "2027-01-03" });
    const mondayOptions = { ...options, date: "2027-01-04" };
    const monday = await weeklyClose(mondayOptions);
    const warning = branch => branch + " is out of date; do not merge its PR";
    assert.deepEqual(monday.warnings, [warning(sunday.branch)]);
    assert.ok(monday.description.includes(warning(sunday.branch)));
    const draft = JSON.parse(readFileSync(join(work, "findings.json"), "utf8"));
    writeFileSync(join(work, "review.json"), json(syntheticReview(draft, { decision: "CHANGES REQUIRED" })));
    git(work, "add", "."); git(work, "commit", "-m", "Withdraw acceptance"); git(work, "push");
    const stopped = await weeklyClose(mondayOptions);
    assert.equal(stopped.head, undefined);
    assert.deepEqual(stopped.warnings, [warning(sunday.branch), warning(monday.branch)].sort());
    for (const result of [sunday, monday]) assert.equal(git(remote, "rev-parse", result.branch), result.head);
  });
});

test("an audit ID in an unrelated mutation note does not close the audit", async () => {
  await withRepo(({ options, prepared }) => {
    const record = structuredClone(original);
    record.mutationLog[0].field = "provenance_correction";
    record.mutationLog[0].note = prepared.packet.auditId;
    assert.equal(auditStatus({ ...options, records: [record] })[0].status, "new");
  });
});
