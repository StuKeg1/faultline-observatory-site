// R2 acceptance fixture generator. Run only on a disposable checkout, never commit its output.
import { writeFileSync } from "node:fs";
import { ALL_RECORDS } from "../src/data/corpus.js";
import { getCurrentAssessment } from "../src/data/derive.js";
import { citedSources } from "./validate-r1-integrity.js";
import { claimFingerprint } from "./lpr-claim-fingerprint.js";
import { CURRENT_PRESSURE_STATES } from "../src/data/pressureStates.js";

if (process.env.R2_DISPOSABLE_CHECKOUT !== "yes") throw new Error("R2 acceptance must run in a disposable checkout");
const scenario = process.argv[2];
const target = process.argv[3];
const featured = new Set(["FR-QE-0007", "FR-BT-0004", "FR-AM-0005"]);
const date = "2026-12-30";
const next = (items, prefix) => prefix + "-" + String(1 + Math.max(0, ...items.map(i => Number(i.id.split("-")[1])))).padStart(3, "0");
const maxReview = Math.max(...ALL_RECORDS.map(r => Number(r.provenanceReviewId?.split("-D")[1] ?? 0)));
for (const [index, original] of ALL_RECORDS.entries()) {
  if (target && original.id !== target) continue;
  if (scenario === "assessment" && !target && featured.has(original.id)) continue;
  const r = structuredClone(original);
  const mid = next(r.mutationLog, "M");
  const mutation = { id: mid, date, field: "", from: "", to: "", note: "R2 acceptance only; synthetic, not scientific evidence." };
  let result = scenario;
  if (scenario === "closure") {
    const reviewId = "LPR-001-D" + (maxReview + index + 1);
    const instances = r.instances.map(i => {
      const sources = citedSources(i).map(s => ({ ...s, status: "verified", depth: "synthetic fixture", finding: "R2 simulation only; no source verification claimed." }));
      return { instanceId: i.id, description: i.description, claimFingerprint: claimFingerprint(i.description),
        disposition: sources.length ? "verified" : "unresolved", finding: sources.length ? "Synthetic fixture audit." : "No source cited in baseline fixture.", sources };
    });
    const gaps = instances.some(i => i.sources.length === 0);
    const outcome = gaps ? "reviewed_with_gaps" : "verified";
    const status = gaps ? "gaps_open" : "not_required";
    Object.assign(r, { provenanceReviewId: reviewId, lastProvenanceReview: date, provenanceOutcome: outcome, provenanceRepairStatus: status });
    Object.assign(mutation, { field: "provenance_review", from: original.provenanceReviewId, to: reviewId });
    const receipt = { schemaVersion: "LPR-FINAL-1", reviewId, recordId: r.id, reviewDate: date, provenanceOutcome: outcome, provenanceRepairStatus: status,
      auditor: "R2 synthetic auditor", reviewer: "R2 synthetic reviewer", instances };
    writeFileSync("docs/reviews/" + reviewId + "-" + r.id + "-" + date + "-FINAL.json", JSON.stringify(receipt, null, 2) + "\n");
    result += ":" + outcome;
  } else if (scenario === "wording") {
    const item = r.instances.at(-1);
    item.description += " (Synthetic R2 wording correction.)";
    Object.assign(mutation, { field: "description_corrected", from: item.id + " prior wording", to: item.id + " corrected wording" });
  } else if (scenario === "addition") {
    const id = next(r.instances, "IN");
    r.instances.push({ id, date, qualifiedEvent: "Synthetic R2 test-only evidence", description: "Synthetic evidence for R2 acceptance; not a scientific finding.", vectors: ["PARTIAL"], sourceReference: "R2 synthetic fixture citation", sources: [{ citation: "R2 synthetic fixture citation" }] });
    Object.assign(mutation, { field: "instance_added", from: "—", to: id });
  } else if (scenario === "assessment") {
    const current = getCurrentAssessment(r);
    const states = CURRENT_PRESSURE_STATES.map(s => s.value);
    const state = states[(states.indexOf(current.pressureState) + 1) % states.length];
    const id = next(r.assessments, "AS");
    r.assessments.push({ id, date, pressureState: state, verificationStage: current.verificationStage, summary: "Synthetic R2 assessment, not an actual scientific assessment.", assessorNote: "Temporary acceptance fixture." });
    Object.assign(mutation, { field: "assessment_issued", from: current.id, to: id, note: "R2 synthetic assessment " + id + ": Pressure State changed from " + current.pressureState + " to " + state });
  } else throw new Error("Unknown scenario " + scenario);
  r.mutationLog.unshift(mutation);
  writeFileSync("src/data/records/" + r.id + ".js", "export const " + r.id.replaceAll("-", "_") + " = " + JSON.stringify(r, null, 2) + ";\n");
  console.log("R2-SIMULATED", r.id, result);
}
