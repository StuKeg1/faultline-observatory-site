import { createHash } from "node:crypto";
import { isDeepStrictEqual as equal } from "node:util";
import { claimFingerprint } from "./lpr-claim-fingerprint.js";
import { citedSources, validateFinalReceipts, validateRecordChanges } from "./validate-r1-integrity.js";
import { validateRecordProvenance, validateSourceObject } from "./validate-provenance.js";

export const json = value => JSON.stringify(value, null, 2) + "\n";
export const sha256 = value => createHash("sha256").update(value).digest("hex");
export const reviewNumber = id => Number(/^LPR-\d{3}-D(\d+)$/.exec(id ?? "")?.[1] ?? 0);
export const finalPath = r => `docs/reviews/${r.reviewId}-${r.recordId}-${r.reviewDate}-FINAL.json`;
const text = v => typeof v === "string" && v.trim().length > 0;
const blank = v => v === null || v === undefined || v === "";
const require = (condition, message) => { if (!condition) throw new Error(message); };
const keys = (value, names) => value && typeof value === "object" && !Array.isArray(value) &&
  equal(Object.keys(value).sort(), names.split(" ").sort());
const sourceIdentity = ({ kind, reference }) => ({ kind, reference });
export const RESTART = "Operator must delete this lpr/ branch and run Prepare again from current main.";
export const emptyCorrections = () => ({ description: null, title: null, source: null });
const hasCorrections = item => Object.values(item.corrections).some(c => c !== null);
const auditFields = ["status", "depth", "finding"];


export function latestReceipts(receipts) {
  const latest = new Map();
  for (const receipt of Object.values(receipts)) {
    if (receipt?.schemaVersion !== "LPR-FINAL-1") continue;
    if (!latest.has(receipt.recordId) || reviewNumber(receipt.reviewId) > reviewNumber(latest.get(receipt.recordId).reviewId)) latest.set(receipt.recordId, receipt);
  }
  return latest;
}

export function nextReviewNumber(records, receipts, branchNumbers = []) {
  return Math.max(115, ...records.map(r => reviewNumber(r.provenanceReviewId)),
    ...Object.values(receipts).map(r => reviewNumber(r?.reviewId)), ...branchNumbers) + 1;
}

export function makePacket(record, reviewId, baseCommit, receipts) {
  const previous = latestReceipts(receipts).get(record.id);
  return {
    schemaVersion: "LPR-PACKET-1", recordId: record.id, reviewId, baseCommit,
    instances: record.instances.map(instance => {
      const fingerprint = claimFingerprint(instance.description);
      const old = previous?.instances.find(i => i.instanceId === instance.id && i.claimFingerprint === fingerprint && i.description === instance.description);
      const sources = citedSources(instance);
      // A repeated source is retained only against the same occurrence.
      const used = new Set();
      const retainedSources = sources.map(source => {
        const index = old?.sources.findIndex((s, i) => !used.has(i) && equal(sourceIdentity(s), source)) ?? -1;
        if (index < 0) return { ...source, retained: null };
        used.add(index);
        const { status, depth, finding } = old.sources[index];
        return { ...source, retained: { reviewId: previous.reviewId, status, depth, finding } };
      });
      const sameCoverage = old && equal(old.sources.map(sourceIdentity), sources);
      return {
        instanceId: instance.id, description: instance.description, qualifiedEvent: instance.qualifiedEvent, claimFingerprint: fingerprint,
        sourceReference: instance.sourceReference ?? null, structuredSources: instance.sources ?? [],
        retained: sameCoverage ? { reviewId: previous.reviewId, disposition: old.disposition, finding: old.finding } : null,
        sources: retainedSources,
      };
    }),
  };
}

// A resume never overwrites an existing nonblank field. Retained unresolved results
// remain in the packet, but are left blank in the draft so they can be investigated.
export function resumeFindings(packet, existing = null) {
  const draft = existing ? structuredClone(existing) : {
    schemaVersion: "LPR-FINDINGS-1", reviewId: packet.reviewId, recordId: packet.recordId, auditor: "", operatorIssue: null,
    instances: packet.instances.map(i => ({
      instanceId: i.instanceId, disposition: "", finding: "", corrections: emptyCorrections(),
      sources: i.sources.map(s => ({ ...sourceIdentity(s), status: "", depth: "", finding: "" })),
    })),
  };
  findingsState(packet, draft);
  for (const [index, item] of draft.instances.entries()) {
    const sourceItem = packet.instances[index];
    for (const [j, source] of item.sources.entries()) {
      const retained = sourceItem.sources[j].retained;
      if (retained?.status !== "verified") continue;
      // Do not mix a partial new audit with older findings.
      if (["status", "depth", "finding"].every(k => blank(source[k]))) {
        for (const k of ["status", "depth", "finding"]) source[k] = retained[k];
      }
    }
    const retained = sourceItem.retained;
    if (retained && ["verified", "corrected"].includes(retained.disposition) && item.sources.length &&
      item.sources.every(s => s.status === "verified") && blank(item.disposition) && blank(item.finding) && !hasCorrections(item)) {
      item.disposition = "verified";
      item.finding = retained.finding;
    }
  }
  return draft;
}

