import { useMemo } from "react";
import { Link } from "react-router-dom";
import PageMeta from "../components/PageMeta.jsx";
import SiteFooter from "../components/SiteFooter.jsx";
import StateBadge from "../components/StateBadge.jsx";
import AssessmentHistoryStrip from "../components/AssessmentHistoryStrip.jsx";
import { ALL_RECORDS, PROGRAMMES } from "../data/corpus.js";
import {
  getCorpusSummary,
  getCurrentAssessment,
  getLatestDevelopments,
  getMutationSummaryLabel,
  getRecordUrl,
  getVerificationStageLabel,
} from "../data/derive.js";
import { getRecordUpdatedDate } from "../data/recordDirectory.js";
import { VS_STAGES } from "../data/trajectoryVisuals.js";
import {
  getHistoricalAssessmentInterval,
  getProgrammeUrl,
  selectProgrammePreview,
  selectRecordsPreview,
  selectTrajectoryPreview,
  TRAJECTORY_DATE_QUALIFICATIONS,
} from "./publicRecordPreview.js";
import { publicAssessmentDate } from "../data/historicalDatePresentation.js";
import { getHistoricalEffectiveDate } from "../data/verificationStageReviews.js";
import "./PublicRecord.css";

const LENSES = [
  {
    eyebrow: "Programme",
    title: "How is the Observatory organised?",
    description: `The Public Record spans ${PROGRAMMES.length} programmes, each organised around a distinct field of claims.`,
    to: "/programmes/",
    action: "Browse by Programme",
  },
  {
    eyebrow: "Evidence Trajectories",
    title: "How has the evidence changed?",
    description: "Follow changes in institutional assessment across the complete landscape of tracked claims.",
    to: "/evidence-trajectories/",
    action: "Open Evidence Trajectories",
  },
  {
    eyebrow: "Records Directory",
    title: "What does the Observatory preserve?",
    description: "Even when a tracked claim collapses, its public record remains individually addressable.",
    to: "/the-record/",
    action: "Open the Records Directory",
  },
];

const METHOD_STEPS = [
  ["Claim", "A specific public assertion becomes the unit of observation."],
  ["Evidence", "Significant evidence is added without deleting what came before."],
  ["Assessment", "The Observatory records how the evidentiary position has changed."],
  ["Memory", "The record and its history remain available after the claim resolves."],
];

function ProgrammePreview({ programmes }) {
  return (
    <div className="pr-preview pr-programme-preview" aria-label="Programme preview">
      {programmes.map((programme) => (
        <Link className="pr-programme-entry" to={getProgrammeUrl(programme)} key={programme.id}>
          <span>{programme.id}</span>
          <strong>{programme.name}</strong>
          <small>{programme.shortDescription}</small>
        </Link>
      ))}
    </div>
  );
}

const TRAJECTORY_PLOT_LEFT = 92;
const TRAJECTORY_PLOT_WIDTH = 250;
const TRAJECTORY_GAP_LABEL_Y = 8;

