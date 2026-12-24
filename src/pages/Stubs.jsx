import { Link } from "react-router-dom";
import { useMemo } from "react";
import SiteFooter from "../components/SiteFooter.jsx";
import PageMeta from "../components/PageMeta.jsx";
import { PROGRAMMES, ALL_RECORDS } from "../data/corpus.js";
import { getProgrammeStats } from "../data/derive.js";
import "./Institutional.css";

// ─── SHARED TEMPLATE ─────────────────────────────────────────
function InstitutionalPage({ eyebrow, title, children }) {
  return (
    <>
      <div className="inst-page">
        <header className="inst-header">
          <div className="inst-header-inner">
            {eyebrow && <div className="inst-eyebrow">{eyebrow}</div>}
            <h1 className="inst-title">{title}</h1>
          </div>
        </header>
        <main className="inst-body">
          <div className="inst-body-inner">
            {children}
          </div>
        </main>
      </div>
      <SiteFooter />
    </>
  );
}

// ─── PROGRAMMES INDEX ─────────────────────────────────────────
export function Programmes() {
  const progStats = useMemo(
    () => Object.fromEntries(PROGRAMMES.map((p) => [p.id, getProgrammeStats(ALL_RECORDS, p.id)])),
    []
  );
  return (
    <InstitutionalPage eyebrow="Faultline Observatory" title="Programmes">
      <PageMeta
        title="Programmes"
        description="Four observation programmes tracking frontier claims in Quantum Engineering, Artificial Intelligence, Advanced Materials, Physics & Energy, and Biotechnology & Life Sciences."
        path="/programmes/"
      />
      <p className="inst-intro">
        Programmes show how the Observatory organises related claims into durable domains of
        observation. Each programme brings its records, shared questions and longer-form
        interpretation into one institutional view.
      </p>
      <div className="inst-prog-list">
        {PROGRAMMES.map((prog) => {
          const stats = progStats[prog.id];
          const isEmpty = stats.total === 0;
          return (
            <Link
              key={prog.id}
              to={`/programmes/${prog.id.toLowerCase()}`}
              className={`inst-prog-row ${isEmpty ? "inst-prog-row--empty" : "inst-prog-row--filled"}`}
            >
              <div className="inst-prog-row__id">{prog.id}</div>
              <div className="inst-prog-row__name">{prog.name}</div>
              <div className="inst-prog-row__desc">{prog.shortDescription}</div>
              <div className="inst-prog-row__count">
                {isEmpty ? "No published records" : `${stats.total} record${stats.total !== 1 ? "s" : ""}`}
              </div>
            </Link>
          );
        })}
      </div>
    </InstitutionalPage>
  );
}

// Methodology moved to its own file, src/pages/Methodology.jsx, as of this
// release — it outgrew a single term/def-row treatment (Pressure State card
// grid, architecture index, Evidence Review pipeline). See App.jsx for the
// updated import/routing.

// ─── HOW TO READ A FRONTIER RECORD ───────────────────────────

