import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, readdirSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, relative } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { isDeepStrictEqual as equal } from "node:util";
import { claimFingerprint } from "./lpr-claim-fingerprint.js";

const ROOT = fileURLToPath(new URL("../", import.meta.url));
const REVIEW = /^LPR-001-D(\d+)$/;
const RECORD = /^FR-[A-Z]{2}-\d{4}$/;
const DAY = /^\d{4}-\d{2}-\d{2}$/;
const isText = value => typeof value === "string" && value.trim().length > 0;
const day = id => typeof id === "string" ? Number(REVIEW.exec(id)?.[1] ?? 0) : 0;
const governed = id => day(id) >= 116;
const obj = value => value !== null && typeof value === "object" && !Array.isArray(value);
const keys = (value, names) => obj(value) && equal(Object.keys(value).sort(), names.split(" ").sort());
const date = v => typeof v === "string" && DAY.test(v) && !Number.isNaN(Date.parse(v)) && new Date(v).toISOString().slice(0, 10) === v;
const outcomeStatus = { verified: "not_required", pass_after_correction: "completed", discrepancies_corrected: "completed", discrepancies_found: "pending" };
const receiptName = r => `docs/reviews/${r.reviewId}-${r.recordId}-${r.reviewDate}-FINAL.json`;
const receiptCandidate = (path, value) => governed(/LPR-001-D\d+/.exec(path)?.[0]) || governed(value?.reviewId) || value?.schemaVersion === "LPR-FINAL-1";

// Include the legacy reference as well as each structured source, in stored order.
// The legacy reference can cite additional material absent from sources[].
export function citedSources(instance) {
  return [
    ...(isText(instance.sourceReference) && !/^(?:none|n\/a|not available|no source(?: cited)?|unknown|[-–—])\.?$/i.test(instance.sourceReference.trim()) ? [{ kind: "sourceReference", reference: instance.sourceReference }] : []),
    ...(instance.sources ?? []).map(reference => ({ kind: "structured", reference })),
  ];
}

function sourceShape(s) {
  return keys(s, "kind reference status depth finding") &&
    ((s.kind === "sourceReference" && isText(s.reference)) ||
     (s.kind === "structured" && obj(s.reference) && isText(s.reference.citation))) &&
    ["verified", "unresolved"].includes(s.status) && isText(s.depth) && isText(s.finding);
}

