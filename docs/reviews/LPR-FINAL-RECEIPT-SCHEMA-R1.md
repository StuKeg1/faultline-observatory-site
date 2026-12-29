# LPR final receipt schema — R1 (D116 onward)

R1 is an additive CI gate. Existing D115-and-earlier receipts are exempt from receipt checks; existing mutation and assessment objects are protected regardless of their age.

## Canonical file and schema

Store each final receipt at `docs/reviews/LPR-001-D<day>-<recordId>-<YYYY-MM-DD>-FINAL.json`. A final receipt uses exactly the following keys, with no extras (JSON object key order is immaterial):

| Field | Type / requirement |
|---|---|
| schemaVersion | literal `LPR-FINAL-1` |
| reviewId | canonical `LPR-001-D116` or later, no leading zeros; globally unique, strictly higher than every review number in the base corpus when the marker changes |
| recordId | canonical Frontier Record ID |
| reviewDate | actual calendar date YYYY-MM-DD |
| provenanceOutcome | `verified`, `pass_after_correction`, `discrepancies_corrected`, `discrepancies_found`, or `reviewed_with_gaps` |
| provenanceRepairStatus | respectively `not_required`, `completed`, `completed`, `pending`, or `gaps_open` |
| auditor, reviewer | nonblank named identities, distinct after trimming and case normalization |
| instances | array of audited evidence objects, one for each canonical instance |

An evidence object has exactly these keys:

| Field | Requirement |
|---|---|
| instanceId | canonical IN-NNN |
| description | exact stored instance description at closing |
| claimFingerprint | SHA-256 hex of the exact UTF-8 description using scripts/lpr-claim-fingerprint.js |
| disposition | `verified`, `corrected`, `unresolved`, `material_discrepancy`, or `unsupported_claim` (the last two denote outstanding findings) |
| finding | nonblank bounded finding or explicit gap reason; for a source-less instance identify the absence of a citation |
| sources | array of source audit objects in canonical source order |

A source audit object has exactly `kind`, `reference`, `status`, `depth`, and `finding`. The first entry, when present, represents the exact nonblank legacy sourceReference string (kind `sourceReference`); then include each canonical sources[] object, unmodified and in order (kind `structured`). Explicit no-source placeholders are not citations. The reference reproduces the stored value, including any locator, DOI, URL or quote fields. Each status is `verified` or `unresolved`. Depth and finding are nonblank strings describing the actual access depth and bounded verification finding or unresolved reason. Do not treat duplicated summary references as new independent scientific evidence.

No source may be omitted or duplicated when the marker is set. An evidence entry with no source or with any unresolved source must have unresolved disposition (or an outstanding material finding). Any `completed` or `not_required` repair status disallows unresolved sources, source-less evidence, unresolved dispositions and outstanding material findings, regardless of outcome.

## Reviewed with gaps (operator decision, 29 December 2026)

`reviewed_with_gaps / gaps_open` is a governed review outcome, **never a PASS**. At least one unresolved source or source-less evidence item must be explicitly listed, with its bounded finding or reason. All other cited sources and evidence still require coverage. Do not select this outcome for a material discrepancy or unsupported claim: they require correction or an explicit operator decision. Outstanding material discrepancies and unsupported claims must be classified as such in the receipt, not relabelled as source-access gaps; the validator rejects those classifications under reviewed_with_gaps. The auditor and independent reviewer must substantively assess the distinction; CI cannot establish scientific truth or verify their identities by itself. Reporting must keep reviewed_with_gaps separate from PASS, and a review with gaps does not imply a source was verified.

## Receipt lifecycle

Whenever any of the four governed marker fields changes from the comparison commit, including a date change on a legacy marker, the new review ID must be exactly `LPR-001-D<number>` (no leading zeros), 116 or later, and strictly higher than every review number in the base corpus. The change must introduce exactly one new valid final receipt matching record ID, review ID, date, outcome and repair status, and that receipt must cover every canonical instance and source at closing, with exact claim fingerprints.

After that transaction, the receipt is immutable in JSON content and must continue to match the four marker fields. Routine later evidence admissions and wording changes need the mutation/history checks, not a new receipt or a recheck of historical receipt coverage against later evidence. On a subsequent review the new receipt covers the then-current canonical evidence; superseded receipts remain structurally valid and unchanged but are never compared to a later record's evidence. New orphan receipts are rejected. D115-and-earlier receipts are not rewritten or migrated, and unchanged legacy markers are exempt from the new receipt requirements.

## Change gate

CI checks the canonical corpus against the PR event's base SHA (checked-out PR merge snapshot) or push event's before SHA (previous main tip, including multi-commit pushes). Checkout fetches full history. An absent, zero or unavailable comparison commit is fatal. No fallback to HEAD or skip is allowed.

Existing mutation entries must be an exact suffix of the new mutation array, with unique IDs. Existing assessments must be an exact prefix of the new assessment array, with unique IDs. The gate preserves legacy ordering as-is rather than sorting it. Each added, removed or altered evidence instance must be named explicitly by its IN-NNN token in a newly prepended mutation's field/from/to/note. Other record-field changes, including appended assessments or evidence ordering, must have a new mutation. Record removal and any marker change without a new globally advancing ID and receipt are rejected. New records require admission mutations covering their evidence IDs. Existing structural validators still run.

The R1 gate runs separately in CI via `node scripts/validate-r1-integrity.js` with `R1_COMPARISON_SHA` provided by the event. It is not part of local prebuild (which has no event comparison SHA); the mandatory workflow step fails on any missing comparison commit. The npm test list includes the R1 regression suite.
