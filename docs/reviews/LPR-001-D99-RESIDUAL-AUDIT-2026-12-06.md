# LPR-001-D99 — FR-AM-0005 bounded residual-discrepancy audit

**Audit date:** 6 December 2026  
**Canonical baseline:** `main` at merge `71d326f53e4dce2dbe3de293cc5ccf5132c49902` (PR #321); previous attribution repair PR #317, merge `697092220b5c97e9f2764ba498975b875cb86f37`.  
**Disposition:** **CONDITIONAL / NOT ELIGIBLE FOR PROVENANCE CLOSURE**. This receipt records findings only; it does not close D99, authorise an implementation, or claim a fresh LPR review.  
**Boundary:** assess only the five historical D67/D99 attribution/representation discrepancies and the two D67 non-discrepant entries against the repaired `main` record, relevant retained review receipts, and corrected record/mutation sources. No evidence admission, no claim-wide scientific reassessment, no existing assessment rewrite.

## Controlling primary documents

1. Canonical `src/data/records/FR-AM-0005.js` at the baseline above.
2. `docs/reviews/LPR-001-D67-FR-AM-0005-2026-10-31.json` — explicit seven-instance statuses; 5 discrepancies, 1 enriched and 1 verified.
3. `docs/reviews/LPR-001-D99-ATTRIBUTION-REPAIR-PROPOSAL-2026-12-06.md` — later D99 source-correction limits (PR #317).
4. `src/data/recordProvenanceD99.test.js` and `src/data/historicalCheckpointTestSupport.js` — executed regression and frozen checkpoint preservation.
5. PR #320, `review/am0005-in001-vector-scope-20261206`, contains `docs/reviews/FR-AM-0005-IN001-VECTOR-ALIGNMENT-SCOPE-2026-12-06.md`; the documentation file is **not present on canonical main** at audit time.
6. Primary publication identities: Nature CSH retraction DOI `10.1038/s41586-022-05294-9`, Nature lutetium-hydride retraction DOI `10.1038/s41586-023-06774-2`; Guo et al. DOI `10.1007/s11433-023-2201-9`; **Kumar et al.**, ACS Omega DOI `10.1021/acsomega.3c06096`; Nature Physics editorial DOI `10.1038/s41567-023-02225-x`; Ko et al. DOI `10.1038/s41586-024-08525-3`; Song arXiv `2510.01273v2`; Semenok arXiv `2605.29985v2`. Author attribution verified against ACS primary publication first-author list (Kapil Kumar, followed by Navneet Kumar Karn).

## Instance-by-instance residual check

| Instance | D67 / D99 issue | Present position | Disposition |
|---|---|---|---|
| IN-001 | Vector overstated proven manipulation across both retracted Nature papers | PR #321 M-025 replaced vector with `contesting--both-claims-retracted-data-integrity-and-provenance-concerns`; both source notices and qualified description retained | **Substantive repair confirmed**; mutation's referenced scope document absent from `main` (issue R2) |
| IN-002 | Unrelated Guo paper and generic Nature entry in source array | PR #317 M-024 now links Guo/Li/Jia LK-99 sample study, Kumar et al. ACS Omega experiment, Nature synthesis, with sample-specific caveats | **Primary-source repair confirmed, residual R1**: `sourceReference` still says `Karn et al. (2023)` although its corresponding ACS source citation correctly says `Kumar et al.` |
| IN-003 | Already enriched with hydride publication links during D67 | H3S/LaH10 DOI/publisher locators remain present, below-room-temperature bounded interpretation retained | **Previously enriched; no new discrepancy identified in this bounded audit** |
| IN-004 | Unattributed general Nature Physics commentary; risk of pretending an official three-signature journal policy | Source now identifies `Party like it’s LK-99` editorial by DOI and explicitly disclaims any binding policy | **Substantive repair confirmed**; editorial's limited role preserved |
| IN-005 | Untraceable landscape synthesis, risk of double-counting | Source array now explicitly inherits two IN-001 retraction notices and two IN-002 primary experiments; no extra replication or new instance implied | **Substantive repair confirmed**; R1's incorrect IN-002 `sourceReference` should be corrected at source rather than duplicating fixes here |
| IN-006 | Generic or missing Ko/SLAC/Song sources and obsolete PNAS roadmap in title | Exact Ko DOI, SLAC release, Song arXiv version and dates present; title drops roadmap; no single-team-to-independent-replication inflation | **Substantive repair confirmed** |
| IN-007 | Previously verified during D67 | DPG abstract and Semenok v2 remain one related research packet with alloy-precursor/synthesis-equivalence constraint, not direct exact-method falsification | **Previously verified; no new discrepancy identified in this bounded audit** |

## Residual closure blockers

**R1 — active sourceReference inconsistency, IN-002.** The canonical record says:

`Guo, Li and Jia (2023), LK-99-like sample tests; Karn et al. (2023), independent LK-99 negative replication; Nature (2023) synthesis`

The actual first-listed author of DOI `10.1021/acsomega.3c06096` is **Kapil Kumar**. The same record's structured source citation says **Kumar et al.**, correctly. Correct only the stale `sourceReference` name (Karn → Kumar). If implemented, record precise prior/current text in append-only mutation and add a regression assertion. Do not change experiment interpretation or source ordering. Publication identity: https://pubs.acs.org/doi/10.1021/acsomega.3c06096 .

**R2 — mutation receipt documentation not preserved on canonical main.** M-025's `note` points to:

`docs/reviews/FR-AM-0005-IN001-VECTOR-ALIGNMENT-SCOPE-2026-12-06.md (scope PR #320)`

That file exists on the still-open draft **PR #320** branch, but a direct canonical `main` file fetch returns **404**. Close this provenance-documentation gap by promoting the exact receipt text to canonical `main` through a properly reviewed documentation PR, or providing another canonical, immutable and accessible locator with approval. Do **not** merge an unrelated review PR automatically to satisfy the reference. M-025 need not be altered if the original path becomes canonical.

## Other historical limits — not D99 repair blockers

- Historical AS-001 and AS-002 contain outdated statements (including broad misconduct/replication counts/now-rejected fixed-signature rule); later assessments and reading guidance expressly supersede these. An append-only history preserves them as history; this bounded D99 audit does not silently rewrite assessments or assert that every historical sentence is currently authoritative.
- An unverified original D22 source ledger is not retrospectively claimed recovered; the later attribution repairs are newly verified substitutions.
- Song-versus-Semenok synthesis-equivalence remains a separately scoped scientific-method question, not a missing D99 source attribution or evidence admission.
- The original PR #317's M-024 annotation still describes the correction as a proposal/pending and names `Guo/Karn`; retained historical mutation text should not be quietly rewritten. Prospective clarifications, if deemed necessary, belong in a separately receipted editorial action.

## Constraints and closure sequence

1. Resolve R1 and R2 with bounded, independent-reviewed, operator-authorised changes; preserve exact prior strings and frozen historical checkpoint semantics.
2. Recheck all seven rows, source links, mutation semantics, corpus validators, unit/structural tests, build output, and the MCP projection. Verify any resulting live mutation or source presentation after deployment.
3. Only after independent acceptance of this residual audit and evidence of both fixes should a separate governed D99 closure disposition be proposed. Current `provenanceReviewId: LPR-001-D99`, `provenanceOutcome: discrepancies_found`, `provenanceRepairStatus: pending` must remain as is meanwhile.
4. Closing the earlier D99 discrepancies, if ultimately warranted, should use `discrepancies_corrected/completed`, not `verified/not_required`, because D99 originally found corrections necessary. Do not present closure as a new seven-instance LPR run.

**Decision:** Five originally identified discrepancies are substantially repaired; IN-003 and IN-007 remain bounded and traceable; two operational/attribution residuals R1 and R2 remain. **D99 NOT YET CLOSED.**