function checkAudit(source, label, waiting) {
  require(blank(source.status) || ["verified", "unresolved"].includes(source.status), `${label}: invalid source status`);
  for (const k of auditFields) {
    require(blank(source[k]) || text(source[k]), `${label}: invalid source ${k}`);
    if (!text(source[k])) waiting.push(`${label} ${k}`);
  }
}

// Map an exact, indexed source edit to the corresponding final receipt row.
// The original source audit rows remain in findings.json for reviewer inspection;
// removed/replaced rows do not survive into the final receipt.
function applySourceCorrection(actual, audited, c) {
  const id = actual.id;
  const finalAudit = [...audited];
  const inserted = c.audit === null ? null : { kind: c.kind, reference: c.newValue, ...c.audit };
  if (c.kind === "sourceReference") {
    const present = Object.hasOwn(actual, "sourceReference");
    require(c.operation === "add" ? !present : present && equal(actual.sourceReference, c.oldValue),
      `${id}: old sourceReference mismatch or add target already exists`);
    require(c.operation !== "replace" || !equal(c.oldValue, c.newValue), `${id}: source replacement has no change`);
    const oldIndex = finalAudit.findIndex(s => s.kind === "sourceReference");
    if (oldIndex >= 0) finalAudit.splice(oldIndex, 1);
    if (c.operation === "remove") delete actual.sourceReference;
    else {
      actual.sourceReference = c.newValue;
      finalAudit.unshift(inserted);
    }
  } else {
    const entries = actual.sources ?? [];
    const index = c.index;
    require(c.operation === "add" ? index <= entries.length : index < entries.length && equal(entries[index], c.oldValue),
      `${id}: old source mismatch or add index out of bounds`);
    require(c.operation !== "replace" || !equal(c.oldValue, c.newValue), `${id}: source replacement has no change`);
    const offset = finalAudit[0]?.kind === "sourceReference" ? 1 : 0;
    if (c.operation === "add") {
      entries.splice(index, 0, c.newValue);
      finalAudit.splice(offset + index, 0, inserted);
    } else if (c.operation === "replace") {
      entries.splice(index, 1, c.newValue);
      finalAudit.splice(offset + index, 1, inserted);
    } else {
      entries.splice(index, 1);
      finalAudit.splice(offset + index, 1);
    }
    if (entries.length) actual.sources = entries;
    else delete actual.sources;
  }
  require(equal(finalAudit.map(sourceIdentity), citedSources(actual)), `${id}: final source coverage mismatch`);
  return finalAudit;
}