const HOW_TO_READ_SECTIONS = [
  {
    heading: "What is a Frontier Record?",
    body: `A Frontier Record is a permanent, structured observation of a scientific or technology claim — from the moment it was made through every significant development in the evidence since. It is not a summary. It is not a verdict. It is the record of what has been claimed, what evidence has tested it, how the assessment has changed, and what remains unresolved. Assessment history and the Mutation Log are append-only. Other record fields may be corrected through governed amendments, with the changes recorded.`,
  },
  {
    heading: "The claim",
    body: `Every record begins with a precisely stated claim — the specific assertion under observation. Claims are stated as narrowly as the evidence warrants. If the scope of a claim has been narrowed since it was first made, the mutation log records when and why. Reading the claim carefully matters: two records in the same field may look similar but track subtly different assertions. The claim is the unit of observation, not the field.`,
  },
  {
    heading: "The current assessment",
    body: `The current assessment is the Observatory's most recent position on the record. It describes where the claim currently stands under accumulated evidence — not a final judgement, but a dated statement of the evidentiary situation at the time of writing. The current assessment is always the last entry in the assessment history. It is derived from the record's history; it is never stored as a standalone verdict. When reading the current assessment, note the date. Evidence may have arrived since the last assessment was written.`,
  },
  {
    heading: "Pressure States and the State Warrant",
    body: `The State Warrant is the authoritative dated explanation of the current assessment. A Pressure State describes how the claim is responding to evidence, not a universal declaration that the underlying phenomenon is possible or impossible.

Emerging — evidence is early and the claim is still taking shape.
Escalating — support or practical consequences are strengthening, while material tests remain.
Stabilising — the evidential position is becoming more bounded and durable.
Fragmenting — evidence supports parts of a claim but not the full conjunction.
Resolving — decisive tests are narrowing the remaining uncertainty.
Collapsed — the represented claim has failed its operative evidential threshold; this is not a proof that the underlying science is impossible.

Read the plain claim first, then the current State Warrant, and distinguish what the evidence supports from what is still unresolved. These are reading explanations, not replacements for the formal Methodology definitions.`,
  },
  {
    heading: "Verification stages",
    body: `Every assessment carries a verification stage — a position in the formal sequence from initial claim to independently validated result.\n\nVS-01 Assertion — the claim has been stated but not yet formally published.\nVS-02 Published — peer-reviewed publication exists.\nVS-03 Audit — independent scrutiny is underway.\nVS-04 Replication — independent groups are attempting to reproduce the result.\nVS-05 Operation — the claim is being tested in real-world conditions.\n\nA claim at VS-03 is not a failed claim. It is a claim under examination, which is precisely where frontier claims should be. The stages describe the evidentiary process, not the claim's validity. Pressure State is separate from Verification Stage. Earlier stage codes remain visible as historical entries even when subsequently corrected; a historical VS-05 does not prove that the claimed capability operated.`,
  },
  {
    heading: "Evidence and instances",
    body: `The evidence section records each significant development in the evidentiary trail — papers, independent replications, challenge results, revised baselines. Evidence entries normally carry a source, though some legacy entries do not. Each also shows its relationship to the claim. The displayed evidence labels include Supportive, Partial, Neutral and Contesting: Supportive backs a material part of the claim; Partial supports some elements but not the whole; Neutral provides context without deciding the claim; Contesting challenges a material part. A Partial label is not a numerical reliability score, and several Partial entries are not necessarily independent tests. Reading the evidence chronologically reveals how the evidential landscape has built or shifted. A claim with extensive counter-evidence is not necessarily false — it may be a claim where the mechanism is disputed while the core result holds. The evidence section shows you the character of the challenge, not just its existence.`,
  },
  {
    heading: "Mechanisms and record codes",
    body: `Mechanisms and barriers describe how a claim might work or fail: AT (Attractor) is a possible path toward meeting the claim; BN (Bottleneck) is a limiting obstacle; RM (Resistance mechanism) is a mechanism that may work against it. They are explanatory, not additional independent evidence.

IN identifies an evidence instance, AS an assessment, and M an entry in the Mutation Log. LPR refers to a legacy provenance review. PROG identifies the programme containing the record. These identifiers are for traceability; newcomers do not need to decode them to understand the current result.`,
  },
  {
    heading: "Open questions",
    body: `Open questions are specific, named uncertainties that the assessor has identified and not yet resolved. This is an unusual feature and worth understanding.\n\nMost scientific summaries report conclusions. Frontier Records also report where conclusions have not yet been reached — and why. An open question is not an editorial complaint. It is a structural observation: here is a specific thing the evidence has not yet settled.\n\nOpen questions persist across assessment cycles until explicitly closed. A question that has survived multiple assessments without resolution is significant. It means the Observatory has continued to observe the claim and reality has continued not to resolve it. That persistence is information. A record with longstanding open questions is not a weak record — it is a record of a genuinely unresolved claim.`,
  },
  {
    heading: "The mutation log",
    body: `The mutation log records changes to the record — amendments to the claim scope, additions to the evidence log, state transitions, scope narrowings. It is append-only and timestamped. Entries may summarise corrections without reproducing the complete earlier wording.\n\nThe mutation log is where the record's history becomes visible. A scope narrowing in the mutation log tells you the claim was originally broader and has been refined under evidential pressure. A state transition tells you the assessment changed and when. Reading the mutation log is reading the record's biography.`,
  },
  {
    heading: "What to pay attention to",
    body: `Do not read only the current assessment. The current assessment is a snapshot. The record is a trajectory.\n\nRead the assessment history in sequence. Notice whether the state has advanced, stalled, or been contested. Notice how long it has been since the last assessment. Notice whether new evidence has arrived since.\n\nRead the open questions. They are the Observatory's honest account of what remains unknown. A record with no open questions is not necessarily a resolved record — it may be a record where the questions have not yet been named.\n\nRead what changed in the mutation log. Scope narrowings in particular are significant: they indicate that the original claim has been revised in response to evidence, often quietly, often without announcement.\n\nThe Frontier Record was designed to preserve trajectories rather than deliver verdicts. The trajectory is the record. Read accordingly.`,
  },
];

export function HowToRead() {
  return (
    <InstitutionalPage eyebrow="Guides" title="How to Read a Frontier Record">
      <PageMeta
        title="How to Read a Frontier Record"
        description="A guide to reading Frontier Records — what each section contains, what verification stages mean, how to interpret open questions and the mutation log, and what to pay attention to."
        path="/how-to-read/"
      />
      <div className="inst-about-sections">
        {HOW_TO_READ_SECTIONS.map(({ heading, body }) => (
          <div key={heading} className="inst-about-block">
            <div className="inst-about-heading">{heading}</div>
            <p className="inst-about-body" style={{ whiteSpace: "pre-line" }}>
              {body}
            </p>
          </div>
        ))}
      </div>
    </InstitutionalPage>
  );
}

// ─── GUIDES INDEX ─────────────────────────────────────────────

const GUIDES = [
  {
    slug: "how-to-read",
    title: "How to Read a Frontier Record",
    description: "What each section of a Frontier Record contains, what verification stages mean, how to interpret open questions and the mutation log, and what to pay attention to when reading.",
  },
];

export function GuidesIndex() {
  return (
    <InstitutionalPage eyebrow="Faultline Observatory" title="Guides">
      <PageMeta
        title="Guides"
        description="Guides to reading and using Faultline Observatory — how Frontier Records are structured, what verification stages mean, and how to query the corpus with Claude Desktop."
        path="/guides/"
      />
      <p className="inst-intro">
        Reference guides for reading and working with Frontier Records.
      </p>
      <div className="inst-prog-list">
        {GUIDES.map((g) => (
          <Link
            key={g.slug}
            to={`/guides/${g.slug}`}
            className="inst-prog-row inst-prog-row--filled"
          >
            <div className="inst-prog-row__name">{g.title}</div>
            <div className="inst-prog-row__desc">{g.description}</div>
          </Link>
        ))}
      </div>
    </InstitutionalPage>
  );
}
