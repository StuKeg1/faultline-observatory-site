# F1-04 — Four-record legacy AS-001 display-surface review scope

**Prepared:** 13 December 2026  
**Status:** SOURCE-SCOPED, REVIEW-ONLY — no display overlay authorised or implemented  
**Trigger:** Operator `execute` following [F1-04 reconciliation PR #357](https://github.com/StuKeg1/faultline-observatory-site/pull/357) acceptance/merge.  
**Source baseline:** repository main after PR #357. Earlier control: [A02 formal acceptance](../receipts/A02-2026-11-17-FORMAL-ACCEPTANCE.md), [19 October legacy classification](../../../reviews/LEGACY-DATE-CLASSIFICATION-INCREMENT-1-2026-10-19.md), [13 December F1-04 reconciliation](../reviews/F1-04-LEGACY-DATE-RECONCILIATION-2026-12-13.md).

## Objective and deliberate selection

Scope the smallest useful review **across all four programmes**, selecting four exact `recordId:AS-001` entries from the sixteen classified-unknown but unqualified dates. This is an **impact investigation**, not permission to apply four overlays. Retain the other twelve unchanged. Examine the existing provenance receipts and current canonical representations, then identify the presentation and regression gates that would be necessary for separately authorised date-qualification decisions.

Selection rule: choose one initial unqualified, documented-unknown AS-001 case per programme with a subsequent modern assessment, to test four programme-specific display paths while avoiding a new broad migration. This is a representative test set, **not** a claim that these four have the strongest independent issuance contradictions.

## Four individual source receipts

All four `AS-001` entries were classified `unknown` in [the 19 October original-HTML classification JSON](../../../reviews/LEGACY-DATE-CLASSIFICATION-INCREMENT-1-2026-10-19.json). Its `storageOrigin = retained_html_literal`: the retained original already says `ISSUED: 2024-01-15`; no genuine issuance date is verified, and no replacement date was established. The original classification documents its source file IDs and content metadata. This review uses those existing source receipts, **not a fresh retrieval of retained HTML**.

| Exact target | Original source document locator in 19 Oct JSON | Current canonical chronology observed | `claim.openedDate` | Decision at this gate |
|---|---|---|---|---|
| `FR-AI-0002:AS-001` | `1kmjQHLUxpNKFNStSoFKR-AE7P-ogFAIZ`, original `INST-005` trigger | AS-001 `2024-01-15`; AS-002 `2026-08-17` | `2024-01-15` | **Review for separate exact-ID display qualification; no approval** |
| `FR-AM-0002:AS-001` | `1qB9Wsdf9b3Trw32dcQHEPPLsrZIH6z14`, original `INST-004` trigger | AS-001 `2024-01-15`; AS-002 `2026-09-09` | `2024-01-15` | **Review for separate exact-ID display qualification; no approval** |
| `FR-BT-0001:AS-001` | `1YxRAM6C_mRMC7AbG5C_cM18zujArQxhl`, original `INST-003` trigger | AS-001 `2024-01-15`; AS-002/AS-003 both `2026-09-23` | `2024-01-15` | **Review for separate exact-ID display qualification; no approval** |
| `FR-QE-0004:AS-001` | `1eVaKKE5Dx2Fm2rL-Wk-Qnle1BMAndLwk`, original `INST-004` trigger | AS-001 `2024-01-15`; AS-002 `2026-08-17`; AS-003/AS-004 `2026-09-14`; AS-005 `2026-10-29` | `2024-01-15` | **Review for separate exact-ID display qualification; no approval** |

*Source locators above are inherited from the accepted 19 October JSON; they are not proof of the date. Two assessments sharing a day is not, by itself, a date error.*

## Source-based display dependency and impact inventory

Read the actual projection functions before any patch:

| Surface / representation | Current derivation and implication | Proposed verification |
|---|---|---|
| Raw canonical `src/data/records/FR-*.js` | `assessment.date` and `claim.openedDate` are stored separately. The inspected four retain literal AS-001 `2024-01-15`, as well as separate `claim.openedDate = 2024-01-15`. | **Do not edit either stored field**. Assert record-module integrity. |
| `src/data/verificationStageReviews.js` | Eleven total existing historical-date overlays; none of these four are in the existing exact-key set. `applyVerificationStageReview` conditionally produces `recordedDate`, `date` and `historicalEffectiveDate` without modifying canonical assessments. | Before coding, require individual operator-authorised object/basis/receipt per target. No blanket inference. |
| Public assessment history, Warrant and recency | `getAssessmentHistory(record)` is the authorised projection; `src/data/assessmentRecency.js` reads it. Legacy qualifications would propagate to history, potentially state-entry and chronology, but latest modern dates must remain unchanged. | Review actual per-record public record pages and stage/State Warrant displays on a pinned build; ensure no unqualified AS-001 issue date as fact. |
| Cards and directory | `src/data/cardAssessmentHistory.js` derives counts, transitions and current dates from governed history. `src/data/recordDirectory.js` uses distinct `getRecordUpdatedDate` (mutation then opened fallback). | Assert counts and current dates unchanged; **do not** silently change directory `updated` or `opened` ordering. |
| Historical charts | `src/pages/PublicRecord.jsx` and trajectory derivation use effective event chronology. The recently fixed F1-03 historical-interval presentation is not an authorisation for new LAD-001 overlays. | Verify no false elapsed-time or unverified numeric duration when first endpoint becomes qualified; no NaN from non-ISO display dates; assess accessibility and narrow widths. |
| Citation and machine-readable | `src/data/recordCitation.js` explicitly renders date-uncertain assessments as not verified issued; `src/data/mcpProjection.js` uses `getAssessmentHistory` for full-record outputs. | If later authorised, require exact `AS-001.date = date uncertain (legacy)` plus `recordedDate = 2024-01-15`; currentAssessment, count, verification stage and evidence unchanged. |
| Original opened, mutation and question dates | The original retained HTML shows `RECORD OPENED: 2024-01-15` as a **separate** unverified issue. `mutationLog[].date` and `openQuestions[].raisedDate` have their own provenance rules. | Record as distinct residual; no opportunistic corrections under AS-001 scope. |

**Surface verification level:** These are source-level dependency findings and specific tests to carry out, **not claims that current production render or live MCP behaviour for the four has been newly checked**.

## Four independent candidate determinations (not approvals)

For each target, the existing 19 October classification establishes the same bounded result: **stored `2024-01-15` exists; actual issue date unknown; exact-ID display qualification is a plausible follow-up, but must be accepted separately**. Neither the later modern assessment dates nor the cited triggering instance proves when the original assessment was issued. The target selection does not change Pressure State, FCIF warrant, verification stage or assessment count.

No proposed replacement issue date; the only candidate wording, for future individual review, is the existing `date uncertain (legacy)` display qualification preserving the archival `recordedDate` and evidence-specific `basis` entry. Compare to the four already accepted A02 exact-ID overlays for precedent, without copying provenance justifications automatically.

## Mandatory gate for any subsequent implementation

1. **Individual evidence review:** Read each exact source locator and historical classification/reconstruction receipt; inspect any contemporaneous authoring/decision evidence not previously considered. Do not treat 2026 file modification time or publication date as issue date. Recheck current state before implementation.
2. **Per-record decision:** Present each `recordId:AS-001` with source-backed reason, exact basis, existing display consequence and explicit **approve/hold** recommendation. No silent collective ratification of the remaining twelve.
3. **Isolated source change, only if separately authorised:** Add exactly approved qualified display overlays and regression coverage to sidecar and test modules; keep original assessment dates append-only. No canonical / FCIF / record data edits.
4. **Test coverage:** Verify effective AS-001 and `recordedDate`; current date and assessment count; card/State Warrant/VS and compact/full trajectories; citation wording, register output and MCP full/search; field separation for `openedDate`, mutations and question dates; no invalid date arithmetic or numeric historical-delay claims.
5. **Review/release:** Independent review of per-record basis, CI, real desktop/mobile screenshots, diff scope. Separate operator acceptance and merge permission. Pin same-build website/MCP provenance or record explicit verification limitation. No unverified live success claims.

## Outcome

**FOUR RECORDS SCOPED; NO OVERLAY DECISIONS OR IMPLEMENTATION.**

The remaining F1-04 population stays **16 unqualified AS-001 cases** until genuinely accepted and deployed qualifications; this scope-only action does not reduce the count. Existing seven exact-ID cohort qualifications, nine qualified AS-001 records in the wider legacy population and separately governed openedDate residuals remain untouched.

This PR is review documentation only and requires a separate explicit operator merge decision.
