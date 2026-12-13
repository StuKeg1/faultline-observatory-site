/**
 * Ratified legacy Verification Stage review overlay.
 *
 * Historical assessments remain immutable. Consumers must use this append-only
 * overlay when interpreting a reviewed assessment's Verification Stage.
 *
 * Authority:
 * Legacy VS Assignment Review — Consolidated Reconstruction and Ratification Package
 * Ratified by the operator on 2026-07-23.
 */

const REVIEW_DATE = "2026-07-23";

const reviewed = (recordId, assessmentId, storedStage, disposition, reconstructedStage, confidence) => ({
  id: `VSR-${recordId}-${assessmentId}`,
  recordId,
  assessmentId,
  storedStage,
  disposition,
  reconstructedStage,
  confidence,
  reviewDate: REVIEW_DATE,
  note:
    disposition === "historically-unverified"
      ? "The converter-flattened date prevents a reliable historical reconstruction. The stored code is preserved but remains historically unverified."
      : "Ratified reconstruction under the canonical evidence-depth meanings; the historical assessment and stored code remain preserved.",
});

export const VERIFICATION_STAGE_REVIEWS = [
  reviewed("FR-AM-0001", "AS-001", "VS-01", "re-affirmed", "VS-01", "high"),
  reviewed("FR-QE-0004", "AS-001", "VS-04", "historically-unverified", null, "low"),
  reviewed("FR-BT-0002", "AS-002", "VS-02", "correction-required", "VS-03", "medium"),
  reviewed("FR-AI-0003", "AS-002", "VS-03", "re-affirmed", "VS-03", "medium-high"),
  reviewed("FR-AM-0005", "AS-002", "VS-05", "correction-required", "VS-04", "high"),
  reviewed("FR-QE-0005", "AS-002", "VS-02", "correction-required", "VS-03", "high"),
  reviewed("FR-AI-0004", "AS-002", "VS-03", "re-affirmed", "VS-03", "high"),
  reviewed("FR-AI-0005", "AS-002", "VS-03", "re-affirmed", "VS-03", "medium-high"),
  reviewed("FR-AM-0004", "AS-002", "VS-02", "correction-required", "VS-03", "high"),
  reviewed("FR-QE-0002", "AS-001", "VS-03", "re-affirmed", "VS-03", "high"),
  reviewed("FR-QE-0003", "AS-001", "VS-02", "historically-unverified", null, "low"),
  reviewed("FR-QE-0005", "AS-001", "VS-02", "historically-unverified", null, "low"),
  reviewed("FR-QE-0006", "AS-001", "VS-02", "historically-unverified", null, "low"),
  reviewed("FR-QE-0007", "AS-001", "VS-03", "historically-unverified", null, "low"),
  reviewed("FR-QE-0008", "AS-001", "VS-04", "historically-unverified", null, "low"),
  reviewed("FR-AI-0001", "AS-001", "VS-02", "historically-unverified", null, "low"),
  reviewed("FR-AI-0002", "AS-001", "VS-02", "historically-unverified", null, "low"),
  reviewed("FR-AI-0003", "AS-001", "VS-03", "historically-unverified", null, "low"),
  reviewed("FR-AI-0004", "AS-001", "VS-03", "re-affirmed", "VS-03", "medium-high"),
  reviewed("FR-AI-0005", "AS-001", "VS-03", "historically-unverified", null, "low"),
  reviewed("FR-AI-0006", "AS-001", "VS-03", "re-affirmed", "VS-03", "medium-high"),
  reviewed("FR-AI-0007", "AS-001", "VS-03", "re-affirmed", "VS-03", "medium"),
  reviewed("FR-AI-0008", "AS-001", "VS-03", "correction-required", "VS-05", "medium"),
  reviewed("FR-AM-0001", "AS-002", "VS-03", "correction-required", "VS-04", "high"),
  reviewed("FR-AM-0001", "AS-003", "VS-05", "correction-required", "VS-04", "high"),
  reviewed("FR-AM-0002", "AS-001", "VS-03", "correction-required", "VS-04", "medium-high"),
  reviewed("FR-AM-0003", "AS-001", "VS-03", "re-affirmed", "VS-03", "high"),
  reviewed("FR-AM-0004", "AS-001", "VS-02", "correction-required", "VS-03", "high"),
  reviewed("FR-AM-0005", "AS-001", "VS-05", "correction-required", "VS-04", "high"),
  reviewed("FR-AM-0006", "AS-001", "VS-02", "correction-required", "VS-03", "medium"),
  reviewed("FR-BT-0001", "AS-001", "VS-02", "correction-required", "VS-03", "medium-high"),
  reviewed("FR-BT-0002", "AS-001", "VS-02", "correction-required", "VS-03", "medium"),
  reviewed("FR-BT-0003", "AS-001", "VS-03", "correction-required", "VS-04", "medium-high"),
  reviewed("FR-BT-0004", "AS-001", "VS-03", "re-affirmed", "VS-03", "high"),
];

