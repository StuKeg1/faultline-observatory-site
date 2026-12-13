import assert from "node:assert/strict";
import test from "node:test";
import { readFileSync } from "node:fs";
import {
  getHistoricalAssessmentInterval,
  getValidTrajectoryEvents,
  selectProgrammePreview,
  selectRecordsPreview,
  selectTrajectoryPreview,
} from "./publicRecordPreview.js";

function record(id, updated, { status = "open", assessments } = {}) {
  return {
    id,
    status,
    claim: { shortLabel: `${id} title`, openedDate: "2025-01-01" },
    mutationLog: updated ? [{ date: updated }] : [],
    assessments: assessments ?? [
      { date: "2025-01-01", verificationStage: "VS-01" },
      { date: updated ?? "2025-02-01", verificationStage: "VS-02" },
    ],
  };
}

test("Programme selection includes every programme in canonical order and excludes invalid entries", () => {
  const programmes = [
    { id: "PROG-QE", name: "Quantum" },
    { id: "not-public", name: "Invalid" },
    { id: "PROG-AI", name: "AI" },
    { id: "PROG-AM", name: "Materials" },
    { id: "PROG-BT", name: "Biotechnology" },
  ];
  assert.deepEqual(selectProgrammePreview(programmes).map(({ id }) => id), [
    "PROG-QE", "PROG-AI", "PROG-AM", "PROG-BT",
  ]);
});

test("trajectory selection chooses the newest eligible record", () => {
  const selected = selectTrajectoryPreview([
    record("FR-QE-0001", "2026-01-01"),
    record("FR-AI-0001", "2026-03-01"),
  ]);
  assert.equal(selected.record.id, "FR-AI-0001");
});

test("trajectory tie-breaking uses ascending record ID", () => {
  const selected = selectTrajectoryPreview([
    record("FR-QE-0002", "2026-03-01"),
    record("FR-QE-0001", "2026-03-01"),
  ]);
  assert.equal(selected.record.id, "FR-QE-0001");
});

test("trajectory events reject non-canonical stages and malformed optional data", () => {
  const malformed = record("FR-QE-0001", null, {
    assessments: [
      { date: "2025-01-01", verificationStage: "VS-01" },
      { date: "not-a-date", verificationStage: "VS-02" },
      { date: "2025-03-01", verificationStage: "VS-99" },
    ],
  });
  assert.equal(getValidTrajectoryEvents(malformed).length, 1);
  assert.equal(selectTrajectoryPreview([malformed]), null);
  assert.equal(selectTrajectoryPreview([{ id: "FR-QE-0002" }]), null);
});

test("records selection includes closed records", () => {
  const selected = selectRecordsPreview([
    record("FR-QE-0001", "2026-01-01"),
    record("FR-AM-0005", "2026-04-01", { status: "closed" }),
    record("FR-AI-0001", "2026-03-01"),
  ]);
  assert.ok(selected.some(({ id }) => id === "FR-AM-0005"));
});

test("records tie-breaking uses ascending record ID", () => {
  const selected = selectRecordsPreview([
    record("FR-QE-0002", "2026-03-01"),
    record("FR-QE-0001", "2026-03-01"),
  ]);
  assert.deepEqual(selected.map(({ id }) => id), ["FR-QE-0001", "FR-QE-0002"]);
});

const intervalEvents = (dates) => dates.map((date, index) => ({
  id: `AS-${String(index + 1).padStart(3, "0")}`,
  date,
  verificationStage: "VS-03",
}));

test("F1-03: the 31 calendar-month boundaries are a stored historical interval, not a current gap", () => {
  const events = intervalEvents(["2024-01-15", "2026-08-01", "2026-09-05", "2026-10-03", "2026-10-10"]);
  const interval = getHistoricalAssessmentInterval("FR-AI-0007", events);
  assert.equal(interval.fromAssessmentId, "AS-001");
  assert.equal(interval.toAssessmentId, "AS-002");
  assert.equal(interval.calendarMonths, 31);
  assert.equal(interval.verifiedDuration, false);
  assert.deepEqual(interval.uncertainEndpoints, ["AS-001"]);
  assert.equal(events.at(-1).date, "2026-10-10", "the later assessments remain in the history");
});

