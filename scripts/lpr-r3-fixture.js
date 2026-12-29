// Synthetic acceptance data only. No scientific verification is represented.
import { json, resumeFindings, sha256 } from "./lpr-r3-core.js";

export const syntheticSource = { citation: "Synthetic R3 acceptance source", url: "https://example.invalid/r3" };
export const syntheticAudit = { status: "verified", depth: "synthetic fixture", finding: "Synthetic source finding." };
export function sourceEdit(operation, kind, index, oldValue, newValue) {
  return { operation, kind, index, oldValue, newValue, audit: operation === "remove" ? null : { ...syntheticAudit } };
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
  mixed: { recordId: "FR-AM-0007", outcome: "pass_after_correction" },
};

export function syntheticFindings(packet, scenario = "clean") {
  const draft = resumeFindings(packet);
  draft.auditor = "Synthetic R3 auditor";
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
      item.corrections.source = sourceEdit("replace", "structured", 0, row.structuredSources[0], syntheticSource);
    }
  }
  if (scenario === "source-add") {
    const [, item] = pick(i => i.sources.length === 0);
    item.corrections.source = sourceEdit("add", "structured", 0, null, syntheticSource);
    item.disposition = "corrected";
  }
  if (scenario === "source-replace") {
    const [row, item] = pick(i => i.structuredSources.length > 0);
    item.corrections.source = sourceEdit("replace", "structured", 0, row.structuredSources[0], syntheticSource);
    item.disposition = "corrected";
  }
  if (scenario === "source-remove" || scenario === "last-source-remove") {
    const [row, item] = pick(i => i.structuredSources.length > 0 && (scenario === "source-remove" ? i.sources.length > 1 : i.sources.length === 1));
    item.corrections.source = sourceEdit("remove", "structured", 0, row.structuredSources[0], null);
    item.disposition = scenario === "last-source-remove" ? "unresolved" : "corrected";
  }
  if (scenario.startsWith("legacy-")) {
    const operation = scenario.slice("legacy-".length);
    const [row, item] = pick(i => operation === "add" ? i.sources.length === 0 && i.sourceReference === null :
      i.sources.some(s => s.kind === "sourceReference") && (operation !== "remove" || i.sources.length > 1));
    item.corrections.source = sourceEdit(operation, "sourceReference", null, row.sourceReference,
      operation === "remove" ? null : "Synthetic R3 legacy citation");
    item.disposition = "corrected";
  }
  return draft;
}

export function syntheticReview(draft, overrides = {}) {
  return { schemaVersion: "LPR-REVIEW-1", reviewer: "Synthetic R3 reviewer", decision: "ACCEPT", notes: "Synthetic acceptance only.",
    findingsSha256: sha256(json(draft)), ...overrides };
}
