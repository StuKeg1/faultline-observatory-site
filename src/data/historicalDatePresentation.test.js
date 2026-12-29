import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { ALL_RECORDS } from "../../tests/frozen-r2/corpus.js";
import { getAssessmentHistory, getStateEnteredDate } from "./derive.js";
import { HISTORICAL_EFFECTIVE_DATES } from "./verificationStageReviews.js";
import { getCitationDate } from "./recordCitation.js";
import {
  HISTORICAL_DATE_EXPLANATION,
  readableRecordedDate,
  publicAssessmentDate,
  publicDateFromHistory,
  isUnconfirmedHistoricalDate,
} from "./historicalDatePresentation.js";

test("F1-04: recorded ISO date is displayed as an archival label without claiming issuance", () => {
  assert.equal(readableRecordedDate("2024-01-15"), "15 Jan 2024");
  assert.equal(readableRecordedDate("2024-02-30"), null);
  assert.equal(readableRecordedDate("unverified"), null);
  assert.equal(publicAssessmentDate({
    id: "AS-001", date: "date uncertain (legacy)", recordedDate: "2024-01-15",
    historicalEffectiveDate: { precision: "unknown" },
  }), "Recorded as 15 Jan 2024");
  assert.equal(publicAssessmentDate({ date: "2026-09-09" }), "2026-09-09");
  assert.equal(publicAssessmentDate({ date: "date uncertain (legacy)", historicalEffectiveDate: { precision: "unknown" } }), "Date unconfirmed");
  assert.match(HISTORICAL_DATE_EXPLANATION, /original issue date could not be independently confirmed/);
  assert.doesNotMatch(HISTORICAL_DATE_EXPLANATION, /legacy|before 20/i);
});

test("F1-04: all unknown AS-001 labels use one public rule without mutating any source record", () => {
  const immutable = JSON.stringify(ALL_RECORDS);
  const unknown = HISTORICAL_EFFECTIVE_DATES.filter(x => x.precision === "unknown");
  assert.equal(unknown.length, 12, "twelve of the fifteen overlays concern unknown assessment dates");
  for (const entry of unknown) {
    const record = ALL_RECORDS.find(r => r.id === entry.recordId);
    const history = getAssessmentHistory(record);
    const first = history.find(a => a.id === entry.assessmentId);
    assert.ok(first, entry.recordId);
    assert.ok(isUnconfirmedHistoricalDate(first));
    assert.equal(publicAssessmentDate(first), "Recorded as 15 Jan 2024");
    assert.equal(publicDateFromHistory(first.date, history), "Recorded as 15 Jan 2024");
    assert.equal(first.recordedDate, "2024-01-15");
    assert.equal(getCitationDate(first), "date unconfirmed");
    assert.equal(record.assessments.find(a => a.id === entry.assessmentId).date, "2024-01-15");
  }
  assert.equal(JSON.stringify(ALL_RECORDS), immutable);
});

test("F1-04: public records expose one note per affected record and no internal legacy wording in note", () => {
  const component = readFileSync(new URL("../components/HistoricalDateLabel.jsx", import.meta.url), "utf8");
  const page = readFileSync(new URL("../pages/FrontierRecord.jsx", import.meta.url), "utf8");
  const methodology = readFileSync(new URL("../pages/Methodology.jsx", import.meta.url), "utf8");
  assert.match(component, /id="historical-date-note"/);
  assert.match(component, /href=\{`#\$\{noteId\}`\}/);
  assert.match(component, /noteId = "historical-date-note"/);
  assert.match(component, /to="\/methodology\/#historical-dates"/);
  assert.match(page, /<HistoricalDateNote history=\{getAssessmentHistory\(record\)\}/);
  assert.match(page, /<HistoricalDateLabel assessment=\{a\}/);
  assert.match(methodology, /id="historical-dates"/);
  assert.doesNotMatch(component, /date uncertain \(legacy\)/);
  const trajectories = readFileSync(new URL("../pages/EvidenceTrajectories.jsx", import.meta.url), "utf8");
  assert.match(trajectories, /noteId="et-historical-date-note"/);
  assert.match(trajectories, /id="et-historical-date-note"/);
  assert.match(trajectories, /publicAssessmentDate\(point.assessment\)/);
  assert.match(page, /<VerificationMatrix record=\{record\}/);
  assert.match(page, /<WarrantPanel current=\{current\} record=\{record\}/);
});

test("F1-04: derived date semantics remain unchanged after presentation projection", () => {
  for (const id of ["FR-AI-0002", "FR-AM-0002", "FR-BT-0001", "FR-QE-0004"]) {
    const record = ALL_RECORDS.find(r => r.id === id);
    const history = getAssessmentHistory(record);
    assert.equal(getStateEnteredDate(record), "date uncertain (legacy)");
    assert.equal(publicDateFromHistory(getStateEnteredDate(record), history), "Recorded as 15 Jan 2024");
    assert.equal(record.claim.openedDate, "2024-01-15");
    assert.equal(record.assessments[0].date, "2024-01-15");
    assert.equal(history.at(-1).date, record.assessments.at(-1).date);
  }
});