const REVIEW_INDEX = new Map(
  VERIFICATION_STAGE_REVIEWS.map((review) => [
    `${review.recordId}:${review.assessmentId}`,
    review,
  ]),
);

/**
 * LAD-001 — Historical Assessment Date Semantics.
 *
 * These entries are a deliberately bounded sidecar overlay. They do not
 * rewrite assessment.date in the canonical record. `value` is the public
 * trajectory chronology supported by the cited evidence; `precision`
 * prevents the overlay from implying more temporal certainty than the
 * evidence can carry.
 *
 * FR-AM-0001 is the historical reference implementation. The separately
 * authorised 18 October 2026 AI-0008 repair qualifies one converter date;
 * this does not authorise a corpus-wide date migration. The separately
 * authorised 19 October pilot qualifies three additional AS-001 dates;
 * its receipt preserves the distinction between an inherited literal and
 * a demonstrated converter substitution. No replacement issue date is inferred.
 */
export const HISTORICAL_EFFECTIVE_DATES = [
  {
    recordId: "FR-QE-0002",
    assessmentId: "AS-001",
    value: "date uncertain (legacy)",
    precision: "unknown",
    basis: ["IN-005"],
    note: "The original assessment names IN-005 as its trigger, but its actual issue date is unverified. The retained HTML already contains 2024-01-15; the July 2026 review treats this cohort as notional. Preserve the stored date without presenting it as a verified assessment or state-entry date. Operator-authorised date pilot, 19 October 2026; receipt: LEGACY-DATE-PILOT-STEP-5B-2026-10-19.",
  },
  {
    recordId: "FR-AM-0003",
    assessmentId: "AS-001",
    value: "date uncertain (legacy)",
    precision: "unknown",
    basis: ["IN-004"],
    note: "The original assessment names IN-004 as its trigger, but its actual issue date is unverified. The retained HTML already contains 2024-01-15; the July 2026 review treats this cohort as notional. Preserve the stored date without presenting it as a verified assessment or state-entry date. Operator-authorised date pilot, 19 October 2026; receipt: LEGACY-DATE-PILOT-STEP-5B-2026-10-19.",
  },
  {
    recordId: "FR-BT-0004",
    assessmentId: "AS-001",
    value: "date uncertain (legacy)",
    precision: "unknown",
    basis: ["IN-003"],
    note: "The original assessment names IN-003 as its trigger, but its actual issue date is unverified. The retained HTML already contains 2024-01-15; the July 2026 review treats this cohort as notional. Preserve the stored date without presenting it as a verified assessment or state-entry date. Operator-authorised date pilot, 19 October 2026; receipt: LEGACY-DATE-PILOT-STEP-5B-2026-10-19.",
  },
  {
    recordId: "FR-QE-0003",
    assessmentId: "AS-001",
    value: "date uncertain (legacy)",
    precision: "unknown",
    basis: ["IN-005"],
    note: "Original HTML records ISSUED: 2024-01-15 and triggering INST-005, but no contemporaneous issue packet verifies that date. The retained AS-001 assessment references the later Google Willow 2024 evidence. IN-005 identifies the assessment's cited trigger, not its issuance date. Preserve the canonical stored date; do not infer an issue date from Willow's publication. FIP-A02 four-record LAD-001 preparation, 15 November 2026; implementation subject to separate approval.",
  },
  {
    recordId: "FR-QE-0008",
    assessmentId: "AS-001",
    value: "date uncertain (legacy)",
    precision: "unknown",
    basis: ["IN-003"],
    note: "Original HTML records ISSUED: 2024-01-15 and triggering INST-003, without independent proof of the actual issue date. AS-001 references Google Willow evidence published later in 2024. The cited instance identifies the evidential trigger only, not a valid issue date. Preserve the stored literal and historical stage interpretation; do not invent a replacement date. FIP-A02 four-record LAD-001 preparation, 15 November 2026; implementation subject to separate approval.",
  },
  {
    recordId: "FR-AI-0001",
    assessmentId: "AS-001",
    value: "date uncertain (legacy)",
    precision: "unknown",
    basis: ["IN-005"],
    note: "Original HTML records ISSUED: 2024-01-15 and triggering INST-005; no original issue date was verified. The retained AS-001 discusses o3's ARC-AGI result publicised in December 2024. IN-005 names the source trigger, not the issue date. Preserve the canonical stored value and the historical assessment without substituting the announcement date. FIP-A02 four-record LAD-001 preparation, 15 November 2026; implementation subject to separate approval.",
  },
  {
    recordId: "FR-QE-0005",
    assessmentId: "AS-001",
    value: "date uncertain (legacy)",
    precision: "unknown",
    basis: ["IN-003"],
    note: "Original HTML records ISSUED: 2024-01-15 and triggering INST-003; original issue date remains unverified. The retained AS-001 also cites NIST's finalisation of post-quantum standards in August 2024. IN-003 is the recorded trigger, while that subsequent NIST evidence cannot date the earlier assessment. Preserve the stored literal and do not reconstruct a new issue date. FIP-A02 four-record LAD-001 preparation, 15 November 2026; implementation subject to separate approval.",
  },
  {
    recordId: "FR-AI-0002",
    assessmentId: "AS-001",
    value: "date uncertain (legacy)",
    precision: "unknown",
    basis: ["IN-005"],
    note: "The retained original FR_AI_0002_LLM_knowledge_work_utility.html records ISSUED: 2024-01-15 and triggering INST-005, but no contemporaneous institutional issue receipt authenticates the day. IN-005 (the knowledge-work customer-service study) identifies an evidentiary trigger rather than an assessment issue date. The original source and 13 December 2026 F1-04 review classify actual AS-001 issuance as unknown. Preserve the stored canonical date and separate record-opened metadata; do not infer a replacement from source-event timing. F1-04 exact-ID display-only qualification authorised by the operator on 13 December 2026; implementation pending separate merge and deployment acceptance.",
  },
  {
    recordId: "FR-AM-0002",
    assessmentId: "AS-001",
    value: "date uncertain (legacy)",
    precision: "unknown",
    basis: ["IN-004"],
    note: "The retained original FR_MF_0002_anomalous_excess_heat.html records ISSUED: 2024-01-15 and triggering INST-004, but does not independently establish the actual assessment issuance date. The 2019 Berliner/Google investigation is the named evidence trigger, not evidence that AS-001 was issued on 15 January 2024. The 13 December 2026 F1-04 individual source review confirms UNKNOWN issuance. Preserve the raw date, distinct claim opening, judgement and stage; do not invent an issue date. F1-04 exact-ID display-only qualification authorised by the operator on 13 December 2026; implementation pending separate merge and deployment acceptance.",
  },
  {
    recordId: "FR-BT-0001",
    assessmentId: "AS-001",
    value: "date uncertain (legacy)",
    precision: "unknown",
    basis: ["IN-003"],
    note: "The retained original FR_BT_0001_senolytics_lifespan_extension.html records ISSUED: 2024-01-15 and triggering INST-003. The cited senolytic trial results span 2022–24 and do not authenticate a specific institutional issue day. The 13 December 2026 F1-04 source review finds no independent issue-date evidence. Preserve the archival 2024-01-15 value, separate record-opened date and two later same-day 2026 assessments; do not reconstruct an unsupported date. F1-04 exact-ID display-only qualification authorised by the operator on 13 December 2026; implementation pending separate merge and deployment acceptance.",
  },
  {
    recordId: "FR-QE-0004",
    assessmentId: "AS-001",
    value: "date uncertain (legacy)",
    precision: "unknown",
    basis: ["IN-004"],
    note: "The retained original FR_QE_0004_below_threshold_error_correction.html records ISSUED: 2024-01-15 and triggering INST-004, yet present AS-001 text relies on Google Willow below-threshold evidence publicised later in 2024. That conflicts with attribution of this version of the text to January 2024 but does not establish its first issue or amendment date. Preserve the stored literal, IN-004 trigger, canonical judgement and later assessments; do not replace the issue date with Willow publication. F1-04 exact-ID display-only qualification authorised by the operator on 13 December 2026; implementation pending separate merge and deployment acceptance.",
  },
  {
    recordId: "FR-AI-0008",
    assessmentId: "AS-001",
    value: "date uncertain (legacy)",
    precision: "unknown",
    basis: ["IN-001", "IN-002", "IN-003", "IN-004"],
    note: "The July 2026 ratification identifies 2024-01-15 as a common converter fallback, not a verified assessment or operation date. The historical stage interpretation is retained; no exact replacement chronology is asserted. Authorised coherence repair, 2026-10-18.",
  },
  {
    recordId: "FR-AM-0001",
    assessmentId: "AS-001",
    value: "Mar 1989",
    precision: "month",
    basis: ["IN-001"],
    note: "The originating claim was publicly asserted at the March 1989 Pons–Fleischmann press conference.",
  },
  {
    recordId: "FR-AM-0001",
    assessmentId: "AS-002",
    value: "Apr–Nov 1989",
    precision: "range",
    basis: ["IN-003", "IN-004"],
    note: "Major controlled replication failures accumulated from April 1989 and the first DOE review formalised the negative expert assessment in November 1989.",
  },
  {
    recordId: "FR-AM-0001",
    assessmentId: "AS-003",
    value: "2004 or earlier",
    precision: "upper-bound-year",
    basis: ["IN-006"],
    note: "The second DOE review documents that the claim was already in a collapsed state by 2004; the wording deliberately avoids inventing a sharper transition date.",
  },
];

