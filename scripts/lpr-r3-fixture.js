// Synthetic acceptance data only. No scientific verification is represented.
import { isDeepStrictEqual as equal } from "node:util";
import { citedSources } from "./validate-r1-integrity.js";
import { json, resumeFindings, sha256 } from "./lpr-r3-core.js";

export const syntheticSource = { citation: "Synthetic R3 acceptance source", url: "https://example.invalid/r3" };
export const syntheticAudit = { status: "verified", depth: "synthetic fixture", finding: "Synthetic source finding." };
export const syntheticSources = [syntheticSource,
  { citation: "Synthetic R3 second source", url: "https://example.invalid/r3-2" },
  { citation: "Synthetic R3 third source", url: "https://example.invalid/r3-3" }];

export function sourceLists(row, newSourceReference, newSources) {
  const prior = row.sources.map(({ kind, reference }) => ({ kind, reference }));
  const used = new Set();
  const audits = [];
  for (const source of citedSources({ sourceReference: newSourceReference, sources: newSources })) {
    const index = prior.findIndex((s, i) => !used.has(i) && equal(s, source));
    if (index >= 0) used.add(index);
    else audits.push({ ...source, ...syntheticAudit });
  }
  return { oldSourceReference: row.sourceReference, oldSources: structuredClone(row.structuredSources),
    newSourceReference, newSources: structuredClone(newSources), audits };
}
export const scenarios = {
  clean: { recordId: "FR-AM-0007", outcome: "verified" },
  correction: { recordId: "FR-AM-0007", outcome: "pass_after_correction" },
  gap: { recordId: "FR-AM-0007", outcome: "reviewed_with_gaps" },
  "correction-gap": { recordId: "FR-AM-0007", outcome: "reviewed_with_gaps" },
  title: { recordId: "FR-AM-0007", outcome: "pass_after_correction" },
  "source-add": { recordId: "FR-AI-0001", outcome: "pass_after_correction" },
  "source-replace": { recordId: "FR-AM-0007", outcome: "pass_after_correction" },
  "source-remove": { recordId: "FR-AM-0007", outcome: "pass_after_correction" },
  "last-source-remove": { recordId: "FR-QE-0003", outcome: "reviewed_with_gaps" },
  "legacy-add": { recordId: "FR-AI-0001", outcome: "pass_after_correction" },
  "legacy-remove": { recordId: "FR-AM-0007", outcome: "pass_after_correction" },
  "legacy-replace": { recordId: "FR-AM-0007", outcome: "pass_after_correction" },
  "three-source-add": { recordId: "FR-AI-0001", outcome: "pass_after_correction" },
  "multi-replace-remove": { recordId: "FR-AM-0006", outcome: "pass_after_correction" },
  "legacy-to-structured": { recordId: "FR-AM-0007", outcome: "pass_after_correction" },
  "review-revise": { recordId: "FR-AM-0007", outcome: "verified" },
  "review-withdraw": { recordId: "FR-AM-0007", outcome: "verified" },
  mixed: { recordId: "FR-AM-0007", outcome: "pass_after_correction" },
};

