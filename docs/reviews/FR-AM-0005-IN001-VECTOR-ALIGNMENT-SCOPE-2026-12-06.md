# FR-AM-0005 IN-001 — bounded vector-alignment investigation

**Date:** 2026-12-06  
**Status:** Investigation complete; **candidate only**. No production, record, evidence admission or status change.  
**Scope:** LPR-001-D67 unresolved IN-001 discrepancy, carried into D99 after the separately merged source-attribution PR #317.  

## Evidence directly inspected

- Canonical `src/data/records/FR-AM-0005.js` at `main`, including IN-001, current assessment and mutation log.
- `docs/reviews/LPR-001-D67-FR-AM-0005-2026-10-31.json`: explicitly flags `contesting--data-manipulation-both-papers-retracted` as broader than IN-001's corrected description.
- Nature, *Retraction Note: Room-temperature superconductivity in a carbonaceous sulfur hydride* (26 Sep 2022; updated 6 Oct 2022), DOI [10.1038/s41586-022-05294-9](https://www.nature.com/articles/s41586-022-05294-9).
- Nature, *Retraction Note: Evidence of near-ambient superconductivity in a N-doped lutetium hydride* (7 Nov 2023), DOI [10.1038/s41586-023-06774-2](https://www.nature.com/articles/s41586-023-06774-2).

## Finding

**Confirmed representation discrepancy, not a new scientific evidence event.**

Current IN-001 vector: `contesting--data-manipulation-both-papers-retracted`.

The CSH retraction describes non-standard and inadequately disclosed magnetic-susceptibility background subtraction, with author disagreement. The N-doped lutetium-hydride retraction describes coauthor objections to provenance/measurements/data-processing representation and separate unresolved concerns over resistance-data reliability. Both original articles were retracted. The notices do **not**, on their own, establish a finding that both datasets were deliberately falsified or a formal misconduct judgment against both studies.

IN-001's **existing description already preserves this distinction**. Its vector instead risks presenting contested processing and data-integrity issues as an adjudicated claim of `data-manipulation` across both papers. This mismatch was independently recorded as pending by LPR-001-D67; the 6 Dec source-citation repair (PR #317) did not address it.

## Bounded proposed implementation — not yet authorised by this receipt

Replace precisely the IN-001 `vectors` array's one value:

```diff
- vectors: ["contesting--data-manipulation-both-papers-retracted"],
+ vectors: ["contesting--both-claims-retracted-data-integrity-and-provenance-concerns"],
```

**Why this label:** preserves the factual double retraction, the contesting direction and the distinct reliability/provenance issues; makes no intentional data fabrication, universal null, or adjudicated misconduct claim.

No changes proposed to the IN-001 description, sources, dates, other six instances, claim, assessment list, pressure state, verification stage, CLOSED status or historic text. This is a **metadata precision correction**, not an admissible new evidence instance or scientific assessment.

## Governance and downstream guards

1. If implementation is authorised, retain the original vector in an append-only mutation receipt (next available mutation ID at implementation time) and ensure classifier/homepage treatment fails closed or is explicitly classified as non-qualifying editorial correction.
2. Verify all vector consumers, tests, export/structured output and historical-checkpoint reconstructions; do not replace the original label in frozen historical receipts. Check for any historical prose still asserting both papers' `data manipulation` as established, but do not silently rewrite append-only assessments.
3. Apply new targeted regression assertions comparing IN-001's new vector with the unchanged description, exactly seven evidence instances, stable assessments and unresolved D99 marker.
4. After CI and separate acceptance, seek explicit operator merge authorisation. **Do not** move D99 from `discrepancies_found/pending` to `discrepancies_corrected/completed` on the strength of this prospective vector adjustment alone; perform a bounded residual-discrepancy review against all D99 findings first.
5. Preserve the unrelated Song-versus-Semenok scientific-method question as separate Normal Record Review work.

## Decision

**Investigation: completed.** Candidate vector aligned with primary notices and current narrative. **Implementation, independent acceptance and provenance closure: not undertaken.** Documentation-only PR for review; no direct modifications to the canonical record.
