import test from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdtempSync, mkdirSync, writeFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { FR_AM_0007 } from "./fixtures/r1-fr-am-0007-d84.js";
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
      disposition: corrected && index === 0 ? "corrected" : "verified", finding: "Inspected fixture.",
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
  assert.match(errors(f).join(" "), /completed\/not_required repair status cannot contain unresolved/);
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
  assert.match(errors(f).join(" "), /completed\/not_required repair status cannot contain unresolved or source-less/);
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

test("changed review date or invalid, old, noncanonical review IDs cannot evade the gate", () => {
  for (const id of ["LPR-001-D84", "LPR-001-D100", "LPR-001-D0116", "LPR-002-D001"]) {
    const f = closure();
    f.record.provenanceReviewId = id;
    f.record.mutationLog[0].to = id;
    assert.match(errors(f, {}).join(" "), /changed review marker requires a new canonical/, id);
  }
  const f = closure();
  assert.match(validateFinalReceipts([f.record], { [path]: f.receipt }, [f.base, { id: "FR-BT-9999", provenanceReviewId: "LPR-001-D117" }], {}).join(" "), /greater than base corpus maximum D117/);
});

function laterChange(kind) {
  const f = closure();
  const base = structuredClone(f.record);
  const record = structuredClone(base);
  if (kind === "addition") {
    record.instances.push({ ...structuredClone(record.instances[0]), id: "IN-005", description: "New bounded evidence." });
  } else record.instances[0].description += " Later bounded wording fix.";
  record.mutationLog.unshift({
    id: "M-012", date: "2026-12-30", field: "reference_corrected", from: "prior", to: "new",
    note: kind === "addition" ? "IN-005: new evidence admitted." : "IN-001: wording fix.",
  });
  const receipts = { [path]: f.receipt };
  return { base, record, receipts };
}
function transitionErrors(record, base, receipts, baseReceipts) {
  return [...validateRecordChanges([record], [base]), ...validateFinalReceipts([record], receipts, [base], baseReceipts)];
}
test("logged evidence addition after D116 closure passes without rewriting its receipt", () => {
  const f = laterChange("addition");
  assert.deepEqual(transitionErrors(f.record, f.base, f.receipts, f.receipts), []);
});
test("logged wording fix after D116 closure passes without rewriting its receipt", () => {
  const f = laterChange("wording");
  assert.deepEqual(transitionErrors(f.record, f.base, f.receipts, f.receipts), []);
});
test("second review supersedes D116 after logged evidence addition and wording fix", () => {
  const f = laterChange("addition");
  f.record.instances[0].description += " Later bounded wording fix.";
  f.record.mutationLog[0].note += " IN-001: wording fix.";
  const base = structuredClone(f.record);
  const record = structuredClone(base);
  record.lastProvenanceReview = "2026-12-31";
  record.provenanceReviewId = "LPR-001-D117";
  record.mutationLog.unshift({ id: "M-013", date: "2026-12-31", field: "provenance_review", from: "LPR-001-D116", to: "LPR-001-D117", note: "New review of all current evidence." });
  const receipt = structuredClone(f.receipts[path]);
  receipt.reviewId = record.provenanceReviewId;
  receipt.reviewDate = record.lastProvenanceReview;
  receipt.instances = record.instances.map(i => ({
    instanceId: i.id, description: i.description, claimFingerprint: claimFingerprint(i.description),
    disposition: "verified", finding: "Inspected fixture.", sources: citedSources(i).map(s => ({ ...s, status: "verified", depth: "primary source", finding: "Inspected fixture." })),
  }));
  const newPath = "docs/reviews/LPR-001-D117-FR-AM-0007-2026-12-31-FINAL.json";
  assert.deepEqual(transitionErrors(record, base, { ...f.receipts, [newPath]: receipt }, f.receipts), []);
  assert.match(transitionErrors(record, base, f.receipts, f.receipts).join(" "), /exactly one final receipt/);
});
test("unchanged marker requires its unchanged receipt and cannot receive a replacement", () => {
  const f = laterChange("wording");
  const changedReceipt = structuredClone(f.receipts);
  changedReceipt[path].reviewer = "Reviewer C";
  assert.match(transitionErrors(f.record, f.base, changedReceipt, f.receipts).join(" "), /receipt must be unchanged/);
  assert.match(transitionErrors(f.record, f.base, f.receipts, {}).join(" "), /receipt must be unchanged/);
});
function setOutcome(f, outcome, status) {
  f.record.provenanceOutcome = f.receipt.provenanceOutcome = outcome;
  f.record.provenanceRepairStatus = f.receipt.provenanceRepairStatus = status;
}
function sourceGap(f) {
  const i = f.receipt.instances[0];
  i.sources[0].status = "unresolved";
  i.sources[0].finding = "Source could not be retrieved.";
  i.disposition = "unresolved";
  i.finding = "Source access gap; no identified material discrepancy or unsupported claim.";
}
test("discrepancies_corrected with unresolved source is rejected", () => {
  const f = closure(true);
  setOutcome(f, "discrepancies_corrected", "completed");
  sourceGap(f);
  assert.match(errors(f).join(" "), /completed\/not_required repair status cannot contain unresolved/);
});
test("reviewed_with_gaps with a listed unresolved source passes", () => {
  const f = closure();
  setOutcome(f, "reviewed_with_gaps", "gaps_open");
  sourceGap(f);
  assert.deepEqual(errors(f), []);
});
test("reviewed_with_gaps with listed unsourced evidence passes", () => {
  const f = closure();
  setOutcome(f, "reviewed_with_gaps", "gaps_open");
  delete f.record.instances[0].sourceReference;
  delete f.record.instances[0].sources;
  f.record.mutationLog[0].note = "IN-001: record source removal.";
  f.receipt.instances[0].sources = [];
  f.receipt.instances[0].disposition = "unresolved";
  f.receipt.instances[0].finding = "No citation available; no identified material discrepancy or unsupported claim.";
  assert.deepEqual(errors(f), []);
});
test("reviewed_with_gaps without a listed gap is rejected", () => {
  const f = closure();
  setOutcome(f, "reviewed_with_gaps", "gaps_open");
  assert.match(errors(f).join(" "), /requires at least one listed unresolved source or source-less evidence item/);
});
test("reviewed_with_gaps cannot conceal a declared material discrepancy or unsupported claim", () => {
  const f = closure();
  setOutcome(f, "reviewed_with_gaps", "gaps_open");
  sourceGap(f);
  for (const disposition of ["material_discrepancy", "unsupported_claim"]) {
    f.receipt.instances[1].disposition = disposition;
    assert.match(errors(f).join(" "), /cannot contain a material discrepancy or unsupported claim/);
  }
});