export function syntheticFindings(packet, scenario = "clean") {
  const draft = resumeFindings(packet);
  draft.auditor = packet.auditId ? "ChatGPT" : "Synthetic R3 auditor";
  for (const i of draft.instances) {
    i.disposition = i.sources.length ? "verified" : "unresolved";
    i.finding = "Synthetic acceptance fixture only.";
    for (const s of i.sources) Object.assign(s, syntheticAudit);
  }
  if (scenario.includes("gap")) {
    const item = draft.instances.find(i => i.sources.length);
    item.disposition = "unresolved";
    item.sources[0].status = "unresolved";
    item.sources[0].finding = "Retrieve the synthetic unavailable source.";
  }
  const pick = predicate => {
    const row = packet.instances.find(predicate);
    if (!row) throw new Error("Synthetic fixture lacks required source layout: " + scenario);
    return [row, draft.instances.find(i => i.instanceId === row.instanceId)];
  };
  if (scenario.includes("correction")) {
    const item = draft.instances.find(i => i.sources.length && i.disposition === "verified") ?? draft.instances.find(i => i.sources.length);
    const oldValue = packet.instances.find(i => i.instanceId === item.instanceId).description;
    item.corrections.description = { oldValue, newValue: oldValue + " Synthetic R3 correction for acceptance only." };
    if (item.disposition !== "unresolved") item.disposition = "corrected";
  }
  if (scenario === "title" || scenario === "mixed") {
    const [row, item] = pick(i => i.structuredSources.length > 0);
    item.corrections.title = { oldValue: row.qualifiedEvent, newValue: row.qualifiedEvent + " (synthetic title correction)" };
    item.disposition = "corrected";
    if (scenario === "mixed") {
      item.corrections.description = { oldValue: row.description, newValue: row.description + " Synthetic correction." };
      item.corrections.source = sourceLists(row, row.sourceReference, [syntheticSource, ...row.structuredSources.slice(1)]);
    }
  }
  if (scenario === "source-add") {
    const [row, item] = pick(i => i.sources.length === 0);
    item.corrections.source = sourceLists(row, row.sourceReference, [syntheticSource]);
    item.disposition = "corrected";
  }
  if (scenario === "source-replace") {
    const [row, item] = pick(i => i.structuredSources.length > 0);
    item.corrections.source = sourceLists(row, row.sourceReference, [syntheticSource, ...row.structuredSources.slice(1)]);
    item.disposition = "corrected";
  }
  if (scenario === "source-remove" || scenario === "last-source-remove") {
    const [row, item] = pick(i => i.structuredSources.length > 0 && (scenario === "source-remove" ? i.sources.length > 1 : i.sources.length === 1));
    item.corrections.source = sourceLists(row, row.sourceReference, row.structuredSources.slice(1));
    item.disposition = scenario === "last-source-remove" ? "unresolved" : "corrected";
  }
  if (["legacy-add", "legacy-replace", "legacy-remove"].includes(scenario)) {
    const operation = scenario.slice("legacy-".length);
    const [row, item] = pick(i => operation === "add" ? i.sources.length === 0 && i.sourceReference === null :
      i.sources.some(s => s.kind === "sourceReference") && (operation !== "remove" || i.sources.length > 1));
    item.corrections.source = sourceLists(row, operation === "remove" ? null : "Synthetic R3 legacy citation", row.structuredSources);
    item.disposition = "corrected";
  }
  if (scenario === "three-source-add") {
    const [row, item] = pick(i => i.sources.length === 0);
    item.corrections.source = sourceLists(row, row.sourceReference, syntheticSources);
    item.disposition = "corrected";
  }
  if (scenario === "multi-replace-remove") {
    const [row, item] = pick(i => i.structuredSources.length >= 4);
    item.corrections.source = sourceLists(row, row.sourceReference, [...syntheticSources.slice(0, 2), ...row.structuredSources.slice(3)]);
    // Prove the final receipt reuses the unchanged fourth source audit.
    item.sources.find(s => equal(s.reference, row.structuredSources[3])).finding = "Retained fourth original source audit.";
    item.disposition = "corrected";
  }
  if (scenario === "legacy-to-structured") {
    const [row, item] = pick(i => i.sources.some(s => s.kind === "sourceReference"));
    item.corrections.source = sourceLists(row, null, [...row.structuredSources, ...syntheticSources]);
    item.disposition = "corrected";
  }
  return draft;
}

export function syntheticReview(draft, overrides = {}) {
  return { schemaVersion: "LPR-REVIEW-1", reviewer: draft.auditId ? "Claude" : "Synthetic R3 reviewer", decision: "ACCEPT", notes: "Synthetic acceptance only.",
    findingsSha256: sha256(json(draft)), ...overrides };
}
