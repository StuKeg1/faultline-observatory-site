# F1-04 — Four individual AS-001 legacy issuance-date provenance reviews

**Review date:** 13 December 2026  
**Status:** FOUR SOURCE REVIEWS COMPLETED — INDIVIDUAL RECOMMENDATIONS, NOT OVERLAY ACCEPTANCE OR IMPLEMENTATION  
**Authority:** Operator instructed “Execute” after scope-only [PR #358](https://github.com/StuKeg1/faultline-observatory-site/pull/358) was accepted and merged.  
**Baseline:** main after PR #358; files `src/data/records/FR-AI-0002.js`, `FR-AM-0002.js`, `FR-BT-0001.js`, `FR-QE-0004.js`, `src/data/verificationStageReviews.js`.  
**Historical controls:** [19 Oct source-by-source classification](../../../reviews/LEGACY-DATE-CLASSIFICATION-INCREMENT-1-2026-10-19.md) and [companion JSON](../../../reviews/LEGACY-DATE-CLASSIFICATION-INCREMENT-1-2026-10-19.json), [A02 accepted precedent](../receipts/A02-2026-11-17-FORMAL-ACCEPTANCE.md), [F1-04 reconciliation](F1-04-LEGACY-DATE-RECONCILIATION-2026-12-13.md).

## Method and limits

**Fresh original-source retrieval performed.** On 13 December, the four exact Google Drive HTML files identified in the October classification JSON were read directly with the connected Drive file reader. For each, inspected the HTML's `RECORD OPENED` metadata and `ASSESSMENT-001` heading, the named triggering instance and dated instance descriptions. Compared that material to each current canonical AS-001 and its subsequent assessment dates. This is independent re-access of the retained original *file*, **not** evidence of when the original assessment was first written or signed. File creation and modification timestamps reflect the Drive artefact/import, not the assessed claim's issue date; the listed modification times even precede the returned creation times. No earlier contemporaneous decision packet establishing `2024-01-15` as a genuine issue date was retrieved.

The converter demonstrably retains the `2024-01-15` literal that is already in each of these four originals: it has **not** been shown to have inserted that specific date in these four. Conversely, presence in retained HTML does not prove historical validity. Triggering-instance and evidence-publication dates identify scientific evidence events; neither is equivalent to the institutional issue date.

## 1. FR-AI-0002 / AS-001 — LLM knowledge-work utility

- **Retained original:** [FR_AI_0002_LLM_knowledge_work_utility.html](https://drive.google.com/file/d/1kmjQHLUxpNKFNStSoFKR-AE7P-ogFAIZ/view), directly fetched 13 Dec. Original HTML shows `RECORD OPENED: 2024-01-15` and separate `ASSESSMENT-001 · ISSUED: 2024-01-15 · TRIGGERING INSTANCE: INST-005`.
- **Content and event:** Original `INST-005` is the Brynjolfsson/Li/Raymond generative-AI-at-work customer-service study, labelled broadly `2024`. Original AS-001 cites `INST-005` among its evidence strands. This establishes the cited instance's relationship to the assessment, **not a day-level issue date**. A broad event-year label does not itself prove the assessment was produced after 15 January 2024.
- **Canonical comparison:** `FR-AI-0002.js` has `AS-001.date = 2024-01-15`, `pressureState = escalating`, `VS-02`; a later `AS-002` is dated `2026-08-17`; `claim.openedDate = 2024-01-15`. The original trigger maps to extant canonical `IN-005`.
- **Provenance ruling:** **ISSUANCE UNKNOWN**, independently repeated original HTML and existing October classification; no source authenticates the exact historical issue day. The opened date is a separate unverified field.
- **Recommendation:** **APPROVE IN PRINCIPLE for operator's separate exact-ID display-only “date uncertain (legacy)” decision**, preserving `recordedDate = 2024-01-15` and pointing its `basis` to `IN-005`. **Do not implement from this review receipt**; no invented date, pressure-state change or re-dating of the modern assessment.

## 2. FR-AM-0002 / AS-001 — Anomalous excess heat

- **Retained original:** [FR_MF_0002_anomalous_excess_heat.html](https://drive.google.com/file/d/1qB9Wsdf9b3Trw32dcQHEPPLsrZIH6z14/view), directly fetched. Source uses the original `MF` naming while the current corpus uses `AM`; this is a historical label mapping, **not** a different claim. It records `RECORD OPENED: 2024-01-15` and `ASSESSMENT-001 · ISSUED: 2024-01-15 · TRIGGERING INSTANCE: INST-004`.
- **Content and event:** Original `INST-004` is the 2019 Berliner et al. / Google investigation, with separate later `INST-005` labelled 2021–24. Neither supplies a contemporaneous institution-issued AS-001 receipt. The assessment discusses the heat observations and 2019 study but contains no date authentication.
- **Canonical comparison:** `FR-AM-0002.js` retains AS-001 `2024-01-15`, `pressureState = fragmenting`, `VS-03`; AS-002 `2026-09-09`; separate `claim.openedDate = 2024-01-15`. Original trigger maps to canonical `IN-004`.
- **Provenance ruling:** **ISSUANCE UNKNOWN**. A 2019 study could predate a 2024 assessment, but does not verify this assessment's exact issue day.
- **Recommendation:** **APPROVE IN PRINCIPLE for a separate individually authorised AS-001 uncertainty display overlay** with `basis: ["IN-004"]`; original date retained as `recordedDate`. Leave opened date, historical science and current State Warrant untouched.

## 3. FR-BT-0001 / AS-001 — Senolytic healthspan/lifespan evidence

- **Retained original:** [FR_BT_0001_senolytics_lifespan_extension.html](https://drive.google.com/file/d/1YxRAM6C_mRMC7AbG5C_cM18zujArQxhl/view), directly fetched. It separately states `RECORD OPENED: 2024-01-15` and `ASSESSMENT-001 · ISSUED: 2024-01-15 · TRIGGERING INSTANCE: INST-003`.
- **Content and event:** `INST-003` covers Unity Biotechnology Phase II failures / NaviFate results, labelled `2022–24` in original HTML; other instances span 2015–24. These year-level ranges do not demonstrate the institution's 15 January 2024 issue date and do not establish any new date that can replace it.
- **Canonical comparison:** `FR-BT-0001.js` has AS-001 `2024-01-15`, `pressureState = escalating`, `VS-02`; later AS-002 and AS-003 both carry `2026-09-23` (two independently stored assessments on the same day, not an error established here); `claim.openedDate = 2024-01-15`. Canonical `IN-003` exists.
- **Provenance ruling:** **ISSUANCE UNKNOWN**; the clinical trials' timing cannot authenticate a historical assessment issuance.
- **Recommendation:** **APPROVE IN PRINCIPLE for independently accepted AS-001 display qualification**, exact `FR-BT-0001:AS-001` only, `basis: ["IN-003"]`, with `recordedDate` preserved. No biological claim, evidence, count, later stage or 2026 assessment dates changed.

## 4. FR-QE-0004 / AS-001 — Below-threshold quantum error correction

- **Retained original:** [FR_QE_0004_below_threshold_error_correction.html](https://drive.google.com/file/d/1eVaKKE5Dx2Fm2rL-Wk-Qnle1BMAndLwk/view), directly fetched. The HTML has `RECORD OPENED: 2024-01-15` and separate `ASSESSMENT-001 · ISSUED: 2024-01-15 · TRIGGERING INSTANCE: INST-004`.
- **Content and event:** Original `INST-004` explicitly identifies **Google Willow** below-threshold error-correction results, labelled `2024`, and AS-001's assessment text relies on that trigger. Independent A02 reviews of other Willow-based legacy assessments document the December 2024 scientific announcement (not January). This creates a **positive chronology contradiction** for the present wording of AS-001 as attributed to 15 January 2024. It still does **not** determine the original first issue date or the time of subsequent edits.
- **Canonical comparison:** `FR-QE-0004.js` preserves `AS-001.date = 2024-01-15`, `pressureState = resolving`, `VS-04`; subsequent AS-002 through AS-005 are dated 2026-08-17, 2026-09-14, 2026-09-14 and 2026-10-29. The original trigger maps to `IN-004`, and `claim.openedDate = 2024-01-15`.
- **Provenance ruling:** **ISSUANCE UNKNOWN, plus affirmative later-content inconsistency**: the text's Willow evidence was not available on the claimed January date. No supported replacement issue date.
- **Recommendation:** **PRIORITY APPROVE IN PRINCIPLE** for an individually authorised `date uncertain (legacy)` AS-001 display overlay with `basis: ["IN-004"]`, retaining the old value as `recordedDate`. This is materially stronger date-conflict evidence than the other three, but does not justify backdating or inventing a December assessment date.

## Cross-record disposition

| Exact key | Original `ISSUED` literal | Current raw AS-001 | Verified actual issued day? | Stronger dated-event contradiction? | Recommendation |
|---|---|---|---|---|---|
| `FR-AI-0002:AS-001` | `2024-01-15` | `2024-01-15` | No | Not established from reviewed source | **Approve in principle** — separate overlay gate |
| `FR-AM-0002:AS-001` | `2024-01-15` | `2024-01-15` | No | Not established from reviewed source | **Approve in principle** — separate overlay gate |
| `FR-BT-0001:AS-001` | `2024-01-15` | `2024-01-15` | No | Not established from reviewed source | **Approve in principle** — separate overlay gate |
| `FR-QE-0004:AS-001` | `2024-01-15` | `2024-01-15` | No | Yes — Willow evidence post-January 2024 | **Priority approve in principle** — separate overlay gate |

**Interpretation:** “Approve in principle” is the reviewer's **recommendation** that an uncertainty qualification is warranted *if separately authorised and independently accepted*. It is not an operator approval, an implementation instruction, scientific reassessment or merge authority. Each source was read as-is. The stored value remains an archival literal; it is not newly verified by this review.

### Exact objects that may be proposed later — illustrative only

The established LAD-001 mechanism uses `{ recordId, assessmentId: "AS-001", value: "date uncertain (legacy)", precision: "unknown", basis: ["IN-..."], note: "..." }`. Potential distinct basis keys are FR-AI-0002/IN-005, FR-AM-0002/IN-004, FR-BT-0001/IN-003 and FR-QE-0004/IN-004. **No new object is written in this PR.** In a later implementation each note must cite the exact retained HTML, distinguish issue from event, affirm raw preservation, and reference the authorising acceptance receipt. Do not copy A02's stale “implementation subject to separate approval” note wording after approval.

### Required tests and release boundaries for later authorised implementation

1. Four exact new overlay keys only if individually approved, no duplicates with eleven pre-existing overlay objects; `recordedDate = 2024-01-15` and AS-001 display becomes `date uncertain (legacy)`. Raw `assessments[]` and `claim.openedDate` unchanged.
2. All later modern assessment dates, Pressure States, Verification Stages, counts, judgement text, mutation and question history unchanged.
3. Full public record AS-001 chronology, State Warrant, cards/compact assessment histories, stage matrix, directory, citations, trajectory interval logic (no invented months/invalid dates), registry, MCP full/search serialization and accessible page presentation tested with precise asserted expectations.
4. Independent assessment of the four evidence bases and bounded diff; CI; exact-build public desktop/mobile verification and separate MCP parity after merge. If an exact same-build deployment identifier is unavailable, disclose that limitation rather than assert parity.

**No adjustment to residual count:** F1-04 remains at **16 unqualified AS-001** pending actual authorised, accepted and deployed changes. No claim-opening or question/mutation dating action is authorised by these reviews.

**Governance result:** FOUR DIRECT-SOURCE REVIEWS COMPLETE; EACH RECOMMENDS AN INDIVIDUALLY APPROVED UNKNOWN-DATE DISPLAY QUALIFICATION (QE-0004 PRIORITY). This document is the review receipt only, not implementation approval.
