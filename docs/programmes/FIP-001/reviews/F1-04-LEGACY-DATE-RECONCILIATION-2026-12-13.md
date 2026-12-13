# F1-04 — Legacy baseline-date provenance: Stage 2 reconciliation

**Date:** 2026-12-13  
**Status:** INVESTIGATION COMPLETE — bounded prior acceptance retained; residual cohort scoped; no new implementation authorised.  
**Baseline:** main following PR #356 (13 December 2026).  
**Authority:** Operator instruction "execute" for F1-04 after F1-03 desktop visual confirmation.

## Original assertion and material distinction

F1-04 (15 Nov audit) asserts "20 of 32 records share the baseline date 2024-01-15, which predates the first institutional note (2026-06-10)." The original count is not a reliable, invariant count of the relevant **assessment** provenance population. Prior Stage 0 reconciled **25 stored AS-001 2024 literals**, of which **nine have public display qualifications and sixteen remain unqualified**. Record `claim.openedDate` is a different field with its own evidentiary question and must not be substituted for AS-001 issuance.

## Previously governed evidence, not work to repeat

1. [Legacy Date Classification Increment 1 — 19 Oct 2026](../../../reviews/LEGACY-DATE-CLASSIFICATION-INCREMENT-1-2026-10-19.md), with [source-by-source JSON](../../../reviews/LEGACY-DATE-CLASSIFICATION-INCREMENT-1-2026-10-19.json): the retained original HTML for 23 AS-001 cases **already** contains `ISSUED: 2024-01-15` and `RECORD OPENED: 2024-01-15`. Exactly **23 unknown; zero independently verified issuance dates; zero demonstrated converter substitutions within those 23**. This does not establish that the date was true, nor disprove an earlier conversion before the retained HTML. Do not misattribute the full 23 to the inspected converter.
2. [A02 evidence review — 15 Nov](A02-2026-11-15.md) identified a real difference between stored `assessment.date`, `claim.openedDate`, effective display `getAssessmentHistory()[].date`, `recordedDate`, and separate mutation/question dates. Some assessment text contains later-2024 events despite its January-2024 stored date; this proves that the *present content* was not all authored on that date, not the true original issue date.
3. [A02 formal operator acceptance — 17 Nov](../receipts/A02-2026-11-17-FORMAL-ACCEPTANCE.md): **four additional individually reviewed AS-001 display-only qualifications accepted** for FR-QE-0003, FR-QE-0008, FR-AI-0001 and FR-QE-0005; accepted with non-blocking editorial follow-ups, not authorisation to extend to the whole cohort. The historical blocked receipt is superseded *as status*, not erased as evidence. Its MCP parity relied partly on independently reported live protocol checks with temporary raw data not preserved in this repository; do not overclaim reproducibility.
4. [Stage 0 evidence crosswalk — 6 Dec](../AUDIT-STAGE0-EVIDENCE-CROSSWALK-2026-12-06.md): 25 stored legacy AS-001 dates, nine qualified, 16 unqualified. Stage 0 disposition preserves bounded prior A02 acceptance and directs separate examination of `openedDate`.

## Current source reconciliation at the 13 Dec baseline

The current [`src/data/verificationStageReviews.js`](../../../src/data/verificationStageReviews.js) exposes **11 historical-effective-date overlay objects**. Eight of these are **date uncertain (legacy)** AS-001 objects: FR-QE-0002, FR-AM-0003, FR-BT-0004, FR-QE-0003, FR-QE-0008, FR-AI-0001, FR-QE-0005 and FR-AI-0008. Three are the separate FR-AM-0001 AS-001–003 historical chronology objects; its AS-001 accounts for the **ninth** qualified AS-001. These 11 objects are not "11 legacy 2024 records."

Within the original 23-classified cohort, **seven** have exact-ID overlays and **sixteen** do not. The two further qualified AS-001 records outside that original 23 are FR-AI-0008 and FR-AM-0001. The legacy classification JSON and current overlay objects were directly compared by exact `recordId:assessmentId` keys, avoiding double counting.

### Sixteen residual AS-001 entries (all classified unknown 19 October, not verified issue dates)

| Programme | Remaining exact record IDs | Count |
|---|---|---:|
| Artificial intelligence | FR-AI-0002, FR-AI-0003, FR-AI-0004, FR-AI-0005, FR-AI-0006, FR-AI-0007 | 6 |
| Advanced materials | FR-AM-0002, FR-AM-0004, FR-AM-0005, FR-AM-0006 | 4 |
| Biotechnology | FR-BT-0001, FR-BT-0002, FR-BT-0003 | 3 |
| Quantum engineering | FR-QE-0004, FR-QE-0006, FR-QE-0007 | 3 |
| **Total** | Each `AS-001` | **16** |

This is a finite **candidate review queue**, not a pre-approved blanket display update.

## Distinct residuals and limits

- **AS-001 displayed issue date:** the sixteen have classified-unknown provenance but no exact-ID LAD-001 public date overlay; do not claim their stored date is verified as issued. Any public qualifier requires individual warranted implementation, tests and independent acceptance.
- **Record opening / historical state / questions:** the 23 retained originals also bear the literal `RECORD OPENED: 2024-01-15`. This does not establish true opening dates; qualifying AS-001 alone must not silently re-date `claim.openedDate`, question dates or mutation chronology. A separate field-specific review is needed.
- **Editorial A02-E01/E02:** stale preparation-era note wording on four overlays and a historical FR-QE-0003 mutation-note date reference are already acknowledged non-blocking editorial follow-ups. Do not silently rewrite past decision or mutation text.
- **F1-03 intersection:** FR-AI-0007 AS-001 is an exact-ID known-uncertain endpoint for the bounded Public Record interval-label presentation; that qualification does not itself add an LAD-001 assessment-date overlay to every public surface.
- **Production / MCP:** Source inspection and historic A02 acceptance are not equivalent to a new same-build public Pages + MCP audit. This review performed no fresh HTTP protocol parity or deployment-SHA attestation.
- **Independent review:** Current count reconciliation is based on source and historical receipts, not a new review of all 23 retained originals; avoid calling the prior investigation newly repeated.

## Proposed next bounded step, not authorised by this investigation

A small *exact-ID* display-surface impact review of the remaining sixteen, beginning with a low-risk 2–4-record subset chosen by governance, should inventory: exact source classification locator, AS-001 / openedDate / mutation / question distinction, rendered assessment history, State Warrant, cards, trajectories, institutional registers and MCP serialization. Return a proposal for **individual approval or deferral** with preservation of `recordedDate`, testable acceptance gates and no inferred replacement issuance dates. Do not implement overlays as part of F1-04 source reconciliation.

**Disposition:** F1-04 **PARTIALLY RESOLVED / BOUNDED PRIOR ACCEPTANCE PRESERVED; 16 AS-001 QUALIFICATION RESIDUALS + SEPARATE OPENED-DATE SEMANTICS**. Keep open at Stage 2 for deliberate review, rather than repeating the 23-record historical investigation or declaring all 2024 literals repaired.

**Change boundary:** Documentation-only. No canonical records, historical dates, overlays, FCIF, MCP, page renderers or scientific assessments changed.
