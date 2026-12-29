# LPR final receipt schema — R1 (D116 onward)

R1 is an additive CI gate. Existing D115-and-earlier receipts are exempt from receipt checks; existing mutation and assessment objects are protected regardless of their age.

## Canonical file and schema

Store each final receipt at `docs/reviews/LPR-001-D<day>-<recordId>-<YYYY-MM-DD>-FINAL.json`. A final receipt uses exactly the following keys, with no extras (JSON object key order is immaterial):

| Field | Type / requirement |
|---|---|
| schemaVersion | literal `LPR-FINAL-1` |
| reviewId | canonical `LPR-001-D116` or later; globally unique |
| recordId | canonical Frontier Record ID |
| reviewDate | actual calendar date YYYY-MM-DD |
| provenanceOutcome | `verified`, `pass_after_correction`, `discrepancies_corrected`, or `discrepancies_found` |
| provenanceRepairStatus | respectively `not_required`, `completed`, `completed`, or `pending` |
| auditor, reviewer | nonblank named identities, distinct after trimming and case normalization |
| instances | array of audited evidence objects, one for each canonical instance |

An evidence object has exactly these keys:

| Field | Requirement |
|---|---|
| instanceId | canonical IN-NNN |
| description | exact stored instance description at closing |
| claimFingerprint | SHA-256 hex of the exact UTF-8 description using scripts/lpr-claim-fingerprint.js |
| disposition | verified, corrected, or unresolved |
| sources | array of source audit objects in canonical source order |

A source audit object has exactly `kind`, `reference`, `status`, `depth`, and `finding`. The first entry, when present, represents the exact nonblank legacy sourceReference string (kind `sourceReference`); then include each canonical sources[] object, unmodified and in order (kind `structured`). Explicit no-source placeholders are not citations. The reference reproduces the stored value, including any locator, DOI, URL or quote fields. Each status is `verified` or `unresolved`. Depth and finding are nonblank strings describing the actual access depth and bounded verification finding or unresolved reason. Do not treat duplicated summary references as new independent scientific evidence.

No source may be omitted or duplicated. An evidence entry with no source or with any unresolved source must have unresolved disposition. Neither `verified` nor `pass_after_correction` permits unresolved or sourceless evidence. Source status is an auditor assertion, not automated scientific truth; CI checks coverage, structure and consistency, not source retrieval or the substance of the review.

The currently marked review receipt must match the record's four governed marker fields and every stored instance claim and source. Once issued, a D116+ final receipt is immutable; if subsequent evidence changes invalidate its coverage, a new review and receipt are required. A superseded receipt remains in place and is checked for structural validity and immutability against the comparison commit; at the transition its coverage is also checked against the previous record. New orphan receipts are rejected. D115-and-earlier receipts are not rewritten or migrated. The independent reviewer must verify the actual identity and source findings.

## Change gate

CI checks the canonical corpus against the PR event's base SHA (checked-out PR merge snapshot) or push event's before SHA (previous main tip, including multi-commit pushes). Checkout fetches full history. An absent, zero or unavailable comparison commit is fatal. No fallback to HEAD or skip is allowed.

Existing mutation entries must be an exact suffix of the new mutation array, with unique IDs. Existing assessments must be an exact prefix of the new assessment array, with unique IDs. The gate preserves legacy ordering as-is rather than sorting it. Each added, removed or altered evidence instance must be named explicitly by its IN-NNN token in a newly prepended mutation's field/from/to/note. Other record-field changes, including appended assessments or evidence ordering, must have a new mutation. Record removal and regression of a D116+ review marker are rejected. New records require admission mutations covering their evidence IDs. Existing structural validators still run.

The R1 gate runs separately in CI via `node scripts/validate-r1-integrity.js` with `R1_COMPARISON_SHA` provided by the event. It is not part of local prebuild (which has no event comparison SHA); the mandatory workflow step fails on any missing comparison commit. The npm test list includes the R1 regression suite.