export function findingsState(packet, draft) {
  require(keys(draft, "schemaVersion reviewId recordId auditor operatorIssue instances") && draft.schemaVersion === "LPR-FINDINGS-1" &&
    draft.reviewId === packet.reviewId && draft.recordId === packet.recordId, "Invalid findings identity or schema");
  require(Array.isArray(draft.instances) && draft.instances.length === packet.instances.length, "Findings must contain the packet's evidence rows");
  require(blank(draft.auditor) || text(draft.auditor), "Invalid auditor");
  require(draft.operatorIssue === null || text(draft.operatorIssue), "Invalid operatorIssue");
  if (text(draft.operatorIssue)) throw new Error("Operator decision required: " + draft.operatorIssue);
  const waiting = [];
  if (!text(draft.auditor)) waiting.push("auditor");
  for (const [i, item] of draft.instances.entries()) {
    const expected = packet.instances[i];
    require(keys(item, "instanceId disposition finding corrections sources") && item.instanceId === expected.instanceId &&
      Array.isArray(item.sources) && item.sources.length === expected.sources.length, "Findings evidence/source coverage differs from packet");
    const id = item.instanceId;
    require(blank(item.disposition) || ["verified", "corrected", "unresolved", "material_discrepancy", "unsupported_claim"].includes(item.disposition), `${id}: invalid disposition`);
    require(blank(item.finding) || text(item.finding), `${id}: invalid finding`);
    for (const k of ["disposition", "finding"]) if (!text(item[k])) waiting.push(`${id} ${k}`);
    require(keys(item.corrections, "description title source"), `${id}: only description, title or one source correction permitted; operator decision required for other changes`);
    for (const field of ["description", "title"]) {
      const c = item.corrections[field];
      if (c === null) continue;
      require(keys(c, "oldValue newValue"), `${id}: invalid ${field} correction`);
      for (const k of ["oldValue", "newValue"]) {
        require(blank(c[k]) || text(c[k]), `${id}: invalid ${field} correction value`);
        if (!text(c[k])) waiting.push(`${id} ${field} correction ${k}`);
      }
    }
    const sourceChange = item.corrections.source;
    if (sourceChange !== null) {
      require(keys(sourceChange, "operation kind index oldValue newValue audit"), `${id}: invalid source correction`);
      const c = sourceChange;
      require(["add", "replace", "remove"].includes(c.operation) &&
        ["structured", "sourceReference"].includes(c.kind), `${id}: invalid source operation or kind`);
      require(c.kind === "structured" ? Number.isInteger(c.index) && c.index >= 0 : c.index === null, `${id}: invalid source index`);
      if (c.operation === "add") require(c.oldValue === null, `${id}: add oldValue must be null`);
      else if (c.oldValue === null) waiting.push(`${id} source correction oldValue`);
      if (c.operation === "remove") require(c.newValue === null && c.audit === null, `${id}: remove newValue and audit must be null`);
      else {
        if (c.newValue === null) waiting.push(`${id} source correction newValue`);
        else {
          const errors = c.kind === "structured" ? validateSourceObject(c.newValue, `${id}: new source`) :
            citedSources({ sourceReference: c.newValue }).length === 1 ? [] : [`${id}: invalid new sourceReference`];
          require(!errors.length, errors.join("\n"));
        }
        require(c.audit === null || keys(c.audit, "status depth finding"), `${id}: invalid new source audit`);
        if (c.audit === null) waiting.push(`${id} new source audit`);
        else checkAudit(c.audit, `${id} new source`, waiting);
      }
    }
    if (item.disposition === "corrected" && !hasCorrections(item)) waiting.push(`${id} proposed correction`);
    for (const [j, source] of item.sources.entries()) {
      require(keys(source, "kind reference status depth finding") && equal(sourceIdentity(source), sourceIdentity(expected.sources[j])), `${id}: source order or identity differs`);
      checkAudit(source, `${id} source ${j + 1}`, waiting);
    }
  }
  return waiting;
}

