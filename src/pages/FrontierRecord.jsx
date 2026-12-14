import { useState, useEffect, Fragment } from "react";
import { useParams, Link, Navigate } from "react-router-dom";
import StateBadge from "../components/StateBadge.jsx";
import RecordCitation from "../components/RecordCitation.jsx";
import SiteFooter from "../components/SiteFooter.jsx";
import PageMeta from "../components/PageMeta.jsx";
import EvidenceTrajectory from "../components/trajectory/EvidenceTrajectory.jsx";
import { MutationHighlightProvider, useMutationHighlight } from "../components/trajectory/MutationHighlightContext.jsx";
import { ALL_RECORDS } from "../data/corpus.js";
import {
  getCurrentAssessment,
  getAssessmentHistory,
  getCompactAssessmentTrajectory,
  getVerificationStages,
  getStateEnteredDate,
  getRecordMetaDescription,
} from "../data/derive.js";
import { getEvidenceBrief } from "../data/evidenceBrief.js";
import { getRecordLegibility } from "../data/recordLegibility.js";
import { assessmentChangeLabel, questionDateText, evidencePolarity, evidenceRelationships, mutationFieldLabel, recordCodeExplanations, assessmentReadingView, chronologicalReadingAssessment, evidenceReadingStatus, mutationReceiptLinks, historicalRepresentationNote } from "../data/recordReading.js";
import { getRecordReference } from "../data/recordReference.js";
import { getPressureStateExplanation } from "../data/pressureStates.js";
import { getAssessmentMutationReferenceReview } from "../data/assessmentMutationReferences.js";
import { getIssuanceStatusClarifications } from "../data/issuanceStatusClarifications.js";
import { HistoricalDateLabel, HistoricalDateNote, publicDateFromHistory } from "../components/HistoricalDateLabel.jsx";
import "./FrontierRecord.css";

const VS_STAGES = ["VS-01", "VS-02", "VS-03", "VS-04", "VS-05"];

function IssuanceStatusNote({ clarification }) {
  if (!clarification) return null;
  return <p className="reading-note" role="note"><strong>Post-issuance clarification ({clarification.reviewDate}):</strong> {clarification.text} <a href={`https://github.com/StuKeg1/faultline-observatory-site/commit/${clarification.mergeCommit}`} target="_blank" rel="noreferrer">Merge receipt</a>.</p>;
}

function RecordCodeKey({ text }) {
  const explanations = recordCodeExplanations(text);
  return explanations.length ? <p className="reading-note">{explanations.join(" ")}</p> : null;
}

function OriginalAssessmentWording({ assessment, reading }) {
  if (!reading.changed) return null;
  return <div className="assessment-editorial-rendering">
    <p className="reading-note">Editorial rendering for clarity; the assessment is unchanged.</p>
    <details><summary>Original recorded wording</summary><p>{assessment.summary}</p>{assessment.assessorNote && <p>{assessment.assessorNote}</p>}</details>
  </div>;
}

function HistoricalRepresentationNote({ record, assessment }) {
  const note = historicalRepresentationNote(record, assessment);
  if (!note) return null;
  return <p className="reading-note" role="note">
    <strong>Later source clarification:</strong> {note.text}{" "}
    <a href={`#evidence-${note.instanceId}`}>Corrected evidence {note.instanceId}</a>.{" "}
    <a href="#s-mutations">Mutation log ({note.mutationId})</a>.
  </p>;
}

function StageProvenanceMarker() {
  return (
    <sup className="stage-provenance-ref">
      <a
        href="#stage-provenance-documentation"
        aria-label="Stage provenance documentation availability note"
      >
        <span aria-hidden="true">*</span>
      </a>
    </sup>
  );
}

// ─── WARRANT PANEL ───────────────────────────────────────────
// Driven entirely by getCurrentAssessment(record) and
// getStateEnteredDate(record). No schema additions.
// Substantive assessment first; source and process notes remain separate.
//
// State-entry and latest-assessment dates are distinct. An unchanged
// Pressure State does not imply the whole assessment was reaffirmed:
// its reasoning or Verification Stage may have changed.
function WarrantPanel({ current, record }) {
  const issuanceClarification = getIssuanceStatusClarifications(record).find(item => item.assessmentId === current.id);
  const enteredDate = getStateEnteredDate(record);
  const reading = assessmentReadingView(record, current);
  return (
    <div className="warrant-panel" aria-label="State warrant">
      <div className="wp-row">
        <span className="wp-label">Current state</span>
        <span className="wp-value wp-state">
          <StateBadge pressureState={current.pressureState} />
          <span className="wp-vs-code">{current.verificationStageChallenge ? "Currently recorded: " : ""}{current.verificationStage}</span>
          {current.verificationStageChallenge && <a href="#stage-challenge">Assignment under review</a>}
        </span>
      </div>
      {current.verificationStageChallenge && (
        <div className="wp-row wp-row-provenance" id="stage-challenge" tabIndex={-1}>
          <span className="wp-label">Stage review</span>
          <span className="wp-value">{current.verificationStage} is currently recorded. Its assignment is under review; no replacement decision has been recorded.
            <details><summary>Original stage-review notice</summary><p>{current.verificationStageChallenge.notice}</p></details>
          </span>
        </div>
      )}
      <div className="wp-row wp-row-rationale">
        <span className="wp-label">Current assessment</span>
        <span className="wp-value">{reading.summary}</span>
      </div>
      {current.assessorNote && (
        <div className="wp-row">
          <span className="wp-label">Assessment context</span>
          <span className="wp-value">{reading.assessorNote}
          </span>
        </div>
      )}
      <IssuanceStatusNote clarification={issuanceClarification} />
      <OriginalAssessmentWording assessment={current} reading={reading} />
      <RecordCodeKey text={JSON.stringify(record)} />
        <div className="wp-row">
          <span className="wp-label">State entered</span>
          <span className="wp-value"><HistoricalDateLabel date={enteredDate} history={getAssessmentHistory(record)} /></span>
        </div>
      <div className="wp-row">
        <span className="wp-label">Latest assessment</span>
        <span className="wp-value">{current.date}</span>
      </div>
      {current.provenanceNote && (
        <div className="wp-row wp-row-provenance">
          <span className="wp-label">Assessment provenance</span>
          <span className="wp-value">{current.provenanceNote}</span>
        </div>
      )}
      {current.verificationStageProvenance && (
        <div className="wp-row wp-row-provenance">
          <span className="wp-label">Stage provenance</span>
          <span className="wp-value">
            {current.verificationStageProvenance.disposition === "historically-unverified"
              ? `Stored ${current.verificationStageProvenance.storedStage}; historically unverified after legacy review.`
              : `Ratified ${current.verificationStageProvenance.effectiveStage}; stored historical code ${current.verificationStageProvenance.storedStage} preserved.`}
            <StageProvenanceMarker />
          </span>
        </div>
      )}
      {record.reconstruction?.provenanceNote && (
        <div className="wp-row wp-row-provenance">
          <span className="wp-label">Record provenance</span>
          <span className="wp-value">{record.reconstruction.provenanceNote}</span>
        </div>
      )}
    </div>
  );
}