function receiptErrors(path, r, record) {
  const errors = [];
  const fail = msg => errors.push(`${path}: ${msg}`);
  if (!keys(r, "schemaVersion reviewId recordId reviewDate provenanceOutcome provenanceRepairStatus auditor reviewer instances")) {
    fail("invalid final receipt schema"); return errors;
  }
  if (r.schemaVersion !== "LPR-FINAL-1" || !governed(r.reviewId) || !RECORD.test(r.recordId) ||
      !date(r.reviewDate) || !Object.hasOwn(outcomeStatus, r.provenanceOutcome) ||
      outcomeStatus[r.provenanceOutcome] !== r.provenanceRepairStatus || path !== receiptName(r)) {
    fail("invalid receipt identity, date, outcome, repair status or canonical filename");
  }
  if (!isText(r.auditor) || !isText(r.reviewer) ||
      r.auditor.trim().toLowerCase() === r.reviewer.trim().toLowerCase()) fail("auditor and reviewer must be named and distinct");
  if (record && (r.recordId !== record.id || r.reviewId !== record.provenanceReviewId ||
      r.reviewDate !== record.lastProvenanceReview || r.provenanceOutcome !== record.provenanceOutcome ||
      r.provenanceRepairStatus !== record.provenanceRepairStatus)) fail("record and final receipt markers differ");
  if (!Array.isArray(r.instances)) { fail("instances must be an array"); return errors; }
  const ids = new Set();
  for (const i of r.instances) {
    if (!keys(i, "instanceId description claimFingerprint disposition sources") ||
        !/^IN-\d{3}$/.test(i.instanceId) || !isText(i.description) ||
        !["verified", "corrected", "unresolved"].includes(i.disposition) || !Array.isArray(i.sources)) {
      fail("invalid evidence audit entry"); continue;
    }
    if (ids.has(i.instanceId)) fail(`duplicate instance ${i.instanceId}`);
    ids.add(i.instanceId);
    if (i.claimFingerprint !== claimFingerprint(i.description)) fail(`${i.instanceId}: incorrect claim fingerprint`);
    if (i.sources.some(s => !sourceShape(s))) fail(`${i.instanceId}: invalid source audit entry`);
    const unresolved = i.sources.length === 0 || i.sources.some(s => s?.status !== "verified");
    if (unresolved && i.disposition !== "unresolved") fail(`${i.instanceId}: unresolved or source-less evidence must be marked unresolved`);
    if (["verified", "pass_after_correction"].includes(r.provenanceOutcome) && (unresolved || i.disposition === "unresolved")) {
      fail(`${i.instanceId}: PASS cannot contain unresolved or source-less evidence`);
    }
    if (record) {
      const actual = record.instances.find(item => item.id === i.instanceId);
      if (!actual) fail(`${i.instanceId}: not in canonical record`);
      else {
        if (i.description !== actual.description || i.claimFingerprint !== claimFingerprint(actual.description)) fail(`${i.instanceId}: claim fingerprint/description does not match canonical evidence`);
        if (!equal(i.sources.map(s => ({ kind: s?.kind, reference: s?.reference })), citedSources(actual))) fail(`${i.instanceId}: source coverage does not match canonical evidence`);
      }
    }
  }
  if (record && !equal([...ids].sort(), record.instances.map(i => i.id).sort())) fail("receipt must cover every canonical instance exactly once");
  return errors;
}

export function validateFinalReceipts(records, receipts, baseRecords, baseReceipts) {
  const errors = [];
  const active = new Map();
  for (const record of records) {
    if (!governed(record.provenanceReviewId)) continue;
    if (active.has(record.provenanceReviewId)) errors.push(`Duplicate active review ID ${record.provenanceReviewId}`);
    active.set(record.provenanceReviewId, record);
  }
  const candidates = Object.entries(receipts).filter(([path, value]) => receiptCandidate(path, value));
  const previous = Object.entries(baseReceipts).filter(([path, value]) => receiptCandidate(path, value));
  const counts = new Map();
  for (const [path, r] of candidates) {
    const id = r?.reviewId;
    counts.set(id, (counts.get(id) ?? 0) + 1);
    const record = active.get(id);
    errors.push(...receiptErrors(path, r, record));
    if (!record) {
      // A superseded receipt is immutable. It must have already existed at the
      // comparison commit; when newly superseded, recheck its coverage there.
      if (!Object.hasOwn(baseReceipts, path) || !equal(baseReceipts[path], r)) {
        errors.push(`${path}: orphan or modified superseded receipt`);
      } else {
        const old = baseRecords.find(b => b.provenanceReviewId === id);
        if (old) errors.push(...receiptErrors(path, r, old));
      }
    }
  }
  for (const [id, record] of active) {
    if (counts.get(id) !== 1) errors.push(`${record.id}: expected exactly one final receipt for ${id}`);
  }
  for (const [id, count] of counts) if (count !== 1) errors.push(`Duplicate final receipts for ${id}`);
  for (const [path, r] of previous) {
    if (!Object.hasOwn(receipts, path)) errors.push(`${path}: governed final receipt removed`);
    else if (!equal(receipts[path], r)) errors.push(`${path}: governed final receipt edited; issue a new review instead`);
  }
  return errors;
}

const namesInstance = (mutation, id) => {
  const pattern = new RegExp(`(?<![A-Za-z0-9-])${id}(?![A-Za-z0-9-])`);
  return [mutation.field, mutation.from, mutation.to, mutation.note].some(value =>
    value !== undefined && pattern.test(typeof value === "string" ? value : JSON.stringify(value)));
};