export function planClose({ packet, record, records, receipts, findingsBytes, reviewBytes, date }) {
  if (!findingsBytes) return { waiting: ["findings.json"] };
  const draft = JSON.parse(findingsBytes);
  const waiting = findingsState(packet, draft);
  if (!reviewBytes) waiting.push("review.json");
  if (waiting.length) return { waiting };
  const review = JSON.parse(reviewBytes);
  require(keys(review, "schemaVersion reviewer decision notes findingsSha256") && review.schemaVersion === "LPR-REVIEW-1" &&
    text(review.reviewer) && text(review.notes) && ["ACCEPT", "CHANGES REQUIRED"].includes(review.decision) &&
    /^[a-f0-9]{64}$/.test(review.findingsSha256), "Invalid review schema");
  if (review.findingsSha256 !== sha256(findingsBytes)) return { waiting: ["review of current findings SHA-256"] };
  require(review.decision === "ACCEPT", "Review rejected (CHANGES REQUIRED). " + RESTART);
  require(draft.auditor.trim().toLowerCase() !== review.reviewer.trim().toLowerCase(), "Auditor and reviewer must be distinct");
  require(record.id === packet.recordId, "Packet record mismatch");
  require(equal(packet.instances, makePacket(record, packet.reviewId, packet.baseCommit, receipts).instances), "Record or retained evidence changed since packet");
  require(reviewNumber(packet.reviewId) === nextReviewNumber(records, receipts), "Review number is no longer next free on main");
  require(/^\d{4}-\d{2}-\d{2}$/.test(date) && new Date(date).toISOString().slice(0, 10) === date, "Invalid closure date");
  const updated = structuredClone(record);
  const corrections = [];
  const instances = draft.instances.map((i, index) => {
    const actual = updated.instances[index];
    require(!["material_discrepancy", "unsupported_claim"].includes(i.disposition), `${i.instanceId}: unresolved discrepancy or unsupported claim; operator decision required`);
    const changed = hasCorrections(i);
    if (changed) require(["corrected", "unresolved"].includes(i.disposition), `${i.instanceId}: correction requires corrected or unresolved disposition`);
    for (const [kind, field] of [["description", "description"], ["title", "qualifiedEvent"]]) {
      const c = i.corrections[kind];
      if (c === null) continue;
      require(c.oldValue === actual[field] && c.oldValue !== c.newValue, `${i.instanceId}: ${kind} correction old text mismatch or no change`);
      actual[field] = c.newValue;
      corrections.push({ instanceId: i.instanceId, kind, ...c, finding: i.finding });
    }
    const c = i.corrections.source;
    const finalSources = c === null ? i.sources : applySourceCorrection(actual, i.sources, c);
    if (c !== null) corrections.push({ instanceId: i.instanceId, ...c, sourceKind: c.kind, kind: "source", finding: i.finding });
    const gap = finalSources.length === 0 || finalSources.some(s => s.status === "unresolved");
    require(gap ? i.disposition === "unresolved" || i.disposition === "corrected" : i.disposition !== "unresolved", `${i.instanceId}: disposition and final source gaps disagree`);
    return {
      instanceId: i.instanceId, description: actual.description, claimFingerprint: claimFingerprint(actual.description),
      disposition: gap ? "unresolved" : changed ? "corrected" : "verified",
      finding: i.corrections.title === null ? i.finding : i.finding + " Title corrected from " + JSON.stringify(i.corrections.title.oldValue) + " to " + JSON.stringify(actual.qualifiedEvent) + ".", sources: finalSources,
    };
  });
  const gaps = instances.some(i => i.disposition === "unresolved");
  const outcome = gaps ? "reviewed_with_gaps" : corrections.length ? "pass_after_correction" : "verified";
  const repair = gaps ? "gaps_open" : corrections.length ? "completed" : "not_required";
  const mutations = [];
  let mid = Math.max(0, ...record.mutationLog.map(m => Number(m.id.slice(2))));
  const mutation = (field, from, to, note) => {
    require(mid < 999, "Mutation sequence exhausted; operator decision required");
    mutations.unshift({ id: "M-" + String(++mid).padStart(3, "0"), date, field, from, to, note });
  };
  for (const c of corrections) {
    const field = c.kind === "description" ? "description_corrected" : c.kind === "title" ? "evidence_correction" : "provenance_correction";
    const detail = c.kind === "source" ? ` (${c.operation} ${c.sourceKind}${c.index === null ? "" : " index " + c.index})` : c.kind === "title" ? " (title / qualifiedEvent)" : " (description)";
    const value = v => c.kind === "source" || typeof v !== "string" ? JSON.stringify(v) : v;
    mutation(field, value(c.oldValue), value(c.newValue), `${packet.reviewId} ${c.instanceId}${detail}: ${c.finding}`);
  }
  mutation("provenance_review", record.provenanceReviewId ?? "never reviewed", packet.reviewId, `${outcome} / ${repair}. Auditor: ${draft.auditor}; reviewer: ${review.reviewer}. Assessments, Pressure State, Verification Stage and vectors unchanged.`);
  updated.mutationLog.unshift(...mutations);
  Object.assign(updated, { provenanceReviewId: packet.reviewId, lastProvenanceReview: date, provenanceOutcome: outcome, provenanceRepairStatus: repair });
  const receipt = { schemaVersion: "LPR-FINAL-1", reviewId: packet.reviewId, recordId: record.id, reviewDate: date,
    provenanceOutcome: outcome, provenanceRepairStatus: repair, auditor: draft.auditor, reviewer: review.reviewer, instances };
  const newRecords = records.map(r => r.id === record.id ? updated : r);
  const newReceipts = { ...receipts, [finalPath(receipt)]: receipt };
  const errors = [...validateRecordProvenance(updated), ...validateRecordChanges(newRecords, records), ...validateFinalReceipts(newRecords, newReceipts, records, receipts)];
  require(!errors.length, errors.join("\n"));
  return { updated, mutations, receipt, corrections, records: newRecords, receipts: newReceipts };
}

const citation = s => typeof s.reference === "string" ? s.reference : s.reference.citation;
const link = s => (typeof s.reference === "object" && (s.reference.url || (s.reference.doi && `https://doi.org/${s.reference.doi}`))) ||
  (typeof s.reference === "string" && s.reference.match(/https?:\/\/[^\s]+/)?.[0]) || "No direct link cited";
