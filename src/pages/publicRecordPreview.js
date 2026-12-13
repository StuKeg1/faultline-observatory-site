import { applyRecordDirectoryView, getRecordUpdatedDate } from "../data/recordDirectory.js";
import { getAssessmentHistory } from "../data/derive.js";
import { VS_STAGES } from "../data/trajectoryVisuals.js";

const PROGRAMME_ID = /^PROG-[A-Z0-9]+$/;
const RECORD_ID = /^FR-[A-Z0-9]+-\d{4}$/;

function isValidDate(value) {
  return typeof value === "string" && Number.isFinite(Date.parse(value));
}

function hasPublicRecordIdentity(record) {
  return RECORD_ID.test(record?.id ?? "") && Boolean(record?.claim?.shortLabel?.trim());
}

export function getProgrammeUrl(programme) {
  return `/programmes/${programme.id.toLowerCase()}/`;
}

export function selectProgrammePreview(programmes) {
  // The organisation overview includes every canonical public programme.
  return programmes
    .filter((programme) =>
      PROGRAMME_ID.test(programme?.id ?? "") && Boolean(programme?.name?.trim())
    );
}

export function getValidTrajectoryEvents(record) {
  if (!hasPublicRecordIdentity(record) || !Array.isArray(record.assessments)) return [];

  return getAssessmentHistory(record).filter((assessment) =>
    isValidDate(assessment?.date) && VS_STAGES.includes(assessment?.verificationStage)
  );
}

export function selectTrajectoryPreview(records) {
  return records
    .map((record) => ({ record, events: getValidTrajectoryEvents(record) }))
    .filter(({ events }) => events.length >= 2)
    .sort((a, b) => {
      const newestA = a.events.at(-1).date;
      const newestB = b.events.at(-1).date;
      return newestB.localeCompare(newestA) || a.record.id.localeCompare(b.record.id);
    })[0] ?? null;
}

export function selectRecordsPreview(records, limit = 3) {
  const eligible = records.filter((record) =>
    hasPublicRecordIdentity(record) && isValidDate(getRecordUpdatedDate(record))
  );
  return applyRecordDirectoryView(eligible, { sort: "updated" }).slice(0, limit);
}

/**
 * F1-03: an exact-ID display qualification grounded in
 * LEGACY-DATE-CLASSIFICATION-INCREMENT-1-2026-10-19.
 * This does not create an LAD-001 historical-date overlay or rewrite AS-001.
 */
export const TRAJECTORY_DATE_QUALIFICATIONS = Object.freeze({
  "FR-AI-0007:AS-001": "unknown",
});

function isStrictIsoDate(value) {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const parsed = new Date(value + "T00:00:00Z");
  return Number.isFinite(parsed.getTime()) && parsed.toISOString().slice(0, 10) === value;
}

/**
 * Select the largest *historical* interval between adjacent recorded
 * assessments. The count measures calendar-month boundaries, NOT completed
 * months, evidence review debt or time since the latest assessment.
 * Tie breaks to the earliest pair. Unknown endpoint issuance dates must not
 * be advertised as a verified number of elapsed months.
 */
export function getHistoricalAssessmentInterval(recordId, events, qualifications = TRAJECTORY_DATE_QUALIFICATIONS) {
  if (!Array.isArray(events) || events.length < 2) return null;
  let longest = null;
  for (let i = 1; i < events.length; i++) {
    const from = events[i - 1];
    const to = events[i];
    if (!isStrictIsoDate(from?.date) || !isStrictIsoDate(to?.date) || to.date <= from.date) continue;
    const [fromYear, fromMonth] = from.date.split("-").map(Number);
    const [toYear, toMonth] = to.date.split("-").map(Number);
    const calendarMonths = (toYear - fromYear) * 12 + toMonth - fromMonth;
    if (calendarMonths <= 0 || (longest && calendarMonths <= longest.calendarMonths)) continue;

    const uncertainEndpoints = [from, to].filter((assessment) =>
      assessment.historicalEffectiveDate?.precision === "unknown" ||
      qualifications[`${recordId}:${assessment.id}`] === "unknown"
    ).map((assessment) => assessment.id);

    longest = {
      fromAssessmentId: from.id,
      toAssessmentId: to.id,
      fromDate: from.date,
      toDate: to.date,
      calendarMonths,
      uncertainEndpoints,
      verifiedDuration: uncertainEndpoints.length === 0,
    };
  }
  return longest;
}