const HISTORICAL_DATE_INDEX = new Map(
  HISTORICAL_EFFECTIVE_DATES.map((entry) => [
    `${entry.recordId}:${entry.assessmentId}`,
    entry,
  ]),
);

export function getVerificationStageReview(recordId, assessmentId) {
  return REVIEW_INDEX.get(`${recordId}:${assessmentId}`) ?? null;
}

export function getHistoricalEffectiveDate(recordId, assessmentId) {
  return HISTORICAL_DATE_INDEX.get(`${recordId}:${assessmentId}`) ?? null;
}

export function applyVerificationStageReview(recordId, assessment) {
  const review = getVerificationStageReview(recordId, assessment.id);
  const historicalEffectiveDate = getHistoricalEffectiveDate(recordId, assessment.id);

  // Preserve the canonical Observatory assessment date while allowing public
  // trajectory consumers to use a separately governed historical chronology.
  // All current date consumers already pass through this accessor, so the
  // Verification Matrix, State Warrant and record-lineage timeline remain on
  // one chronology without record-specific rendering branches.
  const baseAssessment = historicalEffectiveDate
    ? {
        ...assessment,
        recordedDate: assessment.date,
        date: historicalEffectiveDate.value,
        historicalEffectiveDate: { ...historicalEffectiveDate },
      }
    : { ...assessment };

  if (!review) return baseAssessment;

  const effectiveStage = review.reconstructedStage ?? assessment.verificationStage;
  return {
    ...baseAssessment,
    verificationStage: effectiveStage,
    verificationStageProvenance: {
      storedStage: assessment.verificationStage,
      effectiveStage,
      disposition: review.disposition,
      confidence: review.confidence,
      reviewDate: review.reviewDate,
    },
  };
}