function RecordAssessmentHistory({ trajectory, record }) {

  const hasMovement = trajectory.steps.length > 1;
  const isReaffirmed = trajectory.currentStateEnteredDate !== trajectory.currentAssessmentDate;
  const isStableReassessment = !hasMovement && isReaffirmed;

  return (
    <div className="assessment-trajectory" aria-label="Assessment history">
      <span className="assessment-trajectory-label">Assessment history</span>
      <div className="assessment-trajectory-steps">
        {isStableReassessment && (
          <>
            <StateBadge pressureState={trajectory.steps[0].pressureState} />
            <span className="assessment-trajectory-current">
              Pressure State unchanged · latest assessment {trajectory.currentAssessmentDate}
            </span>
          </>
        )}
        {!isStableReassessment && trajectory.steps.map((step, index) => (
          <Fragment key={`${step.pressureState}-${step.enteredDate}`}>
            {index > 0 && <span className="assessment-trajectory-arrow" aria-hidden="true">→</span>}
            <span className="assessment-trajectory-step">
              <StateBadge pressureState={step.pressureState} />
              <span className="assessment-trajectory-date">
                {index === trajectory.steps.length - 1 && isReaffirmed ? "entered " : ""}<HistoricalDateLabel date={step.enteredDate} history={getAssessmentHistory(record)} />
              </span>
            </span>
          </Fragment>
        ))}
        {hasMovement && (
          <span className="assessment-trajectory-current">
            current assessment · {trajectory.currentAssessmentDate}
          </span>
        )}
        {!hasMovement && !isReaffirmed && (
          <span className="assessment-trajectory-current">initial and current assessment</span>
        )}
      </div>
    </div>
  );
}

function WhereRecordStands({ legibility }) {
  const { current, evidenceSinceAssessment, questions } = legibility;
  return (
    <section className="record-stands" aria-labelledby="record-stands-title">
      <div className="record-stands-header">
        <h2 id="record-stands-title">Where the record stands</h2>
        <span className="record-stands-date">Assessed {current.date}</span>
      </div>
      <div className="record-stands-assessment">
        <span className="record-stands-label">Current assessment</span>
        <StateBadge pressureState={current.pressureState} />
      </div>
      <div className={`record-evidence-gap${evidenceSinceAssessment.length ? " record-evidence-gap--open" : ""}`}>
        <span className="record-stands-label">Evidence since assessment</span>
        <p>{evidenceSinceAssessment.length
          ? `${evidenceSinceAssessment.length} evidence ${evidenceSinceAssessment.length === 1 ? "instance has" : "instances have"} been admitted since this assessment. No reassessment has been issued yet.`
          : "No evidence has been admitted since this assessment."}</p>
      </div>
      {questions.length > 0 && (
        <div className="record-questions-on-record">
          <span className="record-stands-label">Questions on record</span>
          <a href="#s-open-questions">View {questions.length} retained {questions.length === 1 ? "question" : "questions"} →</a>
          <p>Retained questions may have been narrowed or reframed by the current assessment.</p>
        </div>
      )}
    </section>
  );
}

// ─── EXPERIMENTAL ANNOTATIONS ────────────────────────────────
// Pilot render (2026-07). Renders record.experimentalAnnotations if present;
// renders nothing for the other records in the corpus, which do not have
// this field. Deliberately separate from WarrantPanel's assessment
// rationale — this is a distinct, explicitly experimental observation
// genre, not an assessment finding. No schema dependency beyond the
// optional array itself; safe to delete this component and its call site
// with no effect on any other record if the pilot does not prove useful.
function ExperimentalAnnotations({ record }) {
  const annotations = record.experimentalAnnotations ?? [];
  if (annotations.length === 0) return null;
  return (
    <div className="experimental-annotations" aria-label="Experimental observations">
      {annotations.map((a, i) => (
        <div key={i} className="experimental-annotation">
          <div className="ea-header">
            <span className="ea-label">{a.label}</span>
            <span className="ea-date">{a.date}</span>
          </div>
          <p className="ea-text">{a.text}</p>
        </div>
      ))}
    </div>
  );
}

