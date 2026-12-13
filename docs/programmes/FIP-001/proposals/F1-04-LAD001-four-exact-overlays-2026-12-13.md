# F1-04 — Four exact-ID LAD-001 historical-date display qualifications: implementation proposal

**Prepared:** 13 December 2026  
**Status:** PREPARATION ONLY — operator decision required for each exact-ID object; no runtime implementation, merge or deployment authorised.  
**Evidence:** [four directly retrieved original-source reviews](../reviews/F1-04-FOUR-INDIVIDUAL-SOURCE-REVIEWS-2026-12-13.md), accepted and merged as [PR #359](https://github.com/StuKeg1/faultline-observatory-site/pull/359); [October classification JSON](../../../reviews/LEGACY-DATE-CLASSIFICATION-INCREMENT-1-2026-10-19.json).  
**Existing control:** `src/data/verificationStageReviews.js` at main has eleven historical-effective-date objects, including seven previously qualified items from the original 23-case legacy cohort. None of the four candidates below is already in that exact-key table.  
**Historical precedent:** [A02 four-record preparation](A02-LAD001-four-record-2026-11-15.md), followed by [A02 accepted live qualification receipt](../receipts/A02-2026-11-17-FORMAL-ACCEPTANCE.md).

## Decision unit and evidentiary meaning

The **four decisions are independent**, each limited to an exact `recordId:AS-001` pair. They propose replacing the *derived/public assessment issuance-date display* with `date uncertain (legacy)`, retaining `recordedDate = "2024-01-15"` in the projection. They do **not** assert that the assessment was first issued on any other day, that 2024 is verified, or that the evidence trigger supplies the correct institutional issue date. The canonical `assessments[0].date`, `claim.openedDate`, original HTML and every scientific judgement remain unchanged.

| Candidate | Evidence strength | Individual recommendation | Trigger preserved |
|---|---|---|---|
| `FR-AI-0002:AS-001` | Original HTML's issuance literal not independently authenticated; no event-day contradiction shown | Approve display **uncertainty only**, subject to individual sign-off | `IN-005` |
| `FR-AM-0002:AS-001` | Same; 2019 source is not evidence for January 2024 issuance | Approve display **uncertainty only**, subject to individual sign-off | `IN-004` |
| `FR-BT-0001:AS-001` | Same; broad 2022–24 instance range cannot authenticate exact day | Approve display **uncertainty only**, subject to individual sign-off | `IN-003` |
| `FR-QE-0004:AS-001` | **Positive content/chronology contradiction:** present AS-001 cites December 2024 Willow evidence despite January 2024 issuance label | Priority approve display **uncertainty only**, subject to individual sign-off | `IN-004` |

## Precisely proposed `HISTORICAL_EFFECTIVE_DATES` objects

These objects are source-level **proposals**. They are deliberately not written to `src/data/verificationStageReviews.js` in this PR. `basis` identifies the original trigger instance, *not* a date of assessment issuance. The notes are prospective and do not claim implementation authority.

```js
  {
    recordId: "FR-AI-0002",
    assessmentId: "AS-001",
    value: "date uncertain (legacy)",
    precision: "unknown",
    basis: ["IN-005"],
    note: "The retained original FR_AI_0002_LLM_knowledge_work_utility.html records ISSUED: 2024-01-15 and triggering INST-005, but no contemporaneous institutional issue receipt authenticates the day. IN-005 (the knowledge-work customer-service study) identifies an evidentiary trigger rather than an assessment issue date. The original source and 13 December 2026 F1-04 review classify actual AS-001 issuance as unknown. Preserve the stored canonical date and separate record-opened metadata; do not infer a replacement from source-event timing. Prepared for individual approval under F1-04; no implementation authority conferred by preparation.",
  },
  {
    recordId: "FR-AM-0002",
    assessmentId: "AS-001",
    value: "date uncertain (legacy)",
    precision: "unknown",
    basis: ["IN-004"],
    note: "The retained original FR_MF_0002_anomalous_excess_heat.html records ISSUED: 2024-01-15 and triggering INST-004, but does not independently establish the actual assessment issuance date. The 2019 Berliner/Google investigation is the named evidence trigger, not evidence that AS-001 was issued on 15 January 2024. The 13 December 2026 F1-04 individual source review confirms UNKNOWN issuance. Preserve the raw date, distinct claim opening, judgement and stage; do not invent an issue date. Prepared for individual approval under F1-04; no implementation authority conferred by preparation.",
  },
  {
    recordId: "FR-BT-0001",
    assessmentId: "AS-001",
    value: "date uncertain (legacy)",
    precision: "unknown",
    basis: ["IN-003"],
    note: "The retained original FR_BT_0001_senolytics_lifespan_extension.html records ISSUED: 2024-01-15 and triggering INST-003. The cited senolytic trial results span 2022–24 and do not authenticate a specific institutional issue day. The 13 December 2026 F1-04 source review finds no independent issue-date evidence. Preserve the archival 2024-01-15 value, separate record-opened date and two later same-day 2026 assessments; do not reconstruct an unsupported date. Prepared for individual approval under F1-04; no implementation authority conferred by preparation.",
  },
  {
    recordId: "FR-QE-0004",
    assessmentId: "AS-001",
    value: "date uncertain (legacy)",
    precision: "unknown",
    basis: ["IN-004"],
    note: "The retained original FR_QE_0004_below_threshold_error_correction.html records ISSUED: 2024-01-15 and triggering INST-004, yet present AS-001 text relies on Google Willow below-threshold evidence publicised later in 2024. That conflicts with attribution of this version of the text to January 2024 but does not establish its first issue or amendment date. Preserve the stored literal, IN-004 trigger, canonical judgement and later assessments; do not replace the issue date with Willow publication. Prepared for individual approval under F1-04; no implementation authority conferred by preparation.",
  },
```

The actual original source locators are, respectively: [FR-AI-0002](https://drive.google.com/file/d/1kmjQHLUxpNKFNStSoFKR-AE7P-ogFAIZ/view), [FR-AM-0002](https://drive.google.com/file/d/1qB9Wsdf9b3Trw32dcQHEPPLsrZIH6z14/view), [FR-BT-0001](https://drive.google.com/file/d/1YxRAM6C_mRMC7AbG5C_cM18zujArQxhl/view), [FR-QE-0004](https://drive.google.com/file/d/1eVaKKE5Dx2Fm2rL-Wk-Qnle1BMAndLwk/view). The original archival naming `MF` for the materials record maps to current `AM`; do not rename the source.

## Before/after impact predictions (not production attestations)

| Surface | Before (current source semantics) | After, if an exact-ID object is separately approved and implemented | Non-change |
|---|---|---|---|
| `getAssessmentHistory(record)[0]` | `date = "2024-01-15"` | `date = "date uncertain (legacy)"`, `recordedDate = "2024-01-15"`, `historicalEffectiveDate.precision = "unknown"` | Canonical record `assessments[0].date` stays literal |
| State Warrant / historical state-entered display | Could consume unqualified AS-001 display date | Qualifies the underlying AS-001 date wherever that review is actually projected | Pressure State, independent stage reviews, Warrant logic unchanged |
| Current assessment and recency | Modern dated AS-002 or later is current in all four | Identical latest assessment/date; no change to current recency | AS-002+ and content unchanged |
| Record cards, programme and register summaries | Derived history may expose old date in first/transition state; directory updated date follows mutations | Only history-dependent first/transition date presentation changes as appropriate; verify exact per-record surfaces before acceptance | Do not modify opened/updated sorting or introduce a false date |
| Trajectory charts and gap labels | First historical point numerically dated from raw literal | An uncertain first point must **not** yield an invented month gap or ISO-based calculation; inspect both site trajectory components and Public Record preview | Count, ordering, later event dates unchanged |
| Citations | AS-001 issue date may be output as raw day | `recordCitation.js` should use its existing date-uncertain provenance wording | Links/reference identity unchanged |
| Full MCP | Raw AS-001 projected date | Exact first assessment becomes uncertainty label with preserved recordedDate | Current assessment, State, Stage, counts unchanged |
| MCP summary/search | No blanket guarantee the summary shows AS-001 | Verify only actual historical fields used by each projection; prevent chronology drift | Live MCP parity requires separate no-cache protocol check |
| Other date semantics | `claim.openedDate`, `openQuestions[].raisedDate`, `mutationLog[].date` separate | **No change** | These dates need independent governance |

**Important qualification:** A historical record's Verification Stage Matrix need not expose every AS-001 date when its current stage run began later. Tests must follow the existing stage-run algorithm instead of asserting all four records show the uncertain date in every matrix row.

## Implementation/test plan (requires separate authority)

1. **Approval ledger:** Record individual operator yes/no on the four exact-ID options, including any accepted note revisions. A collective instruction can authorise all four if it unambiguously identifies them; do not infer that acceptance of this documentation PR does so.
2. **Source edits only after approval:** Add approved objects to `HISTORICAL_EFFECTIVE_DATES` in `src/data/verificationStageReviews.js`, preferably adjacent to the existing November A02 cohort, and update `verificationStageReviews.test.js` and `mcpProjection.test.js`. Expected total increases from **11 to 15** only if *all four* are implemented. No changes to `src/data/records/`, `derive.js`, or FCIF.
3. **Exact-key invariants:** `getHistoricalEffectiveDate(id,"AS-001")` unique and basis IN actually exists; derived `date`, `recordedDate`, `precision` and canonical immutability. Four original raw `2024-01-15` values preserved. Preserve all existing eleven overlay objects as-is.
4. **Scientific invariants:** Pressure State, Verified Stage/review semantics, AS counts, latest AS date, transitions, later assessments, judgement summaries, opening/question/mutation dates unchanged. Distinguish historical effective date from the record's opening date.
5. **Presentation correctness:** Validate full record histories, Warrant, trajectory, cards, register, citation and Public Record preview across each target. Check date-uncertain endpoints do not create a fictitious numeric gap, `Invalid Date`, `NaN` or `Infinity`. If a renderer mishandles unknown labels, separate the necessary bounded display repair rather than silently changing scientific/date derivation.
6. **MCP parity:** Unit assert `canonicalRecordView(record).assessments[0].date` and `recordedDate`; check `recordSummary` fields separately. Do not claim deployed `mcp.faultlinewatch.com` parity until independent real Streamable HTTP calls have been checked.
7. **Release gates:** CI plus independent source/diff review; accept with explicit limitations if exact deploy SHA is not attested; separate operator authorisation to merge, followed by fresh public desktop/mobile and MCP checks.

## Decision required after accepting this proposal

For each of **FR-AI-0002, FR-AM-0002, FR-BT-0001, FR-QE-0004 / AS-001**, decide **approve the proposed date-uncertain display object**, **request a wording revision**, or **defer**. The first three rely on unverified original issuance, while QE-0004 has an additional positive Willow chronology conflict. Approval of these qualifiers does not assert a date, and does not approve correcting claim opening or any other historical metadata.

**No residual reduction yet:** existing 16 unqualified AS-001 items remain until approved implementation and later production verification. No code or canonical data changed by this proposal.
