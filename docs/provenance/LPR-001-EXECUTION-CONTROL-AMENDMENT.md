# LPR-001 — Execution control amendment
Date: 2026-12-23. Status: operator-authorised pilot; general activation pending independent acceptance.
Scope: WP-01 and D111 pilot only. Existing deterministic queue, transactional persistence, scientific correction approval and normal Record Review boundaries remain unchanged.

## Verification controls
Separate accessibility from integrity. Retain prior verification only when an attributable receipt establishes depth sufficient for the exact unchanged claim. Historical PASS alone is insufficient. Every cycle attempt DOI/arXiv metadata and version checks, including correction/retraction indicators where available. Record unavailable checks as monitoring limitations, never as unchanged confirmation. A temporary access failure is nonblocking only with adequate prior verification and no known material discrepancy. Changed source or claim triggers targeted revalidation. Missing or inadequate verification remains REVIEW REQUIRED. Full text is required where abstract or metadata cannot support the claim. Never claim fresh inspection from retained or externally reported verification.

## Receipt extension
Extend existing docs/reviews/LPR-001-D*-*.json aggregate receipt with mandatory sources array, one entry per cited source (including unresolved sources). Each entry records instanceId, sourceId, sourceUrl, reviewer, verificationDate (null if unknown), sourceVersion, verificationDepth (metadata/abstract/partial_text/full_text/none), locator, inspectedMaterial, verifiedFinding, claimFingerprint (SHA-256 of exact instance wording; null if unavailable with reason), metadataCheck (date, status, observed metadata/version, correction/retraction check and limitations), accessibility, disposition (fresh/retained/externally_reported/unresolved), and limitations. Null unknowns explicitly; no invented locators, dates, hashes or inspection. Externally reported findings require attributable receipt and sufficient depth before retention. Preserve prior receipts. Record aggregate verified/enriched/unverifiable counts and discrepancies. PASS requires all bounded claims adequately supported; no silent material repairs or new scientific admission.

## Transaction
Persist receipt, governed marker and regenerated queue manifest in same branch/PR for completed review. Verify branch, successful CI, merge and canonical readback. For incomplete review preserve a clearly labelled pilot receipt without advancing marker or queue. Retry prior failed persistence before new selection. Keep daily automation enabled. No bulk migration or new service.

## Activation
Pilot on FR-AM-0003 D111; backfill organically only after independent acceptance and saved automation instruction update verified. Until then existing automation remains unchanged. Metadata checks are mandatory workflow attempts, not a claim that a dedicated resolver exists.