export function gapRows(receipt) {
  return receipt.instances.flatMap(i => {
    const sources = i.sources.filter(s => s.status === "unresolved");
    if (i.sources.length === 0) return [{ instanceId: i.instanceId, claim: i.description, link: "No source cited", question: `Which inspectable source supports this exact claim? ${i.finding}` }];
    return sources.map(s => ({ instanceId: i.instanceId, claim: i.description, link: link(s), question: `Can ${citation(s)} be retrieved and does it support this exact claim? ${s.finding}` }));
  });
}
// Legacy final receipts are not R1-validated or used for retention. Carry
// forward only their explicitly recorded latest residual gaps, not superseded
// preliminary findings or material discrepancies. A newer final review replaces
// them. The legacy format may not store full claim text, so label current text.
function legacyGapRows(receipts, records, governed) {
  const rows = [];
  for (const record of records) {
    if (governed.has(record.id)) continue;
    const final = Object.values(receipts).find(r => r?.recordId === record.id &&
      r.reviewId === record.provenanceReviewId && reviewNumber(r.reviewId) < 116 &&
      ["verified", "pass_after_correction", "discrepancies_corrected"].includes(r.provenanceOutcome ?? r.outcome) &&
      Array.isArray(r.amendments) && r.amendments.some(a => Array.isArray(a.remainingGaps)));
    if (!final) continue;
    const amendment = final.amendments.findLast(a => Array.isArray(a.remainingGaps));
    for (const remaining of amendment.remainingGaps) {
      const match = /^(IN-\d{3}):\s*(.+)$/.exec(remaining);
      require(match, "Unrecognized explicitly recorded legacy gap: " + remaining);
      const [, instanceId, question] = match;
      const item = record.instances.find(i => i.id === instanceId);
      const source = amendment.sourceChecks?.find(s => s.instanceId === instanceId);
      rows.push({ recordId: record.id, reviewId: final.reviewId, instanceId,
        claim: item?.description ?? "Full claim text unavailable in the legacy receipt",
        link: source?.sourceUrl ?? "No direct link cited",
        question: `Can this recorded gap be resolved: ${question}?`, historical: true });
    }
  }
  return rows;
}

export function renderGaps(receipts, records = []) {
  const lines = ["# Open source gaps — laptop follow-up", "", "Generated from the latest governed final receipts and explicitly recorded remaining gaps in applicable legacy final amendments. Waiting sources do not count as failed attempts or trigger deferral.", ""];
  const governed = latestReceipts(receipts);
  const all = [...governed.values()].flatMap(r => gapRows(r).map(g => ({ ...g, recordId: r.recordId, reviewId: r.reviewId })));
  all.push(...legacyGapRows(receipts, records, governed));
  all.sort((a, b) => a.recordId.localeCompare(b.recordId) || a.instanceId.localeCompare(b.instanceId));
  if (!all.length) lines.push("No open gaps in final receipts.", "");
  for (const g of all) lines.push(`## ${g.recordId} · ${g.instanceId} · ${g.reviewId}`, "",
    ...(g.historical ? ["Historical follow-up; accepted legacy outcome unchanged. Claim text from the current record.", ""] : []),
    `Claim: ${g.claim}`, "", `Link: ${g.link}`, "", `Question: ${g.question}`, "");
  return lines.join("\n");
}
export function describeClose({ receipt, corrections }) {
  const lines = [`${receipt.recordId} — ${receipt.reviewId}: ${receipt.provenanceOutcome} / ${receipt.provenanceRepairStatus}`, "", "Corrections:"];
  if (!corrections.length) lines.push("- None");
  for (const c of corrections) {
    const detail = c.kind === "source" ? `source ${c.operation} (${c.sourceKind}${c.index === null ? "" : ", index " + c.index})` : c.kind;
    const value = v => c.kind === "source" || typeof v !== "string" ? JSON.stringify(v) : v;
    lines.push(`- ${c.instanceId} — ${detail}\n  Before: ${value(c.oldValue)}\n  After: ${value(c.newValue)}`);
  }
  lines.push("", "Open gaps:");
  const gaps = gapRows(receipt);
  if (!gaps.length) lines.push("- None");
  for (const g of gaps) lines.push(`- ${g.instanceId}: ${g.claim}\n  Link: ${g.link}\n  Question: ${g.question}`);
  return lines.join("\n");
}
