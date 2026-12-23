import { readFileSync } from "node:fs";

const DEFERRALS_PATH = new URL("../data/lpr-deferrals.json", import.meta.url);

function isDate(value) {
  return typeof value === "string" && /^\d{4}-\d{2}-\d{2}$/.test(value) &&
    !Number.isNaN(Date.parse(value)) && new Date(value).toISOString().slice(0, 10) === value;
}

export function readLprDeferrals(records) {
  const deferrals = JSON.parse(readFileSync(DEFERRALS_PATH, "utf8"));
  if (!deferrals || Array.isArray(deferrals) || typeof deferrals !== "object") {
    throw new Error("LPR deferrals must be an object keyed by Record ID");
  }
  const ids = new Set(records.map(({ id }) => id));
  for (const [id, entry] of Object.entries(deferrals)) {
    if (!ids.has(id) || !entry || !isDate(entry.deferredUntil) ||
        !Number.isInteger(entry.attemptCount) || entry.attemptCount < 1 || entry.attemptCount > 3 ||
        entry.escalated !== (entry.attemptCount === 3)) {
      throw new Error(`Invalid LPR deferral for ${id}`);
    }
  }
  return deferrals;
}

export function recordLprAccessFailure(deferrals, recordId, { date, reason }) {
  if (reason !== "source_access_failure") {
    throw new Error("Only a source access failure qualifies for LPR deferral");
  }
  if (!isDate(date)) throw new TypeError("LPR deferral requires a valid YYYY-MM-DD date");
  const previous = deferrals[recordId];
  if (previous?.escalated) throw new Error(`${recordId} requires operator release`);
  if (previous?.deferredUntil > date) throw new Error(`${recordId} is already deferred`);

  const attemptCount = (previous?.attemptCount ?? 0) + 1;
  const expiry = new Date(date);
  expiry.setUTCDate(expiry.getUTCDate() + 7);
  return {
    ...deferrals,
    [recordId]: {
      deferredUntil: expiry.toISOString().slice(0, 10),
      attemptCount,
      escalated: attemptCount === 3,
    },
  };
}