test("F1-03: no FR-AI-0007 numerical duration is verified from its legacy AS-001", () => {
  const events = intervalEvents(["2024-01-15", "2026-08-01", "2026-09-05"]);
  assert.equal(getHistoricalAssessmentInterval("FR-AI-0007", events).verifiedDuration, false);
  const independentRecord = getHistoricalAssessmentInterval("FR-QE-0001", events);
  assert.equal(independentRecord.verifiedDuration, true, "qualification is exact-record, not date-based");
  assert.equal(independentRecord.calendarMonths, 31);
});

test("F1-03: a governed unknown precision overlay also qualifies the interval", () => {
  const events = intervalEvents(["2025-01-15", "2026-08-01"]);
  events[0].historicalEffectiveDate = { precision: "unknown" };
  const interval = getHistoricalAssessmentInterval("FR-QE-0001", events);
  assert.deepEqual(interval.uncertainEndpoints, ["AS-001"]);
  assert.equal(interval.verifiedDuration, false);
});

test("F1-03: equal widest intervals choose the earliest pair, and later assessments do not imply an overdue review", () => {
  const interval = getHistoricalAssessmentInterval(
    "FR-QE-0001",
    intervalEvents(["2025-01-01", "2025-07-01", "2026-01-01", "2026-02-01"])
  );
  assert.deepEqual([interval.fromAssessmentId, interval.toAssessmentId], ["AS-001", "AS-002"]);
  assert.equal(interval.calendarMonths, 6);
});

test("F1-03: no interval for sparse, malformed, reversed or same-month dates", () => {
  assert.equal(getHistoricalAssessmentInterval("FR-QE-0001", []), null);
  assert.equal(getHistoricalAssessmentInterval("FR-QE-0001", intervalEvents(["2026-01-01"])), null);
  assert.equal(getHistoricalAssessmentInterval("FR-QE-0001", intervalEvents(["2026-03-01", "2026-02-01"])), null);
  assert.equal(getHistoricalAssessmentInterval("FR-QE-0001", intervalEvents(["2026-03-01", "2026-03-20"])), null);
  assert.equal(getHistoricalAssessmentInterval("FR-QE-0001", intervalEvents(["2026-99-99", "2026-12-01"])), null);
  assert.equal(getHistoricalAssessmentInterval("FR-QE-0001", intervalEvents(["2026-01-01", "bad"])), null);
});

