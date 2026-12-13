# F1-03 — Historical assessment-gap label: bounded Stage 2 investigation

**Date:** 13 December 2026  
**Workstream:** WS-02 / Stage 2  
**Baseline:** `main@e740b6cf208b11f525c622bd815e5cc651bd1a92`  
**Disposition:** Historical interval arithmetic **source-supported**, but label **potentially misleading and date-provenance qualified**. Current same-build live instance **not verified**. No implementation authorised.

## Audit allegation

The 15 November audit F1-03 says the `/public-record/` page showed `FR-AI-0007` with a “31-month assessment gap” despite four assessments, latest 3 October 2026. The argument assumes the phrase describes elapsed time **since the current assessment** or absence of newer assessments. This interpretation needs to be tested against the implemented definition. Stage 0 allocated F1-03 to source/receipt investigation; no prior F1-03 accepted repair identified.

## Source reconstruction

1. [`src/pages/PublicRecord.jsx`](../../../src/pages/PublicRecord.jsx) `TrajectoryPreview` obtains the canonical historical events; it loops through **adjacent assessment events** (`for (let i = 1; i < events.length; i++)`) and finds `widestGap`. The label reads `${widestGap.months}-month assessment gap`; `monthsBetween()` computes whole *calendar-month boundary* difference, not elapsed exact months. This is the **longest historical interval between consecutive assessments**, not the time since the latest assessment, not the number of missing assessments, and not an unclosed evidence-to-assessment obligation.
2. [`src/pages/publicRecordPreview.js`](../../../src/pages/publicRecordPreview.js) `getValidTrajectoryEvents` obtains `getAssessmentHistory(record)`, retaining date/stage-valid entries. `selectTrajectoryPreview` selects the eligible record with the newest **latest assessment date** (with record-ID tie break). The featured record is dynamic; the original 15 November `FR-AI-0007` example need not be the current featured record.
3. [`src/data/records/FR-AI-0007.js`](../../../src/data/records/FR-AI-0007.js) contains AS-001 `2024-01-15`, AS-002 `2026-08-01`, AS-003 `2026-09-05`, AS-004 `2026-10-03`, and AS-005 `2026-10-10` in the current canonical source. **January 2024 to August 2026 = 31 calendar-month boundaries**; the later assessments do not invalidate a *historical maximum-interval* calculation. The auditor's “four” was true of the cited earlier observed version but is not the current canonical count.
4. Critically, [Legacy Date Classification Increment 1](../../../reviews/LEGACY-DATE-CLASSIFICATION-INCREMENT-1-2026-10-19.json) classifies `FR-AI-0007 / AS-001 / 2024-01-15` as **unknown**, with storage origin `retained_html_literal`; the classification explicitly says that the retained literal does not prove the actual assessment issuance date. Consequently the computed 31-month interval is **arithmetically correct from stored literals**, but cannot be represented as a verified historical delay without the independent legacy-date resolution (F1-04 / F3-01). Never silently replace, infer, or redate AS-001.

## Public observation boundary

The public `/public-record/` retrieval consulted on 13 December 2026 was labelled **crawled two weeks earlier**, displaying a historical four-assessment FR-AI-0007 directory card and now featuring FR-AM-0001 in the trajectory preview. It is not a deployment-SHA-pinned same-build check and does not prove which gap label the current live browser actually displays. Separately, the F1-02 live HTML screenshot was specific to `/programmes/`; it is **not** live F1-03 evidence.

## Disposition and proposed bounded response

**F1-03: AUDITOR'S IMPLIED ARITHMETIC DEFECT NOT CONFIRMED. READER-LABEL SEMANTICS GAP PLAUSIBLE; LEGACY DATE UNCERTAINTY MATERIAL.**

- A maximum *historical assessment-to-assessment* interval is intentionally computed. The presence of more recent assessments does not make that historical value false.
- The bare words “31-month assessment gap” can nevertheless imply a current unattended interval or unclosed review obligation; on FR-AI-0007, its longest interval begins at an **uncertain legacy AS-001 date**. Separate from this presentational problem, an evidence-to-assessment correspondence metric has a different governed definition.
- **Optional, separately authorised repair candidate:** rename the on-plot annotation to convey that it is the *largest historical interval between recorded assessments*, provide the relevant two dates, and suppress or qualify the numeric duration when either endpoint is explicitly date-uncertain. Preserve the underlying assessment history and correction receipts, no global reinterpretation of monitoring gaps. Check accessible text and fit in the SVG.
- **Verification gate:** write deterministic tests covering consecutive-date selection, historical-versus-current distinction, record-feature selection and uncertain AS-001 provenance; inspect deployed `/public-record/` source and page rendering against the same commit before any implementation acceptance.

This investigation is documentation-only. **No source code, page copy, FCIF, scientific assessments, evidence admissions, dates, or MCP projections changed**. A distinct operator decision is required for implementation, review and merge.
