# FIP-001 Stage 0 — External independent reviewer packet

**Issued:** 6 December 2026 · **Target:** [PR #326](https://github.com/StuKeg1/faultline-observatory-site/pull/326) · **Review scope:** acceptance of a controlled *programme baseline*, **not** resolution of all 111 findings.  
**Canonical evidence reference:** `main@76e0e49f84cbc08b76deedcf51420ba958f95c69` (pinned audit source).  
**Current status:** **AWAITING INDEPENDENT REVIEW**. No separate reviewer has been engaged or returned a receipt. The internal adversarial review by ChatGPT cannot count as independent acceptance.

## Reviewer instructions — read in this order

1. [Original FIP programme controls](README.md), [provisional original findings](FINDINGS.csv), [historical decisions](DECISIONS.md), [backlog and prior accepted scopes](BACKLOG.md).
2. [Complete Register v1.0](AUDIT-RECONCILIATION-REGISTER-v1.0.md), [111-row disposition matrix](AUDIT-STAGE0-DISPOSITION-MATRIX-2026-12-06.md), [111-row evidence crosswalk](AUDIT-STAGE0-EVIDENCE-CROSSWALK-2026-12-06.md), [50 source inspections and the 32-record date census](AUDIT-STAGE0-PRIORITY-SOURCE-VERIFICATION-2026-12-06.md).
3. [Internal adversarial review](reviews/AUDIT-STAGE0-ADVERSARIAL-CLASSIFICATION-2026-12-06.md) and [readiness receipt](receipts/AUDIT-STAGE0-2026-12-06-READINESS-REVIEW.md). These are **not** independent approval.
4. Original [15 November audit](https://docs.google.com/document/d/1AHmt-Snc4RSHaDzbT41feH6Kdp7FnAdUrYf9nuk40lU/edit), corrected 6 December follow-up supplied separately by operator. **If the follow-up report is not accessible, declare that limitation; do not claim two-source verification.**

## Acceptance questions — bounded and falsifiable

- **Coverage:** Verify IDs count 60 original F1–F4/F6 + 25 Q/M/S roadmap options + 10 N deltas + 14 F5 technical + 2 audit controls = **111**, with no omission/duplicate. Assess whether any substantial unnumbered issues warrant a separately identified work item.
- **Receipt integrity:** Ensure A02's four-record date overlay, A04 append-only wording, B02 response policy and D02 **non-public prototype** are not misrepresented as broader acceptance. Separate B01 About disclosure publication from full B01 package closure and C01 deferred interactive testing from a pass.
- **Methodology vs presentation:** Verify no recommendation to bulk rewrite 2024 historical dates, change Pressure States/Verification Stages, amend assessments or alter FCIF has been implicitly pre-authorised. Challenge 25-record date cohort and the separately documented FR-QE-0001 reconstruction.
- **Mandatory vs optional:** Test N1 approval-before-merge, N2 internal prose, Q4 dating provenance, F5-01/F5-09 accessibility, Google Fonts, technical verification, search index and audience measurement for correct obligation/verification states. Check no optional external panel/newsletter/DOI/llms.txt/ClaimReview is silently mandated.
- **Finding dispositions:** Inspect F3-05/F3-06/F3-09/F3-10/F3-13/F6-05 as **verification obligations**, not automatically defective scientific judgements; verify F3-04/F4-01 governance disclosure already present and F3-08's initial `DECLINE` is **not** explicit operator ratification.
- **Evidence quality:** Check source citations/PR receipts are real and correctly scoped; challenge at least 10 rows across all workstreams, including N1, N3, N5, N6, F2-01, F3-01, F4-02, F5-01, F5-05 and STEP-5. Incomplete source and live checks must stay explicitly pending.
- **Stage gates and proportionality:** The Stage 0 gate accepts a *complete traceable workplan* and correctly staged investigation tasks; live axe/keyboard, Lighthouse, production/MCP commit parity and indexing measurement can remain scheduled for later stages, but **cannot** be stated as passed.
- **Independence:** Identify the reviewer and evidence methods. If the report is derived from ChatGPT's existing conclusions alone, mark this as non-independent.

## Review output format (required)

Report:
1. **Verdict:** `ACCEPT STAGE 0 PLAN`, `ACCEPT WITH EXPLICIT NON-BLOCKING RESIDUALS`, or `REJECT / REWORK`.
2. **Baseline:** PR number, branch head SHA and canonical-main evidence SHA inspected.
3. **Coverage audit:** 111-ID count and any missing/duplicate references.
4. **Critical corrections:** each with exact register ID, source locator, severity, proposed replacement disposition and whether it is an acceptance blocker.
5. **Mandatory-work audit:** explicitly confirm N1, reconstructed dates, reader clarity, accessibility/fonts/headers/performance and discoverability remain actionable and correctly staged.
6. **Prior-acceptance audit:** list bounded previous receipts and whether preserved.
7. **Confidence and limits:** distinguish `source verified`, `production verified`, `not tested`, `strategic decision`.
8. **Acceptance recommendation** and the single next step; do not merge or modify canonical records.

## Operator decision after independent receipt

- If reviewer finds **no blocking defects**, the operator may explicitly ratify Stage 0 as a *controlled plan with deferred verification*, authorize merge of **documentation-only PR #326** after CI and diff check, and authorize *Stage 1 N1 evidence-only scope*. These are **three separate decisions**.
- If reviewer finds blockers, correct the docs branch and re-run acceptance. Do not treat silence as approval.
- If the operator deliberately waives the independent-review gate, record that as a named exception; do **not** claim a separate review took place.

**Infrastructure boundary:** INF-CF-001 redundant Worker retirement and its January review are separate. No Worker deletion, production deploy or canonical scientific edit is authorised by this reviewer packet.