export function validateRecordChanges(records, baseRecords) {
  const errors = [];
  const current = new Map(records.map(r => [r.id, r]));
  for (const old of baseRecords) if (!current.has(old.id)) errors.push(`${old.id}: existing record removed`);
  for (const record of records) {
    const old = baseRecords.find(r => r.id === record.id);
    const fail = msg => errors.push(`${record.id}: ${msg}`);
    const oldLog = old?.mutationLog ?? [];
    const log = record.mutationLog ?? [];
    const added = log.slice(0, Math.max(0, log.length - oldLog.length));
    if (log.length < oldLog.length || !equal(log.slice(added.length), oldLog)) fail("existing mutation edited, removed or reordered; prepend new mutations");
    if (new Set(log.map(m => m.id)).size !== log.length) fail("duplicate mutation ID");
    const oldAssessments = old?.assessments ?? [];
    const assessments = record.assessments ?? [];
    if (!equal(assessments.slice(0, oldAssessments.length), oldAssessments)) fail("existing assessment edited, removed or reordered; append new assessments");
    if (new Set(assessments.map(a => a.id)).size !== assessments.length) fail("duplicate assessment ID");
    if (old && governed(old.provenanceReviewId) && day(record.provenanceReviewId) < day(old.provenanceReviewId)) fail("governed review marker cannot regress");
    const oldItems = new Map((old?.instances ?? []).map(i => [i.id, i]));
    const items = new Map((record.instances ?? []).map(i => [i.id, i]));
    if (items.size !== (record.instances ?? []).length) fail("duplicate evidence ID");
    for (const id of new Set([...oldItems.keys(), ...items.keys()])) {
      if (!equal(oldItems.get(id), items.get(id)) && !added.some(m => namesInstance(m, id))) fail(`${id}: evidence changed without a new mutation naming its ID`);
    }
    const withoutHistory = r => Object.fromEntries(Object.entries(r ?? {}).filter(([k]) => k !== "mutationLog" && k !== "instances"));
    if ((!equal(withoutHistory(old), withoutHistory(record)) ||
         !equal([...oldItems.keys()], [...items.keys()])) && added.length === 0) fail("record field changed without a new mutation");
  }
  return errors;
}

function readReceipts(root) {
  const result = {};
  const walk = dir => {
    for (const entry of readdirSync(dir, { withFileTypes: true })) {
      const location = join(dir, entry.name);
      if (entry.isDirectory()) walk(location);
      else if (entry.isFile() && entry.name.endsWith(".json")) {
        const path = relative(root, location);
        result[path] = JSON.parse(readFileSync(location, "utf8"));
      }
    }
  };
  walk(join(root, "docs/reviews"));
  return result;
}

export async function validateAgainstBase(root, base) {
  if (!/^[0-9a-f]{40}$/.test(base ?? "") || /^0+$/.test(base)) throw new Error("Missing or invalid exact comparison commit");
  execFileSync("git", ["cat-file", "-e", `${base}^{commit}`], { cwd: root });
  const dir = mkdtempSync(join(tmpdir(), "faultline-r1-"));
  try {
    const snapshot = execFileSync("git", ["archive", base, "package.json", "src/data", "docs/reviews"], { cwd: root, maxBuffer: 128 * 1024 * 1024 });
    execFileSync("tar", ["-xf", "-", "-C", dir], { input: snapshot });
    const load = async folder => (await import(pathToFileURL(join(folder, "src/data/corpus.js")).href)).ALL_RECORDS;
    const records = await load(root);
    const old = await load(dir);
    return [...validateRecordChanges(records, old), ...validateFinalReceipts(records, readReceipts(root), old, readReceipts(dir))];
  } finally { rmSync(dir, { recursive: true, force: true }); }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  try {
    const errors = await validateAgainstBase(ROOT, process.env.R1_COMPARISON_SHA);
    if (errors.length) throw new Error(errors.join("\n"));
    console.log("R1 receipt and record-history integrity validation passed.");
  } catch (error) {
    console.error("R1 integrity validation failed:", error.message);
    process.exitCode = 1;
  }
}