// ─── VERIFICATION MATRIX ────────────────────────────────────
function VerificationMatrix({ record }) {
 
  const stages = getVerificationStages(record);

  // Verification stages are record positions, not another assessment
  // trajectory. Keep the governed stage codes unchanged, but make the
  // display wording explicit where the bare label could be read as a
  // real-world publication event.
  const displayStageLabel = (vsCode, label) =>
    vsCode === "VS-02" ? "Published evidence" : label;

  return (
    <div>
      <div className="verification-matrix" role="list" aria-label="Verification positions recorded in assessments">
        {stages.map(({ vsCode, label, date, status }) => {
          const stageClass = status === "current" ? "current" : status === "reached" ? "reached" : "";
          const stageLabel = displayStageLabel(vsCode, label);
          return (
            <div key={vsCode} className={`vm-stage ${stageClass}`} role="listitem"
              aria-label={`${vsCode} ${stageLabel}: ${status}${date ? `, ${status === "current" ? "current from" : "first recorded"} ${publicDateFromHistory(date, getAssessmentHistory(record))}${date === "date uncertain (legacy)" ? ", date unconfirmed" : ""}` : ""}`}
              aria-current={status === "current" ? "true" : undefined}>
              <div className="vm-indicator" aria-hidden="true" />
              <div className="vm-stage-code" title={`Verification Stage ${vsCode.slice(3)}`}>{vsCode}</div>
              <div className="vm-stage-name">{stageLabel}</div>
              <div className="vm-stage-date">
                {status === "current" ? <><span>Current from</span> <HistoricalDateLabel date={date} history={getAssessmentHistory(record)} /> — present</> :
                  status === "reached" ? <><span>First recorded</span> <HistoricalDateLabel date={date} history={getAssessmentHistory(record)} /></> : "—"}
              </div>
            </div>
          );
        })}
      </div>
      <div className="vm-legend" aria-label="Matrix legend">
        <span><span className="dot dot-reached" aria-hidden="true" /> Stage first recorded</span>
        <span><span className="dot dot-current" aria-hidden="true" /> Current verification position</span>
        <span><span className="dot dot-pending" aria-hidden="true" /> Not yet recorded</span>
      </div>
    </div>
  );
}