function TrajectoryPreview({ selection }) {
  if (!selection) {
    return <p className="pr-preview-empty">No eligible trajectory is currently available.</p>;
  }

  const { record, events } = selection;
  const first = events[0];
  const last = events.at(-1);
  const firstTime = Date.parse(first.date);
  const lastTime = Date.parse(last.date);
  const dateSpan = lastTime - firstTime;

  const point = (event) => ({
    x: dateSpan > 0
      ? TRAJECTORY_PLOT_LEFT + ((Date.parse(event.date) - firstTime) / dateSpan) * TRAJECTORY_PLOT_WIDTH
      : TRAJECTORY_PLOT_LEFT,
    y: 16 + (VS_STAGES.length - 1 - VS_STAGES.indexOf(event.verificationStage)) * 25,
  });
  const points = events.map(point);
  const isUnconfirmedEvent = event => getHistoricalEffectiveDate(record.id, event.id)?.precision === "unknown" ||
    TRAJECTORY_DATE_QUALIFICATIONS[`${record.id}:${event.id}`] === "unknown";
  const eventLabel = event => isUnconfirmedEvent(event)
    ? publicAssessmentDate({ date: "date uncertain (legacy)", recordedDate: event.date, historicalEffectiveDate: { precision: "unknown" } })
    : event.date;
  const sequence = events.map(event =>
    `${eventLabel(event)}${isUnconfirmedEvent(event) ? " (issue date unconfirmed)" : ""}: ${event.verificationStage} ${getVerificationStageLabel(event.verificationStage)}`
  );

  const historicalInterval = getHistoricalAssessmentInterval(record.id, events);
  const intervalStart = historicalInterval && events.find(
    (event) => event.id === historicalInterval.fromAssessmentId
  );
  const intervalEnd = historicalInterval && events.find(
    (event) => event.id === historicalInterval.toAssessmentId
  );
  const intervalCoordinates = historicalInterval && intervalStart && intervalEnd
    ? { x1: point(intervalStart).x, x2: point(intervalEnd).x }
    : null;
  const fromDateLabel = historicalInterval && historicalInterval.uncertainEndpoints.includes(historicalInterval.fromAssessmentId)
    ? publicAssessmentDate({ date: "date uncertain (legacy)", recordedDate: historicalInterval.fromDate, historicalEffectiveDate: { precision: "unknown" } })
    : historicalInterval?.fromDate;
  const toDateLabel = historicalInterval && historicalInterval.uncertainEndpoints.includes(historicalInterval.toAssessmentId)
    ? publicAssessmentDate({ date: "date uncertain (legacy)", recordedDate: historicalInterval.toDate, historicalEffectiveDate: { precision: "unknown" } })
    : historicalInterval?.toDate;
  const intervalExplanation = historicalInterval
    ? `Longest interval between recorded assessments: ${historicalInterval.fromAssessmentId} (${fromDateLabel}) to ${historicalInterval.toAssessmentId} (${toDateLabel}). ${historicalInterval.verifiedDuration
      ? `${historicalInterval.calendarMonths} calendar-month boundaries between recorded dates.`
      : `Duration not verified: uncertain date provenance for ${historicalInterval.uncertainEndpoints.join(", ")}.`}`
    : null;
  const intervalSummary = historicalInterval
    ? historicalInterval.verifiedDuration
      ? `Historical interval: ${historicalInterval.fromAssessmentId} → ${historicalInterval.toAssessmentId} · ${historicalInterval.calendarMonths} calendar-month boundaries.`
      : `Historical interval: ${historicalInterval.fromAssessmentId} → ${historicalInterval.toAssessmentId} · date unconfirmed; duration unverified.`
    : null;

  return (
    <div className="pr-preview pr-trajectory-preview">
      <Link className="pr-trajectory-record" to={getRecordUrl(record)}>
        <span>{record.id}</span>
        <strong>{record.claim.shortLabel}</strong>
      </Link>
      <svg
        className="pr-trajectory-graphic"
        viewBox="0 0 360 124"
        role="img"
        aria-label={`${record.id} trajectory: ${sequence.join(" to ")}${intervalExplanation ? `. ${intervalExplanation}` : ""}`}
      >
        {[...VS_STAGES].reverse().map((stage, index) => {
          const y = 16 + index * 25;
          return (
            <g key={stage}>
              <text x="76" y={y + 3} textAnchor="end">{stage}</text>
              <line x1="84" x2="350" y1={y} y2={y} aria-hidden="true" />
            </g>
          );
        })}
        <polyline
          points={points.map(({ x, y }) => `${x},${y}`).join(" ")}
          aria-hidden="true"
        />
        {points.map(({ x, y }, index) => (
          <circle key={events[index].date} cx={x} cy={y} r="4" aria-hidden="true" />
        ))}
        {intervalCoordinates && (
          <g className="pr-trajectory-gap" aria-hidden="true">
            <line x1={intervalCoordinates.x1} x2={intervalCoordinates.x2} y1={TRAJECTORY_GAP_LABEL_Y} y2={TRAJECTORY_GAP_LABEL_Y} />
            <line x1={intervalCoordinates.x1} x2={intervalCoordinates.x1} y1={TRAJECTORY_GAP_LABEL_Y - 3} y2={TRAJECTORY_GAP_LABEL_Y + 3} />
            <line x1={intervalCoordinates.x2} x2={intervalCoordinates.x2} y1={TRAJECTORY_GAP_LABEL_Y - 3} y2={TRAJECTORY_GAP_LABEL_Y + 3} />
          </g>
        )}
      </svg>
      <div className="pr-trajectory-dates" aria-hidden="true">
        {isUnconfirmedEvent(first) ? <span>{eventLabel(first)} †</span> : <time dateTime={first.date}>{first.date}</time>}
        {isUnconfirmedEvent(last) ? <span>{eventLabel(last)} †</span> : <time dateTime={last.date}>{last.date}</time>}
      </div>
      {intervalSummary && (
        <p className="pr-trajectory-interval" title={intervalExplanation}>
          {intervalSummary}
          <span className="pr-trajectory-interval-note">Not time since the latest assessment.</span>
        </p>
      )}
      <p className="pr-trajectory-text">
        <span>Recorded assessment history</span>
        {events.length} assessments · latest {last.date} ({last.verificationStage})
      </p>
    </div>
  );
}

function RecordsPreview({ records }) {
  return (
    <div className="pr-preview pr-records-preview" aria-label="Recently updated records preview">
      {records.map((record) => (
        <Link className="pr-record-entry" to={getRecordUrl(record)} key={record.id}>
          <span className="pr-record-entry-id">{record.id}</span>
          <strong title={record.claim.shortLabel}>{record.claim.shortLabel}</strong>
          <span className="pr-record-entry-meta">
            <StateBadge pressureState={getCurrentAssessment(record).pressureState} />
            <time dateTime={getRecordUpdatedDate(record)}>Updated {getRecordUpdatedDate(record)}</time>
          </span>
          <AssessmentHistoryStrip record={record} compact />
        </Link>
      ))}
    </div>
  );
}

