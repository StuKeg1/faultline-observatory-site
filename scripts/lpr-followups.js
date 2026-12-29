import { readFileSync } from "node:fs";
import { isDeepStrictEqual } from "node:util";

export const FOLLOWUPS_DATA = "data/lpr-followups.json";
export const FOLLOWUPS_DOC = "docs/reviews/NORMAL-REVIEW-FOLLOWUPS.md";

export function readFollowUps(root) {
  const rows = JSON.parse(readFileSync(new URL(FOLLOWUPS_DATA, root), "utf8"));
  const text = value => typeof value === "string" && value.trim();
  if (!Array.isArray(rows) || rows.some(row => !row ||
    !/^FR-[A-Z]{2}-\d{4}$/.test(row.recordId) || !/^LPR-001-D[1-9]\d*$/.test(row.reviewId) ||
    !text(row.location) || !text(row.issue) ||
    (row.status === "open" ? Object.keys(row).length !== 5 :
      row.status !== "closed" || Object.keys(row).length !== 6 || !text(row.reason)))) {
    throw new Error("Invalid normal review follow-up data");
  }
  return rows;
}

export function checkFollowUpHistory(previous, current) {
  for (const [index, row] of previous.entries()) {
    const next = current[index];
    const closed = next && row.status === "open" && next.status === "closed" &&
      isDeepStrictEqual(next, { ...row, status: "closed", reason: next.reason });
    if (!closed && !isDeepStrictEqual(row, next)) throw new Error("Follow-ups must be preserved or closed with a reason");
  }
}

export function renderFollowUps(rows) {
  const cell = value => value.replaceAll("&", "&amp;").replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;").replaceAll("|", "&#124;").replace(/\s+/g, " ");
  return [
    "# Normal record review follow-ups",
    "",
    "Generated from the follow-up register. Close an entry through a normal PR and record the reason in the register.",
    "",
    "| Record | Review | Location | Issue | Status | Closure reason |",
    "| --- | --- | --- | --- | --- | --- |",
    ...rows.map(row => "| " + [row.recordId, row.reviewId, row.location, row.issue, row.status, row.reason ?? ""].map(cell).join(" | ") + " |"),
    "",
  ].join("\n");
}

export function checkFollowUpList(rows, markdown) {
  if (renderFollowUps(rows) !== markdown) throw new Error("Normal review follow-up list is stale");
}
