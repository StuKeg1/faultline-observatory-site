// Synthetic acceptance data only. No scientific verification is represented.
import { json, resumeFindings, sha256 } from "./lpr-r3-core.js";

export function syntheticFindings(packet, scenario = "clean") {
  const draft = resumeFindings(packet);
  draft.auditor = "Synthetic R3 auditor";
  for (const i of draft.instances) {
    i.disposition = i.sources.length ? "verified" : "unresolved";
    i.finding = "Synthetic acceptance fixture only.";
    for (const s of i.sources) Object.assign(s, { status: "verified", depth: "synthetic fixture", finding: "Synthetic source finding." });
  }
  if (scenario.includes("gap")) {
    const item = draft.instances.find(i => i.sources.length);
    item.disposition = "unresolved";
    item.sources[0].status = "unresolved";
    item.sources[0].finding = "Retrieve the synthetic unavailable source.";
  }
  if (scenario.includes("correction")) {
    const item = draft.instances.find(i => i.sources.length && i.disposition === "verified") ?? draft.instances.find(i => i.sources.length);
    const oldText = packet.instances.find(i => i.instanceId === item.instanceId).description;
    item.correction = { oldText, newText: oldText + " Synthetic R3 correction for acceptance only." };
    if (item.disposition !== "unresolved") item.disposition = "corrected";
  }
  return draft;
}

export function syntheticReview(draft, overrides = {}) {
  return { schemaVersion: "LPR-REVIEW-1", reviewer: "Synthetic R3 reviewer", decision: "ACCEPT", notes: "Synthetic acceptance only.",
    findingsSha256: sha256(json(draft)), ...overrides };
}
