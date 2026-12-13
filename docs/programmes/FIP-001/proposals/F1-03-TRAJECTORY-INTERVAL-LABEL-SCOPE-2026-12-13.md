# F1-03 — Bounded public trajectory interval-label design scope

**Prepared:** 13 December 2026  
**Authority:** Operator requested "scope it" following acceptance and merge of the F1-03 evidence-only investigation, [PR #351](https://github.com/StuKeg1/faultline-observatory-site/pull/351). **Design / scope only**. No code, public release, assessment edit or merge authority.  
**Baseline:** `main@24ae9d3c2c7a0bc10ec32495347fe2b789c544d0`  
**Source finding:** [F1-03 investigation](../reviews/F1-03-ASSESSMENT-GAP-LABEL-2026-12-13.md).

## Problem and evidence boundary

`src/pages/PublicRecord.jsx` computes `widestGap` from adjacent historical assessment dates and renders `NN-month assessment gap`. It is *not* a current unreviewed-evidence metric or time elapsed since the last assessment. The label can be misunderstood as a present failure of monitoring. Calendar-month boundary subtraction is also distinct from completed elapsed months.

For FR-AI-0007, stored AS-001 `2024-01-15` → AS-002 `2026-08-01` yields 31 calendar-month boundaries, while later AS-003/AS-004/AS-005 exist. The [2026-10-19 legacy-date classification](../../../reviews/LEGACY-DATE-CLASSIFICATION-INCREMENT-1-2026-10-19.json) classifies FR-AI-0007 AS-001's 2024 literal as *unknown* issuance provenance. That review is evidence for **date uncertainty**, not automatic authority to alter all legacy assessment displays. This proposal does **not** adopt the 31 months as a verified historical delay.

## Proposed bounded implementation (subject to separate operator authorisation)

**In scope:** `/public-record/` trajectory preview's single largest historical between-assessment interval annotation and associated accessibility text, narrowly scoped supporting projection and tests. Preserve chronological assessment points and record selection.

1. **Terminology and placement.** Change the bare SVG phrase `NN-month assessment gap` to a concise chart cue such as **"Longest recorded interval"**. Put full explanatory text *outside* the 360×124 SVG (or in an accessible SVG description plus readable adjacent text), rather than forcing a long sentence into the plot. Full label: **"Longest interval between recorded assessments"**, with endpoint assessment IDs/dates when both dates are supportable. Explicitly state **"Historical interval; not time since the latest assessment or a measure of unreviewed evidence."** No use of "overdue", "unassessed evidence" or "months since last review".
2. **Provenance-sensitive number.** Separate the selected pair (`fromAssessmentId`, `toAssessmentId`, stored `fromDate`, `toDate`) from its *displayability*. For a pair with a documented `precision: unknown` overlay or an explicit **record/assessment-specific** legacy-date classification marked unknown, **do not show the numeric month count as a verified duration**. Show, for example: **"Historical interval; starting assessment date uncertain (legacy)"**, naming the actual affected AS and providing a link to the existing date-provenance explanation where available. A stored value may remain positioned in the inherited historical chart as an archival index; the new copy must not claim that it establishes time elapsed.
3. **No global inference.** Unknown provenance must be established by an exact assessment ID and a governed source/sidecar lookup, not solely by the year 2024, the presence of `AS-001` or a general regex. For FR-AI-0007 AS-001, the October classification is source-backed but not currently a LAD-001 live overlay; design review must explicitly choose a **display-only, exact-ID qualification** before coding. Do **not** silently add an assessment date overlay or change historical effective dates. If provenance is unresolved in another case, fail closed by omitting/qualifying a number *only when the scoped authority covers that exact case*.
4. **Semantics preserved.** Keep the existing `selectTrajectoryPreview` featured-record algorithm, valid-event checks, axes and stage positions, exact historic AS entries and IDs, mutation history, record-specific current assessment, `recordLegibility` evidence-gap meaning and MCP full/summary unchanged. If no interval exceeds zero calendar-month boundaries, omit the annotation and do not manufacture one.
5. **Source architecture.** Move interval selection / qualification into a small pure helper near `publicRecordPreview.js` so the JSX renderer consumes a deterministic result. The helper should receive a scoped provenance qualification map rather than loading an entire historical audit JSON into the client. No new canonical record field or dependency required.

## Acceptance tests (must be added before merge)

| Case | Expected outcome |
|---|---|
| Historical [2024-01-15, 2026-08-01, 2026-09-05, 2026-10-03, 2026-10-10] | Adjacent AS-001→AS-002 chosen as largest **stored-date interval**, while later assessments remain visibly present. |
| Same dates, FR-AI-0007 AS-001 classified unknown | "Date uncertain (legacy)" cue; **no unqualified 31-month historical-duration statement**. |
| Valid, explicitly qualified endpoints | Show `NN calendar-month boundaries` or unambiguous calendar-month wording and endpoint IDs/dates; not "NN months since latest review". |
| Two or more equal maximum intervals | Deterministic earliest-pair tie break, not unstable JSX iteration. |
| Zero or one valid assessment, invalid/missing dates, reverse-date sequence | No invented interval; appropriately omitted/qualified annotation. |
| Newer assessment appended | Historical maximum interpretation remains historical, and latest assessment remains visible without inflating the maximum. |
| Chosen featured record changes | Label and qualification derive from that record; no hardcoded global FR-AI-0007 warning. |
| Render and accessibility | SVG label fits 360×124 across desktop/mobile; complete reader explanation available to sighted and assistive technology users; no misleading duplicate aria text. |
| Isolation | Canonical assessments, evidence instances, mutations, FCIF, MCP and non-`/public-record/` pages unchanged. |

Tests should assert exact source qualification and the omission of an unqualified numeric duration. Keep the distinction between a *historical calendar-month interval* and the separately governed unclosed evidence/assessment correspondence metric. Review screenshot(s) at compact and wide widths.

## Verification / release gates

- **Before implementation:** operator chooses exact F1-03 scope, including whether to expose FR-AI-0007's already-classified unknown AS-001 as a display-only qualification; explicit authorisation to implement is separate.
- **Before merge:** independent review of the proposed label and historical date provenance; unit/render tests and full CI; diff confirms no scientific, FCIF, MCP or source-date edits. Record decision in `DECISIONS.md` before merger.
- **After merge:** same-build production `/public-record/` visible and accessible-text checks, with deployment SHA when available; preserve any unverified deployment caveat.

## Excluded

No reassessment, re-dating, historical evidence admission, change to issue date, new scientific method, global LAD-001 migration, archive rewriting, new analytics instrumentation, redesign of all charts, altered record choice, or implied public promotion of a stored-date calculation as a validated elapsed-time measurement.

**Proposed disposition:** **DESIGN READY FOR REVIEW; IMPLEMENTATION NOT YET AUTHORISED.** A request to scope the work is not a request to merge or deploy it.