test("F1-03: source rendering labels a historical interval and retains accessible explanation", () => {
  const source = readFileSync(new URL("./PublicRecord.jsx", import.meta.url), "utf8");
  assert.match(source, /getHistoricalAssessmentInterval\(record\.id, events\)/);
  assert.match(source, /Not time since the latest assessment/);
  assert.match(source, /Historical interval: /);
  assert.match(source, /aria-label=\{`\$\{record\.id\} trajectory:/);
  assert.match(source, /title=\{intervalExplanation\}/);
  assert.match(source, /Recorded assessment history/);
  assert.doesNotMatch(source, /\{sequence\.join\(" → "\)\}/);
  assert.doesNotMatch(source, /\{intervalExplanation\} Historical interval/);
  assert.match(source, /date uncertain \(legacy\)/);
  assert.doesNotMatch(source, /-month assessment gap/);
});

test("F1-03: uncertainty at the ending endpoint also blocks a verified duration", () => {
  const events = intervalEvents(["2025-01-15", "2026-08-01"]);
  events[1].historicalEffectiveDate = { precision: "unknown" };
  const interval = getHistoricalAssessmentInterval("FR-QE-0001", events);
  assert.equal(interval.verifiedDuration, false);
  assert.deepEqual(interval.uncertainEndpoints, ["AS-002"]);
});

test("F1-03: a different featured record uses its own historical interval", () => {
  const selected = selectTrajectoryPreview([
    record("FR-AI-0007", "2026-10-10", { assessments: intervalEvents(["2024-01-15", "2026-10-10"]) }),
    record("FR-QE-0001", "2026-12-12", { assessments: intervalEvents(["2026-05-01", "2026-12-12"]) }),
  ]);
  assert.equal(selected.record.id, "FR-QE-0001");
  const interval = getHistoricalAssessmentInterval(selected.record.id, selected.events);
  assert.equal(interval.calendarMonths, 7);
  assert.equal(interval.verifiedDuration, true);
});

test("F1-03 layout: compact copy stays bounded while detailed semantics remain accessible", () => {
  const jsx = readFileSync(new URL("./PublicRecord.jsx", import.meta.url), "utf8");
  const css = readFileSync(new URL("./PublicRecord.css", import.meta.url), "utf8");
  assert.match(jsx, /className="pr-trajectory-interval"/);
  assert.match(jsx, /className="pr-trajectory-interval-note"/);
  assert.match(jsx, /intervalExplanation \? `\. \$\{intervalExplanation\}` : ""/);
  assert.match(jsx, /date uncertain \(legacy\); duration unverified/);
  assert.match(css, /\.pr-trajectory-interval \{[^}]*max-width: 100%;/);
  assert.match(css, /\.pr-trajectory-interval-note \{[^}]*display: block;/);
});

test("F1-03 live layout residual: records preview cannot widen its enclosing lens", () => {
  const css = readFileSync(new URL("./PublicRecord.css", import.meta.url), "utf8");
  const entry = css.match(/\.pr-record-entry \{[^}]+\}/)?.[0] ?? "";
  const title = css.match(/\.pr-record-entry strong \{[^}]+\}/)?.[0] ?? "";
  const metadata = css.match(/\.pr-record-entry-meta \{[^}]+\}/)?.[0] ?? "";
  const timestamp = css.match(/\.pr-record-entry-meta time \{[^}]+\}/)?.[0] ?? "";
  assert.match(entry, /grid-template-columns: minmax\(0, 1fr\)/);
  assert.match(entry, /min-width: 0/);
  assert.match(title, /max-width: 100%/);
  assert.match(title, /overflow-wrap: anywhere/);
  assert.match(metadata, /grid-template-columns: minmax\(0, 1fr\)/);
  assert.doesNotMatch(metadata, /minmax\(0, 1fr\) auto/);
  assert.match(timestamp, /white-space: normal/);
  assert.match(css, /\.pr-record-entry-meta \.state-badge \{[^}]*max-width: 100%/);
});

test("Public Record directory: compact assessment summary wraps without changing shared strip behaviour", () => {
  const localCss = readFileSync(new URL("./PublicRecord.css", import.meta.url), "utf8");
  const globalCss = readFileSync(new URL("../components/AssessmentHistoryStrip.css", import.meta.url), "utf8");
  const strip = localCss.match(/\.pr-record-entry \.assessment-history-strip \{[^}]+\}/)?.[0] ?? "";
  const scopedSummary = localCss.match(/\.pr-record-entry \.assessment-history-strip \.ahs-summary,[\s\S]*?\{[^}]+\}/)?.[0] ?? "";
  assert.match(globalCss, /\.ahs-summary, \.ahs-count, \.ahs-date \{ white-space: nowrap; \}/);
  assert.match(strip, /max-width: 100%/);
  assert.match(strip, /min-width: 0/);
  assert.match(scopedSummary, /\.pr-record-entry \.assessment-history-strip \.ahs-date/);
  assert.match(scopedSummary, /white-space: normal/);
  assert.match(scopedSummary, /overflow-wrap: anywhere/);
});
