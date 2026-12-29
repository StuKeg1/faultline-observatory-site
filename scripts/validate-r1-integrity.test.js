import test from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdtempSync, mkdirSync, writeFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { FR_AM_0007 } from "../src/data/records/FR-AM-0007.js";
import { claimFingerprint } from "./lpr-claim-fingerprint.js";
import { citedSources, validateFinalReceipts, validateRecordChanges, validateAgainstBase } from "./validate-r1-integrity.js";

const original = () => structuredClone(FR_AM_0007);
const path = "docs/reviews/LPR-001-D116-FR-AM-0007-2026-12-29-FINAL.json";
function closure(corrected = false) {
  const base = original();
  const record = original();
  Object.assign(record, {
    provenanceReviewId: "LPR-001-D116",
    lastProvenanceReview: "2026-12-29",
    provenanceOutcome: corrected ? "pass_after_correction" : "verified",
    provenanceRepairStatus: corrected ? "completed" : "not_required",
  });
  if (corrected) record.instances[0].description += " Bounded source correction.";
  record.mutationLog.unshift({
    id: "M-011", date: "2026-12-29", field: "provenance_review",
    from: base.provenanceReviewId, to: record.provenanceReviewId,
    note: corrected ? "IN-001: bounded source correction." : "All evidence reviewed.",
  });
  const receipt = {
    schemaVersion: "LPR-FINAL-1", reviewId: record.provenanceReviewId,
    recordId: record.id, reviewDate: record.lastProvenanceReview,
    provenanceOutcome: record.provenanceOutcome, provenanceRepairStatus: record.provenanceRepairStatus,
    auditor: "Auditor A", reviewer: "Reviewer B",
    instances: record.instances.map((i, index) => ({
      instanceId: i.id, description: i.description, claimFingerprint: claimFingerprint(i.description),
      disposition: corrected && index === 0 ? "corrected" : "verified",
      sources: citedSources(i).map(s => ({ ...s, status: "verified", depth: "primary source", finding: "Inspected fixture." })),
    })),
  };
  return { base, record, receipt };
}
function errors(f, receipts = { [path]: f.receipt }) {
  return [
    ...validateRecordChanges([f.record], [f.base]),
    ...validateFinalReceipts([f.record], receipts, [f.base], {}),
  ];
}

test("missing D116 final receipt rejected", () => {
  assert.match(errors(closure(), {}).join(" "), /exactly one final receipt/);
});
test("junk D116 receipt rejected", () => {
  assert.match(errors(closure(), { [path]: { reviewId: "LPR-001-D116", junk: true } }).join(" "), /invalid final receipt schema/);
});
test("FR-AM-0007 unlogged claim assertion rejected", () => {
  const base = original();
  const record = original();
  record.instances[0].description += " This claim has been fully proven.";
  assert.match(validateRecordChanges([record], [base]).join(" "), /IN-001: evidence changed without a new mutation/);
  record.instances[0].description = base.instances[0].description;
  record.claim.statement += " This claim has been fully proven.";
  assert.match(validateRecordChanges([record], [base]).join(" "), /record field changed without a new mutation/);
});
test("PASS with an unresolved source rejected", () => {
  const f = closure();
  f.receipt.instances[0].sources[0].status = "unresolved";
  f.receipt.instances[0].disposition = "unresolved";
  assert.match(errors(f).join(" "), /PASS cannot contain unresolved/);
});
test("edited old mutation rejected even with a new mutation", () => {
  const f = closure();
  f.record.mutationLog[1].note += " rewritten";
  assert.match(errors(f).join(" "), /existing mutation edited/);
});
test("edited old assessment rejected even with a new mutation", () => {
  const f = closure();
  f.record.assessments[0].pressureState = "collapsed";
  assert.match(errors(f).join(" "), /existing assessment edited/);
});
test("valid closure passes both R1 gates", () => assert.deepEqual(errors(closure()), []));
test("valid correction passes both R1 gates", () => assert.deepEqual(errors(closure(true)), []));
test("missing source, duplicate receipt, incorrect fingerprint, mismatched marker and same reviewer rejected", () => {
  const f = closure();
  f.receipt.instances[0].sources.pop();
  f.receipt.instances[0].claimFingerprint = "0".repeat(64);
  f.receipt.reviewDate = "2026-12-28";
  f.receipt.reviewer = " auditor a ";
  const result = errors(f, { [path]: f.receipt, "docs/reviews/duplicate.json": f.receipt }).join(" ");
  for (const reason of [/source coverage/, /incorrect claim fingerprint/, /markers differ/, /distinct/, /Duplicate final receipts/]) assert.match(result, reason);
});
test("source-less evidence rejects PASS even when its empty audit is accurate", () => {
  const f = closure();
  delete f.record.instances[0].sources;
  delete f.record.instances[0].sourceReference;
  f.record.mutationLog[0].note = "IN-001: source removed.";
  f.receipt.instances[0].sources = [];
  f.receipt.instances[0].disposition = "unresolved";
  assert.match(errors(f).join(" "), /PASS cannot contain unresolved or source-less/);
});
test("old mutation and assessment removal or reordering rejected", () => {
  const base = original();
  const record = original();
  record.mutationLog.reverse();
  record.assessments.pop();
  const result = validateRecordChanges([record], [base]).join(" ");
  assert.match(result, /existing mutation edited, removed or reordered/);
  assert.match(result, /existing assessment edited, removed or reordered/);
});
test("D115 and earlier receipt schema exemption remains", () => {
  const base = original();
  assert.deepEqual(validateFinalReceipts([base], { "docs/reviews/LPR-001-D115-old.json": { reviewId: "LPR-001-D115", junk: true } }, [base], {}), []);
});
test("missing or unavailable comparison commit is fatal", async () => {
  await assert.rejects(validateAgainstBase(process.cwd(), ""), /Missing or invalid exact comparison commit/);
  await assert.rejects(validateAgainstBase(process.cwd(), "f".repeat(40)));
});

test("CI comparison loads the exact Git base and rejects an unlogged working-tree record change", async () => {
  const root = mkdtempSync(join(tmpdir(), "r1-git-test-"));
  const git = (...args) => execFileSync("git", args, { cwd: root, encoding: "utf8" }).trim();
  try {
    mkdirSync(join(root, "docs/reviews"), { recursive: true });
    mkdirSync(join(root, "src/data"), { recursive: true });
    writeFileSync(join(root, "package.json"), '{"type":"module"}');
    writeFileSync(join(root, "docs/reviews/legacy.json"), "{}");
    const file = join(root, "src/data/corpus.js");
    const record = original();
    const write = r => writeFileSync(file, "export const ALL_RECORDS = " + JSON.stringify([r]));
    write(record);
    git("init", "-q");
    git("add", ".");
    git("-c", "user.name=R1 Fixture", "-c", "user.email=fixture@example.invalid", "commit", "-qm", "base");
    const base = git("rev-parse", "HEAD");
    record.instances[0].description += " This claim has been fully proven.";
    write(record);
    assert.match((await validateAgainstBase(root, base)).join(" "), /IN-001: evidence changed without a new mutation/);
  } finally { rmSync(root, { recursive: true, force: true }); }
});
