/**
 * Visitor-facing historical date language. Never changes the governed
 * effective-date value or treats a recorded ISO literal as verified issuance.
 */
export const HISTORICAL_DATE_EXPLANATION = "The first assessment was recorded before the Observatory's current date-verification rules. Its original issue date could not be independently confirmed. The assessment remains part of the record; only its date is unconfirmed.";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export function readableRecordedDate(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value ?? "")) return null;
  const [year, month, day] = value.split("-").map(Number);
  const date = new Date(Date.UTC(year, month - 1, day));
  if (date.getUTCFullYear() !== year || date.getUTCMonth() !== month - 1 || date.getUTCDate() !== day) return null;
  return `${day} ${MONTHS[month - 1]} ${year}`;
}

export function isUnconfirmedHistoricalDate(assessment) {
  return assessment?.historicalEffectiveDate?.precision === "unknown";
}

export function publicAssessmentDate(assessment) {
  if (!isUnconfirmedHistoricalDate(assessment)) return assessment?.date ?? null;
  const recorded = readableRecordedDate(assessment.recordedDate);
  return recorded ? `Recorded as ${recorded}` : "Date unconfirmed";
}

export function publicDateFromHistory(date, history = []) {
  const match = history.find(assessment => assessment.date === date && isUnconfirmedHistoricalDate(assessment));
  return match ? publicAssessmentDate(match) : date;
}

export function citationAssessmentDate(assessment) {
  return isUnconfirmedHistoricalDate(assessment) ? "date unconfirmed" : assessment.date;
}