export default function PublicRecord() {
  const summary = useMemo(() => getCorpusSummary(ALL_RECORDS), []);
  const latest = useMemo(() => getLatestDevelopments(ALL_RECORDS, 4), []);
  const programmePreview = useMemo(() => selectProgrammePreview(PROGRAMMES), []);
  const trajectoryPreview = useMemo(() => selectTrajectoryPreview(ALL_RECORDS), []);
  const recordsPreview = useMemo(() => selectRecordsPreview(ALL_RECORDS), []);

  return (
    <>
      <PageMeta
        title="The Public Record"
        description="Browse the claims, programmes and evidence trajectories preserved by Faultline Observatory."
        path="/public-record/"
      />
      <main className="pr-page">
        <header className="pr-hero">
          <div className="pr-shell">
            <div className="pr-eyebrow">Faultline Observatory</div>
            <h1>The Public Record</h1>
            <p>Browse the claims, programmes and evidence trajectories preserved by the Observatory.</p>
          </div>
        </header>

        <section className="pr-section pr-shell" aria-labelledby="pr-lenses-title">
          <div className="pr-section-head">
            <div className="pr-eyebrow">Three ways to explore</div>
            <h2 id="pr-lenses-title">One record, three institutional lenses</h2>
          </div>
          <div className="pr-lenses">
            {LENSES.map((lens, index) => (
              <article className="pr-lens" key={lens.eyebrow}>
                <span className="pr-lens-eyebrow">{lens.eyebrow}</span>
                <h3>{lens.title}</h3>
                <p>{lens.description}</p>
                {index === 0 && <ProgrammePreview programmes={programmePreview} />}
                {index === 1 && <TrajectoryPreview selection={trajectoryPreview} />}
                {index === 2 && <RecordsPreview records={recordsPreview} />}
                <Link className="pr-link pr-lens-cta" to={lens.to}>{lens.action} →</Link>
              </article>
            ))}
          </div>
        </section>

        <section className="pr-snapshot" aria-label="Public Record statistics">
          <div className="pr-shell pr-snapshot-inner">
            <span className="pr-snapshot-stat">
              <span className="pr-snapshot-value">{summary.totalRecords}</span>
              <span className="pr-snapshot-label">Frontier Records</span>
            </span>
            <span className="pr-snapshot-divider" aria-hidden="true" />
            <span className="pr-snapshot-stat">
              <span className="pr-snapshot-value">{summary.programmeCount}</span>
              <span className="pr-snapshot-label">Programmes</span>
            </span>
            <span className="pr-snapshot-divider" aria-hidden="true" />
            <span className="pr-snapshot-stat">
              <span className="pr-snapshot-value">{summary.totalAssessments}</span>
              <span className="pr-snapshot-label">Assessments</span>
            </span>
            <span className="pr-snapshot-divider" aria-hidden="true" />
            <span className="pr-snapshot-stat">
              <span className="pr-snapshot-value">{summary.lastMutationDate}</span>
              <span className="pr-snapshot-label">Last updated</span>
            </span>
          </div>
        </section>

        {latest.length > 0 && (
          <section className="pr-section pr-shell" aria-labelledby="pr-latest-title">
            <div className="pr-section-head pr-section-head--split">
              <div>
                <div className="pr-eyebrow">Record movement</div>
                <h2 id="pr-latest-title">Recent movement in the Public Record</h2>
                <p>Evidence and assessment changes surfaced from the records themselves.</p>
              </div>
              <Link to="/the-record/?sort=updated" className="pr-link">View all by latest update →</Link>
            </div>
            <div className="pr-developments">
              {latest.map(({ record, mutation, mutationType }) => (
                <Link to={getRecordUrl(record)} className="pr-development" key={`${record.id}-${mutation.id}`}>
                  <span className="pr-development-date">{mutation.date}</span>
                  <span className="pr-development-id">{record.id}</span>
                  <span className="pr-development-copy">
                    {getMutationSummaryLabel(mutationType, mutation)}
                    <span className="pr-development-view">View record →</span>
                  </span>
                  <StateBadge pressureState={getCurrentAssessment(record).pressureState} />
                </Link>
              ))}
            </div>
          </section>
        )}

        <section className="pr-section pr-section--method" aria-labelledby="pr-method-title">
          <div className="pr-shell">
            <div className="pr-section-head pr-section-head--split">
              <div>
                <div className="pr-eyebrow">Institutional memory</div>
                <h2 id="pr-method-title">How the Evidence Works</h2>
              </div>
              <Link to="/methodology/" className="pr-link">Read the methodology →</Link>
            </div>
            <div className="pr-method-grid">
              {METHOD_STEPS.map(([title, description], index) => (
                <div className="pr-method-step" key={title}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