// ─── RECORD LINEAGE TIMELINE ────────────────────────────────
// Compare both axes in the governed display history. A held Pressure State
// must not label a Verification Stage change as "no change".
function RecordLineage({ record }) {
  const issuanceClarifications = getIssuanceStatusClarifications(record);
  const history = getAssessmentHistory(record).map(a => chronologicalReadingAssessment(record, a));
  const lastIndex = history.length - 1;
  return (
    <div className="timeline" role="list">
      {history.map((a, i) => {
        const isFirst = i === 0;
        const isLast = i === lastIndex;
        const previous = history[i - 1];
        const reading = assessmentReadingView(record, a);
        const hasChange = previous && (previous.pressureState !== a.pressureState || previous.verificationStage !== a.verificationStage);
        const dotClass = isFirst ? "major" : isLast ? "current" : "";
        const eventLabel = `${assessmentChangeLabel(previous, a)} — `;
        return (
          <div key={a.id} id={`assessment-${a.id}`} tabIndex={-1} className="timeline-entry" role="listitem">
            <div className="tl-date"><HistoricalDateLabel assessment={a} /></div>
            <div className={`tl-dot ${dotClass}`} aria-hidden="true" />
            <div className="tl-content">
              <div className={`tl-event${!isFirst && !hasChange ? " tl-event-reaffirmed" : ""}`}>
                <span className="assessment-entry-id">{a.id} · </span>
                {eventLabel}
                <StateBadge pressureState={a.pressureState} />
              </div>
              <div className="tl-detail">{reading.summary}</div>
               <HistoricalRepresentationNote record={record} assessment={a} />
              {a.assessorNote && (
                <div className="tl-assessor-note">{reading.assessorNote}</div>
              )}
              <IssuanceStatusNote clarification={issuanceClarifications.find(item => item.assessmentId === a.id)} />
              <OriginalAssessmentWording assessment={a} reading={reading} />
              {a.verificationStageProvenance && (
                <div className="tl-assessor-note">
                  {record.id === "FR-AI-0008" && a.id === "AS-001"
                    ? `Originally stored: ${a.verificationStageProvenance.storedStage}. A later review assigned ${a.verificationStageProvenance.effectiveStage} to this initial assessment. This retrospective annotation is not a stage transition on its uncertain original date. The later VS-05 stage challenge was resolved by AS-005 (2026-12-05), which assigns VS-04; see the current State Warrant.`
                    : a.verificationStageProvenance.disposition === "historically-unverified"
                    ? `${a.id} stage: ${a.verificationStageProvenance.storedStage} preserved — historically unverified`
                    : `${a.id} stage: ${a.verificationStageProvenance.effectiveStage} after ratified review (stored code ${a.verificationStageProvenance.storedStage} preserved)`}
                  .<StageProvenanceMarker />
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}

// ─── MUTATION LOG ────────────────────────────────────────────
// Cross-highlighted with EvidenceTrajectory's chart ticks via
// MutationHighlightContext where that provider is present (FR-QE-0001
// today — see the record-body wrap below). useMutationHighlight() is
// optional-chained so this table renders and behaves exactly as before
// for every other record, where no provider wraps it.
function MutationLog({ record }) {
  const highlight = useMutationHighlight();
  const issuanceClarifications = getIssuanceStatusClarifications(record);
  return (
    <div className="mutation-table-scroll" ref={highlight?.tableRef}>
      <table className="mutation-table" aria-label="Record mutations">
        <thead>
          <tr>
            <th>Mutation</th>
            <th>Date</th>
            <th>Field</th>
            <th>Prior value</th>
            <th>Current value</th>
          </tr>
        </thead>
        <tbody>
          {record.mutationLog.map((m) => {
            const isActive = highlight?.activeMutationId === m.id;
            const referenceReview = getAssessmentMutationReferenceReview(record, m);
            return (
              <tr
                key={m.id}
                data-mutation-id={m.id}
                className={isActive ? "mutation-row--active" : undefined}
                onMouseEnter={() => highlight?.hoverMutation(m.id)}
                onMouseLeave={() => highlight?.hoverMutation(null)}
                onClick={() => highlight?.pinFromRow(m.id)}
              >
                <td className="mut-id">{m.id}</td>
                <td>{m.date}</td>
                <td className="mut-field">{mutationFieldLabel(m.field)}<small className="reading-note">{m.field}</small></td>
                <td className="mut-from">{m.from}</td>
                <td className="mut-to">{m.to}
                  {m.note && <details className="mutation-explanation"><summary>What this update recorded <span className="sr-only">for {m.id}</span></summary><p>{m.note}</p><IssuanceStatusNote clarification={issuanceClarifications.find(item => item.mutationId === m.id)} />{mutationReceiptLinks(m).map(receipt => <a key={receipt.path} href={receipt.href} target="_blank" rel="noreferrer">View correction receipt (fields, prior wording and source basis) ↗</a>)}</details>}
                  {referenceReview && (
                    <small className="reading-note">
                      {referenceReview.disposition === "linked"
                        ? <>Reviewed reference: <a href={`#assessment-${referenceReview.assessmentId}`}>{referenceReview.assessmentId}</a>. Original entry preserved.</>
                        : "No surviving assessment linked. This entry predates the reconstruction; the original assessment was lost."}
                      {" "}Reference reviewed {referenceReview.reviewDate}.
                    </small>
                  )}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

// ─── EVIDENCE SOURCES ────────────────────────────────────────
// RELEASE-019 fix: rendered from record.instances[] — the corpus's actual
// evidentiary field — instead of record.evidence[], which existed on only
// one record in the entire corpus (FR-QE-0001) and left every other record
// page throwing on render. instances[] has no citation/weight; it has
// qualifiedEvent/description/vectors/date. Polarity (supportive/contesting/
// neutral/partial) is read from the prefix of vectors[0] and mapped onto
// the existing ev-weight badge classes for visual continuity. Full
// descriptions are available through native disclosures; vectors are unchanged.

function getPolarityBadgeClass(polarity) {
  const map = {
    supportive: "primary",
    contesting: "counter",
    partial: "partial",
  };
  return map[polarity] ?? "";
}

/**
 * Evidence sources are collapsed by default, as before, but the collapse is
 * now native <details>/<summary> rather than React state. The entries are
 * therefore always present in the served HTML — readable by a crawler and
 * expandable by a reader with JavaScript disabled — while the visible
 * behaviour for everyone else is unchanged. The open/closed label swap moves
 * to CSS on [open] for the same reason.
 */
function EvidenceSources({ record }) {
  const instances = record.instances ?? [];
  const showFullS4Content = record.id === "FR-QE-0001";
  return (
    <details className="evidence-sources">
      <summary className="evidence-toggle-bar">
        <span>{instances.length} logged {instances.length === 1 ? "entry" : "entries"}</span>
        <span className="evidence-toggle-label" data-state="collapsed">Show sources ↓</span>
        <span className="evidence-toggle-label" data-state="expanded">Hide ↑</span>
      </summary>
      <p className="narrative-context evidence-reading-key">Logged entries are reports on record, not counts of independent studies or patients. Several entries can concern the same underlying evidence. Supportive and Contesting describe an entry’s relation to the claim. Partial indicates limited or mixed bearing; read the details for limitations or legacy status. These labels are not study-quality ratings.</p>
      {(
        <div className="evidence-list" id="evidence-entries" role="list" tabIndex={-1}>
          {instances.map((inst) => {
            const polarity = evidencePolarity(inst);
            const relationships = evidenceRelationships(record, inst);
            return (
              <div key={inst.id} id={`evidence-${inst.id}`} className="evidence-entry" role="listitem" tabIndex={-1}>
                <span className="ev-code">
                  {inst.id}{inst.sourceId ? ` ← ${inst.sourceId}` : ""}
                </span>
                <div className="ev-citation">
                  <span className="ev-title">{inst.qualifiedEvent}</span>
                  {evidenceReadingStatus(record, inst) && <p className="reading-note evidence-status">{evidenceReadingStatus(record, inst)}</p>}
                  {relationships.map(({ targetId, text }) => <p className="evidence-relationship" key={targetId}>{text} <a href={`#evidence-${targetId}`}>View {targetId}</a></p>)}
                  {showFullS4Content && inst.description && (
                    <span className="ev-description">{inst.description}</span>
                  )}
                  {!showFullS4Content && inst.description && <details className="evidence-description"><summary>Read evidence details and limits <span className="sr-only">for {inst.id}</span></summary><p>{inst.description}</p></details>}
                  {inst.sources?.length > 0 ? (
                    <span className="ev-structured-sources" aria-label={`${inst.sources.length} structured source${inst.sources.length === 1 ? "" : "s"}`}>
                      {inst.sources.map((source, index) => {
                        const href = source.url || (source.doi ? `https://doi.org/${source.doi}` : null);
                        return (
                          <span key={`${inst.id}-source-${index}`} className="ev-structured-source">
                            <span className="ev-source-index">{index + 1}.</span>{" "}
                            {href ? <a href={href} target="_blank" rel="noreferrer">{source.citation}</a> : source.citation}
                            {source.doi && <span className="ev-source-meta"> DOI {source.doi}</span>}
                            {source.locator && <span className="ev-source-meta"> · {source.locator}</span>}
                            {source.quote && <q className="ev-source-quote">{source.quote}</q>}
                          </span>
                        );
                      })}
                    </span>
                  ) : inst.sourceReference && (
                    <span className="ev-source-reference">{inst.sourceReference}</span>
                  )}
                </div>
                <span className={`ev-weight ${getPolarityBadgeClass(polarity.key)}`}>
                  {polarity.label}
                </span>
              </div>
            );
          })}
        </div>
      )}
    </details>
  );
}

// ─── RENDER-PILOT-001 CONCLUSION ─────────────────────────────
// The scoped pilot has concluded. Existing canonical mechanisms,
// lineage.items and openQuestions now render wherever present; a fixed ID
// gate would conceal the corpus's largest realised-but-unseen asset. These
// sections document a record's causal and historical account. The State
// Warrant, derived from the latest assessment, remains the authoritative
// current judgement when older narrative wording is later narrowed,
// reframed or superseded. See docs/reviews/RENDER-PILOT-001-CONTENT-RESTORATION.md.
function getNarrativeAvailability(record) {
  return {
    hasMechanisms: (record.mechanisms?.length ?? 0) > 0,
    hasClaimLineage: (record.lineage?.items?.length ?? 0) > 0,
    hasOpenQuestions: (record.openQuestions?.length ?? 0) > 0,
  };
}

// ─── MECHANISMS ──────────────────────────────────────────────
// ADR-00X. Renders record.mechanisms[] — Resistance Mechanisms, Bottlenecks,
// Attractors, Collapse Mechanisms — the causal account behind a pressure
// state. Previously entirely unrendered; the public page asserted a state
// (e.g. RESOLVING, FRAGMENTING) without exposing why. Type labels/classes
// are a first-pass plain-language gloss only — ADR-00X explicitly left
// terminology treatment to implementation; revisit if the pilot review
// finds the FCIF codes still read as jargon.
const MECH_TYPE_LABELS = {
  "RESISTANCE MECHANISM": "Resistance Mechanism",
  "BOTTLENECK": "Bottleneck",
  "ATTRACTOR": "Attractor",
  "COLLAPSE MECHANISM": "Collapse Mechanism",
};
const MECH_TYPE_CLASS = {
  "RESISTANCE MECHANISM": "mech-resistance",
  "BOTTLENECK": "mech-bottleneck",
  "ATTRACTOR": "mech-attractor",
  "COLLAPSE MECHANISM": "mech-collapse",
};

function Mechanisms({ record }) {
  const mechanisms = record.mechanisms ?? [];
  if (mechanisms.length === 0) return null;
  return (
    <div className="mechanisms-list" role="list" aria-label="Record mechanisms">
      {mechanisms.map((m) => (
        <div key={m.id} className="mechanism-entry" role="listitem">
          <div className="mech-header">
            <span className={`mech-type-badge ${MECH_TYPE_CLASS[m.type] ?? ""}`}>
              {MECH_TYPE_LABELS[m.type] ?? m.type}
            </span>
            <span className="mech-id">{m.id}</span>
          </div>
          {m.type === "ATTRACTOR" && <p className="reading-note">A recorded possible resolution path, not automatically a sufficient test for closing the claim.</p>}
          <p className="mech-description">{m.description}</p>
        </div>
      ))}
    </div>
  );
}

// ─── CLAIM LINEAGE (NARRATIVE) ───────────────────────────────
// ADR-00Z. Renders record.lineage.items[] — the schema's actual narrative
// trajectory, era by era, in the assessor's own prose. Distinct from the
// "Assessment History" section below, which is derived from assessments[]
// (a state-change log) and, prior to this pilot, was the section labeled
// "Record Lineage" corpus-wide despite not sourcing lineage.items at all
// — see RN-00X Finding RN-02. That relabeling is applied here only for
// pilot records (see getSections below); every other record keeps its
// current "Record Lineage — Chronological" label and assessment-derived
// content completely unchanged until a corpus-wide decision is made.
function ClaimLineage({ record }) {
  const items = record.lineage?.items ?? [];
  if (items.length === 0) return null;
  return (
    <div className="claim-lineage-list" role="list" aria-label="Claim lineage narrative">
      {items.map((item, i) => (
        <div key={i} className="claim-lineage-entry" role="listitem">
          <div className="cl-year">{item.year}</div>
          <div className="cl-text">{item.text}</div>
        </div>
      ))}
    </div>
  );
}

// ─── OPEN QUESTIONS ──────────────────────────────────────────
// ADR-00Y. Renders record.openQuestions[] — closes the documentation/
// implementation divergence named in RN-00X Finding RN-01: the public
// How to Read a Frontier Record guide already instructs readers to "read
// the open questions," but no record page has ever rendered them. This
// is the first.
function OpenQuestions({ record }) {
  const questions = record.openQuestions ?? [];
  if (questions.length === 0) return null;
  return (
    <div className="open-questions-list" role="list" aria-label="Questions on record">
      {questions.map((q) => (
        <div key={q.id} className="open-question-entry" role="listitem">
          <span className="oq-id">{q.id}</span>
          <div className="oq-body">
            <p className="oq-text">{q.question}</p>
            <span className="oq-date">{questionDateText(q)}</span>
          </div>
        </div>
      ))}
    </div>
  );
}

// ─── EVIDENCE BRIEF — BOUNDED PROTOTYPE ─────────────────────
// A small orientation projection for the five records judged Compatible in
// RENDER-PILOT-001. It is deliberately derived at render time: no duplicate
// prose, assessment, evidence classification, or canonical field is created.
// The complete record and State Warrant retain authority.
function EvidenceBrief({ brief }) {
  if (!brief) return null;
  const state = brief.current.pressureState.toUpperCase();
  return (
    <aside className="evidence-brief" aria-labelledby="evidence-brief-title" data-evidence-brief-prototype="compatible">
      <h2 id="evidence-brief-title">{brief.whatChanged || brief.assessmentChange ? "In brief" : "Read this record"}</h2>
      <p className="evidence-brief-context">
        {brief.whatChanged || brief.assessmentChange
          ? "The State Warrant is the authoritative assessment."
          : "A guide to the record’s sections. The State Warrant gives the current assessment."}
      </p>
      {brief.newcomerFinding && (
        <div className="evidence-brief-newcomer" aria-label="What the evidence establishes">
          <h3>What the evidence establishes</h3>
          <p><strong>Supported:</strong> {brief.newcomerFinding.supported}</p>
          <p><strong>Not yet established:</strong> {brief.newcomerFinding.uncertain}</p>
          <p><strong>Why this state:</strong> {brief.newcomerFinding.why}</p>
          {brief.newcomerFinding.statusNote && <p><strong>Record status:</strong> {brief.newcomerFinding.statusNote}</p>}
          <p className="evidence-brief-editorial-note">Reading aid derived from the current assessment; the State Warrant remains authoritative.</p>
        </div>
      )}
      {brief.assessmentChange && (
        <div>
          <h3>Latest assessment change</h3>
          <p><time dateTime={brief.assessmentChange.date}>{brief.assessmentChange.date}</time> · {brief.assessmentChange.finding} {brief.assessmentChange.consequence}</p>
          <p><a href="#s-assessment-history">View assessment history</a></p>
        </div>
      )}
      {brief.whatChanged && (
        <div>
          <h3>What changed?</h3>
          <p><time dateTime={brief.whatChanged.date}>{brief.whatChanged.date}</time> · {brief.whatChanged.finding} {brief.whatChanged.consequence}</p>
          <p><a href={`#evidence-${brief.whatChanged.evidenceId}`}>{brief.whatChanged.evidenceLabel}</a></p>
        </div>
      )}
      <nav className="evidence-brief-grid" aria-label="Record sections">
        <a href="#s-warrant"><strong>Current assessment →</strong><span>{state} · assessed {brief.current.date}</span></a>
        <a href="#evidence-entries"><strong>Evidence and sources →</strong><span>{brief.evidenceCount} logged {brief.evidenceCount === 1 ? "entry" : "entries"}</span></a>
        {brief.attractorCount > 0 && <a href="#s-mechanisms"><strong>Mechanisms and barriers →</strong><span>Barriers and possible ways forward</span></a>}
        {brief.questionCount > 0 && <a href="#s-open-questions"><strong>Questions on record →</strong><span>{brief.questionCount} retained {brief.questionCount === 1 ? "question" : "questions"}</span></a>}
      </nav>
    </aside>
  );
}

// ─── RELATED RECORDS ─────────────────────────────────────────
function RelatedRecords({ lineage }) {
  if (!lineage.relatedRecords || lineage.relatedRecords.length === 0) return null;
  return (
    <div className="related-grid" role="list">
      {lineage.relatedRecords.map((rel) => (
        <Link key={rel.id} to={`/the-record/${rel.id.toLowerCase()}/`} className="related-card" role="listitem">
          <div className="rc-id">{rel.id}</div>
          <div className="rc-title">{rel.note.split(" — ")[0]}</div>
          <div className="rc-rel">{rel.relationship} — {rel.note}</div>
        </Link>
      ))}
    </div>
  );
}

// ─── SCROLLSPY TABS ──────────────────────────────────────────
// Assessment History always derives from assessments[]. Claim Lineage is
// the distinct historical narrative in lineage.items[]. The latter three
// sections appear only when their canonical fields exist, so a future record
// with a deliberately absent field does not receive an empty shell.
function getSections(record) {
  const { hasMechanisms, hasClaimLineage, hasOpenQuestions } = getNarrativeAvailability(record);
  const hasRelated = record.lineage?.relatedRecords?.length > 0;
  return [
    { id: "s-matrix",             label: "Verification Matrix" },
    { id: "s-warrant",            label: "State Warrant" },
    ...(hasMechanisms ? [{ id: "s-mechanisms", label: "Mechanisms and barriers" }] : []),
    { id: "s-assessment-history", label: "Assessment History" },
    ...(hasClaimLineage ? [{ id: "s-claim-lineage", label: "Claim Lineage" }] : []),
    ...(hasOpenQuestions ? [{ id: "s-open-questions", label: "Questions on record" }] : []),
    { id: "s-mutations",          label: "Mutation Log" },
    { id: "s-evidence",           label: "Evidence Sources" },
    ...(hasRelated ? [{ id: "s-related", label: "Related Records" }] : []),
  ];
}

function RecordTabs({ sections, activeSection }) {
  function scrollTo(id) {
    const el = document.getElementById(id);
    if (el) {
      const offset = el.getBoundingClientRect().top + window.scrollY - 100;
      window.scrollTo({ top: offset, behavior: "smooth" });
    }
  }
  return (
    <nav className="record-tabs" role="tablist" aria-label="Record sections">
      {sections.map((s) => (
        <button
          key={s.id}
          className={`record-tab${activeSection === s.id ? " active" : ""}`}
          role="tab"
          aria-selected={activeSection === s.id}
          onClick={() => scrollTo(s.id)}
        >
          {s.label}
        </button>
      ))}
    </nav>
  );
}

// ─── MAIN PAGE ───────────────────────────────────────────────
export default function FrontierRecord() {
  const { recordId } = useParams();
  const record = ALL_RECORDS.find(
    (r) => r.id.toLowerCase() === recordId?.toLowerCase()
  );

  const [activeSection, setActiveSection] = useState("s-matrix");

  // Scrollspy — guards on `record` since this hook runs before the
  // not-found early return below; sections are computed per-record
  // (RENDER-PILOT-001), so this can no longer read a module-level list.
  useEffect(() => {
    if (!record) return;
    const sections = getSections(record);
    const offset = 44 + 44 + 24; // nav + tabs + buffer
    function onScroll() {
      let current = sections[0].id;
      for (const s of sections) {
        const el = document.getElementById(s.id);
        if (el && el.getBoundingClientRect().top < offset) current = s.id;
      }
      setActiveSection(current);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [record]);

  if (!record) return <Navigate to="/the-record" replace />;

  const current = getCurrentAssessment(record);
  const recordReference = getRecordReference(record);
  const url = `/the-record/${record.id.toLowerCase()}/`;
  const sections = getSections(record);
  const evidenceBrief = getEvidenceBrief(record);
  const legibility = getRecordLegibility(record);
  const { hasMechanisms, hasClaimLineage, hasOpenQuestions } = getNarrativeAvailability(record);
  const assessmentTrajectory = record.assessments.length > 1
    ? getCompactAssessmentTrajectory(record)
    : null;
  const hasStageProvenance = getAssessmentHistory(record).some(
    (assessment) => assessment.verificationStageProvenance,
  );
  // Cross-highlight between EvidenceTrajectory's ticks and MutationLog's
  // rows only exists where EvidenceTrajectory itself renders (see
  // record-body below) — Fragment elsewhere is a true no-op, not an
  // empty provider, so every other record's page is byte-for-byte
  // unchanged.
  const MutationHighlightWrapper = record.id === "FR-QE-0001" ? MutationHighlightProvider : Fragment;

  return (
    <>
      <PageMeta
        title={`${record.claim.shortLabel} — ${record.id}`}
        description={getRecordMetaDescription(record)}
        path={url}
      />
      <div className="frontier-record-page">
        {/* Record header */}
        <header id="record-header">
          <div className="record-breadcrumb">
            <Link to="/">← Observatory</Link>
            <span> › </span>
            <Link to="/the-record">The Record</Link>
            <span> › </span>
            <span className="bc-current">{record.id}</span>
          </div>

          <div className="record-passport">
            <div className="rp-main">
              <div className="rp-id-block">
                <Link
                  to={`/programmes/${record.programme.toLowerCase()}`}
                  className="rp-programme rp-programme-link"
                >
                  {record.programme}
                </Link>
                <div className="rp-record-identity">
                  <div className="rp-record-id">{record.id}</div>
                </div>
              </div>
              <h1 className="rp-title">{record.claim.shortLabel}</h1>
              <p className="rp-definition">{record.claim.statement}</p>
              {/* RELEASE-021: replaces the dark record-state-band. Same status
                  info (state, VS code, since-date) in one compact line instead
                  of a separate full-bleed dark section; full rationale now
                  appears exactly once, in the State Warrant section below,
                  instead of being duplicated here as well. */}
              <div className="rp-status-row" role="status" aria-label="Current record state">
                <StateBadge pressureState={current.pressureState} />
                <span className="rp-status-vs">{current.verificationStageChallenge ? "Currently recorded: " : ""}{current.verificationStage}</span>
                {current.verificationStageChallenge && <a href="#stage-challenge">Assignment under review</a>}
                <span className="rp-status-sep">·</span>
                <span className="rp-status-since">Assessed {current.date}</span>
                {current.provenanceNote && (
                  <span className="rp-status-provenance">S4 reconstruction · not reaffirmed by realignment</span>
                )}
              </div>
              <p className="rp-state-explanation">
                {getPressureStateExplanation(current.pressureState)}{" "}
                <a href="/methodology/#pressure-states">State definitions</a>
              </p>
              <WhereRecordStands legibility={legibility} />
              {assessmentTrajectory && <RecordAssessmentHistory trajectory={assessmentTrajectory} record={record} />}
            </div>
            <aside className="rp-meta-panel" aria-label="Record metadata">
              {record.claim.subject && (
                <div className="rp-meta-row">
                  <span className="rp-status-label">Claim Subject</span>
                  <span className="rp-status-value">{record.claim.subject}</span>
                </div>
              )}
              {record.claim.claimClass && (
                <div className="rp-meta-row">
                  <span className="rp-status-label">Claim Class</span>
                  <span className="rp-status-value">{record.claim.claimClass}</span>
                </div>
              )}
              {record.reconstruction?.effectiveCreationDate && (
                <div className="rp-meta-row">
                  <span className="rp-status-label">Effective Reconstruction</span>
                  <span className="rp-status-value">{record.reconstruction.effectiveCreationDate} · S4</span>
                </div>
              )}
              <div className="rp-meta-row">
                <span className="rp-status-label">Last updated</span>
                <span className="rp-status-value">{recordReference.updateDate ?? "—"}{recordReference.latestMutationId ? ` · ${recordReference.latestMutationId}` : ""}</span>
              </div>
              <div className="rp-update-description">
                <ul aria-label="Updates recorded on this date">
                  {recordReference.updateLabels.map((label) => <li key={label}>{label}</li>)}
                </ul>
                <a href="#s-mutations">View change log</a>
              </div>
              <div className="rp-meta-row">
                <span className="rp-status-label">Status</span>
                <span className="rp-status-value" style={{ textTransform: "capitalize" }}>{record.status}</span>
              </div>
              <Link
                to={`/evidence-trajectories/?record=${record.id}`}
                className="rp-trajectory-link"
              >
                View this record in Evidence Trajectories
              </Link>
              <a className="rp-cite-link" href="#cite-this-record">Cite this record</a>
            </aside>
          </div>

          <RecordTabs sections={sections} activeSection={activeSection} />
        </header>

        {/* Record body */}
        <MutationHighlightWrapper>
        <div id="record-body">

          <EvidenceBrief brief={evidenceBrief} />

          <section className="record-section-inner" id="s-matrix">
            <div className="rs-header">Verification Matrix</div>
            <p className="vm-context">Verification position derived from the record’s assessments; dates show when Faultline first recorded each stage.</p>
            <VerificationMatrix record={record} />
          </section>

          <section className="record-section-inner" id="s-warrant">
            <div className="rs-header">State Warrant</div>
            <WarrantPanel current={current} record={record} />
            <ExperimentalAnnotations record={record} />
          </section>


          {/* Evidence Trajectories — Prototype 001. Scoped to FR-QE-0001
              only, the corpus's designated multi-assessment/transition
              test record (per CLAUDE.md). Renders assessments[] as a
              static SVG trajectory — a rendering projection derived from
              the canonical corpus (see src/data/deriveTrajectory.js),
              never a second data model. Not wired into the scrollspy tab
              list; this is a vertical-slice prototype, not a corpus-wide
              feature. */}
          {record.id === "FR-QE-0001" && (
            <section className="record-section-inner" id="s-trajectory">
              <div className="rs-header">Evidence Trajectory</div>
              <EvidenceTrajectory record={record} />
            </section>
          )}

          {hasMechanisms && (
            <section className="record-section-inner" id="s-mechanisms">
              <div className="rs-header">Mechanisms and barriers</div>
              <p className="narrative-context">How the claim could hold, what obstructs it, and possible ways forward. The State Warrant above remains the authoritative current assessment.</p>
              <Mechanisms record={record} />
            </section>
          )}

          <section className="record-section-inner" id="s-assessment-history">
            <div className="rs-header">Assessment History</div>
            {record.id === "FR-AI-0008" && <p className="narrative-context">History labels compare stages originally stored at each assessment. Retrospective reviews are shown separately.</p>}
            {record.assessments.some((a, i) => i > 0 && a.date === record.assessments[i - 1].date) && <p className="narrative-context">Assessments on the same date follow their assessment ID order. An evidence-basis correction and a review of new evidence can be separate events.</p>}
            <RecordLineage record={record} />
            <HistoricalDateNote history={getAssessmentHistory(record)} />
          </section>

          {hasClaimLineage && (
            <section className="record-section-inner" id="s-claim-lineage">
              <div className="rs-header">Claim Lineage</div>
              <p className="narrative-context">Historical narrative recorded for this claim. It does not override the current State Warrant.</p>
              <ClaimLineage record={record} />
            </section>
          )}

          {hasOpenQuestions && (
            <section className="record-section-inner" id="s-open-questions" tabIndex={-1}>
              <div className="rs-header">Questions on record</div>
              <p className="narrative-context">Questions retained in this record. The current State Warrant may have narrowed or reframed them. Recorded dates refer to question history, not necessarily the age of the current wording; known revision dates are shown separately.</p>
              <OpenQuestions record={record} />
            </section>
          )}

          <section className="record-section-inner" id="s-mutations">
            <div className="rs-header">Mutation Log</div>
            <MutationLog record={record} />
          </section>

          <section className="record-section-inner" id="s-evidence">
            <div className="rs-header">Evidence Sources</div>
            <EvidenceSources record={record} />
          </section>

          {record.lineage?.relatedRecords?.length > 0 && (
            <section className="record-section-inner" id="s-related">
              <div className="rs-header">Related Records</div>
              <RelatedRecords lineage={record.lineage} />
            </section>
          )}

          <section className="record-section-inner record-citation-zone" id="cite-this-record" aria-label="Citation tools">
            <RecordCitation key={record.id} record={record} />
          </section>

        </div>
        </MutationHighlightWrapper>
        {hasStageProvenance && (
          <aside
            id="stage-provenance-documentation"
            className="stage-provenance-disclosure"
            role="note"
            tabIndex="-1"
          >
            <span aria-hidden="true">* </span>
            The underlying review and ratification documentation is not currently published on this website. It is available through the Observatory’s{" "}
            <Link to="/documentation-requests/">documented request process</Link>.
          </aside>
        )}
      </div>
      <SiteFooter />
    </>
  );
}
