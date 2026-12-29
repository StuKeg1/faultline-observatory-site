# R2 frozen test corpus — closed snapshot
Baseline: `1a3c0cf1da974ed044e6e4c5b1e991e718a5e55f`.

The 32 files in records/ and the corpus index are byte-for-byte Git blobs from the baseline. The historicalCheckpointTestSupport.js helper has been relocated byte-for-byte so its relative record imports now resolve exclusively to the frozen records and its original receipt paths still resolve to docs/reviews. **Closed to new functions or rewinds.** No new review may modify this snapshot, its hash list, or the closed helper. The integrity test checks every SHA-256 and exact baseline Git blob; live per-record tests protect the frozen mutation suffix and assessment prefix. This folder is outside the site source and public directories.

The test-only MCP adapter evaluates the current projection code with frozen corpus input; general MCP parity/search tests still run on live data.

## Historical test migration inventory

The following lists tests by file whose historical comparisons are now based on the snapshot (synthetic-only and source-code-only tests in those files retain their original assertions). General corpus structure, validators, queue, live MCP parity, register and Directory projections, live homepage introduction freshness, and live prerender contracts remain active.

### src/data/decemberScoutCheckpoint.test.js
Reason: historical review/receipt and exact retained evidence or history.
- 19 December admissions are exact, independently reversible append-only checkpoints
- 26 December instance admissions preserve their exact predecessors
- D115 corrections are exactly reversible and reject drift
- Issue #427 admission is an exact append that keeps the D115 marker
- D115 follow-up corrects only the IN-009 preprint date
- Issue #431 revises only IN-005 and keeps its vector

### src/data/frAi0007HistoricalContinuity.test.js
Reason: historical review/receipt and exact retained evidence or history.
- FR-AI-0007 recovers historically approved MechHypoBench objects without renumbering later history
- recovered admission preserves its original semantics and latest assessment warrant
- recovered assessment flows into public and MCP projections, without a false state transition

### src/data/frAi0008Vs04Decision.test.js
Reason: fixed record example or historical wording/projection.
- FR-AI-0008 decision is append-only, preserves VSC-001 and records dated VSC-002 resolution
- ratified VS-04 projects consistently without projecting the closed AS-004 challenge
- warrant retains the necessary rival interpretation and reproduction limits

### src/data/fipA03StageCorrections.test.js
Reason: pinned historical date, assessment or stage projection.
- FIP-A03 stage changes never create new Pressure State transitions or alter July overlays

### src/data/recordProvenanceD99.test.js
Reason: historical review/receipt and exact retained evidence or history.
- D99 attributed repairs retained and formal closure changes governance only
- IN-002 replaces unrelated Guo citation with sample-specific primary studies
- IN-004 editorial is identifiable without claiming formal policy
- IN-005 inherits retraction and replication sources without implying separate events
- IN-006 links Ko and Song primary records with corrected title
- IN-001 vector reflects two retractions without alleging established manipulation of both datasets
- D99 residual R1 lead-author correction is exact, append-only and preserves status
- D99 residual R2 canonical review document exists at exact M-025 receipt path
- D99 governance closure preserves existing science and historical trail

### src/data/provenanceIntegrity.test.js
Reason: historical review/receipt and exact retained evidence or history.
- post-24-October current records reconstruct pinned historical checkpoints exactly
- FR-BT-0001 AT-001 reclassification is receipted and remains editorial only
- FR-AI-0001 AT-001 retirement is receipted and remains editorial only
- A4 institutional-authority repair is receipted and remains editorial only
- successive source increments preserve all scientific content and prior history
- each later-record receipt restores its record exactly as it stood before
- shared-source labels preserve whole records outside their receipted metadata
- AGI consistency repair preserves evidence, judgments and prior mutation history
- current AGI explanatory fields do not reinstate withdrawn migration and architectural premises
- audited Frontier Records carry instance-level source provenance
- FR-AI-0002 retains the Day 1 correction after D32 without reassessment
- FR-AI-0001 closes D33 with bounded provenance corrections and no reassessment
- FR-QE-0007 corrects the IN-005 source conflation without changing its verdict
- practical-advantage context follows the closed Sycamore ruling without reopening it
- FR-BT-0004 distinguishes late-stage incidence, mortality and publication class
- each audited record retains the provenance repair as an editorial correction
- priority consistency repairs preserve governed evidence, judgments and history
- priority explanatory repairs retain the corrected source limits
- second consistency batch preserves evidence, judgments, metadata and bounded edit history
- second batch retains conditional event, regimen, recurrence and dated corpus boundaries
- D37 closure preserves assessments, reconstruction and all unreceipted record content
- D37 repair qualifies energy evidence and respects the existing time-indexed verdict
- clarification repairs preserve all content outside their field-level receipts
- clarifications retain faithfulness, data-access, causal-coverage and simulation distinctions
- 2026-10-12 reassessments account for admitted evidence without manufacturing transitions

### src/data/recordReading.test.js
Reason: fixed record example or historical wording/projection.
- F3-11 historical clarification is narrow, source-guarded and non-mutating
- AGI context acknowledges the completed repair only with its recorded completion
- code help is contextual and change-log labels preserve field meaning
- source-check recency is separate from the assessment and all same-day update types are retained
- latest-day assessment activity includes corrections logged under other mutation types
- dated assessment labels replace generic mutation labels and preserve record opening
- post-assessment admissions count distinct known entries without inventing a reassessment
- latest-day summaries retain mixed events and unknowns without relying on mutation order
- all current states have compact explanations and full Methodology definitions
- AI-0008 history distinguishes a recorded stage correction from unchanged axes
- history labels distinguish changes to either or both assessment axes
- same-recipient follow-up is explicit in both directions without merging entries
- clinical continuity groups NHS-Galleri reports and ER-100 milestones without changing counts
- T15 continuity qualifies both directions of a bundled report and guards its source
- MASAI reports link the same trial in both directions without implying replication
- partial publication overlap is guarded by both sources and does not erase distinct antimony evidence
- shared-source groups distinguish report reuse from experimental independence
- immune profiling is explicitly the first recipient and historical notes do not alter assessments
- editorial reading removes confusing phrases while preserving originals and reviewed stage authority
- withdrawn legacy evidence has an explicit status without guessing a citation
- reviewed entry statuses are explicit, distinct and backed by existing mutations
- correction receipt links are allowlisted and process terms get one explanation each
- partial remains an evidential relation, not a quality verdict or reassignment
- known wording revision does not inherit the elapsed age of a legacy question

### src/data/verificationStageReviews.test.js
Reason: pinned historical date, assessment or stage projection.
- October stage reconciliations preserve the ratified historical overlays and pressure states
- ratified overlay covers 34 unique assignments with preserved stored codes
- corrections affect derived interpretation without mutating assessments
- LAD-001 preserves recorded dates while deriving historical chronology for FR-AM-0001
- LAD-001 historical dates carry bounded precision and evidence-instance provenance
- three-record date pilot qualifies history while preserving every canonical record field
- FIP-A02 date-only qualification preserves canonical history and interpretation for four records
- F1-04 four approved AS-001 display dates preserve immutable canonical and current assessments
- AI-0008 stage correction preserves historical assignments without a false 2024 operation date
- historically unverified entries retain their stored stage
- non-reference records remain outside LAD-001 date semantics
- FR-QE-0001 remains outside the legacy stage overlay
- historical pending challenge remains inspectable but resolved decision does not qualify the latest assessment

### src/data/historicalDatePresentation.test.js
Reason: pinned historical date, assessment or stage projection.
- F1-04: recorded ISO date is displayed as an archival label without claiming issuance
- F1-04: all unknown AS-001 labels use one public rule without mutating any source record
- F1-04: public records expose one note per affected record and no internal legacy wording in note
- F1-04: derived date semantics remain unchanged after presentation projection

### src/data/recordCitation.test.js
Reason: fixed record example or historical wording/projection.
- record citation preserves FR ID and canonical URL
- current assessment citation uses AS-ID and assessed date, not later mutation
- same-date assessment identities remain distinct in canonical history
- legacy date never becomes a false issued date
- evidence citation identifies IN-ID and existing anchor without inventing DOI
- unknown evidence instance is not cited
- missing provenance does not fabricate stored issue dates
- metadata and all citations derive their version from the same projection
- version chooses last same-day mutation by ID, not array ordering
- no dated mutation cannot masquerade as immutable version
- metadata shows a single last-updated row, without redundant version or mutation count rows
- citation explains M-ID limitations and still retains version in citation text
- citation shortcut lives exactly once under the sidebar trajectory link and the disclosure remains after evidence
- citation section remains a closed native disclosure with keyboard focus and small-screen access

### scripts/lpr-claim-fingerprint.test.js
Reason: fixed record example or historical wording/projection.
- D111 fingerprints are consistent across sources for each instance

### scripts/validate-provenance.test.js
Reason: historical review/receipt and exact retained evidence or history.
- PA-002 admits single-source and multi-source provenance
- DOI-backed and non-academic sources share the same primitive
- legacy absence remains valid while empty provenance is rejected
- meaningless source objects and DOI resolver URLs are rejected
- MCP full-record projection inherits canonical sources without a second provenance model
- LPR completion marker requires a complete and internally consistent state
- reviewed_with_gaps is a governed non-PASS marker paired only with gaps_open

### src/data/evidenceBrief.test.js
Reason: fixed record example or historical wording/projection.
- AI-0008 displays its current stage correction, not old evidence as the latest change
- Closed is a status explanation only on the material record, not a pressure-state definition
- AM-0005 displays the assessed Du evidence, not the historical stage correction or Wu signal

### src/data/assessmentRecency.test.js
Reason: pinned historical date, assessment or stage projection.
- LAD-001 historical display dates are used by assessment recency

### src/data/compactAssessmentTrajectory.test.js
Reason: pinned historical date, assessment or stage projection.
- LAD-001 display dates flow through the compact trajectory
- single-assessment records remain outside rollout eligibility

### src/data/registerProjection.test.js
Reason: pinned historical date, assessment or stage projection.
- FR-AM-0001 changed reason uses its LAD-001 date
- stage change register uses stored assessment stages rather than reviewed stages
- stage correction is not described as a newly observed capability advance

### src/data/recordDirectory.test.js
Reason: fixed record example or historical wording/projection.
- FR-QE-0001 preserves its governed S4 baseline and append-only reassessment
- all current pressure states are supported and selectable (fixed FR-QE-0001 example only)

### src/data/mutationClassifier.test.js
Reason: fixed record example or historical wording/projection.
- five source-backed references resolve once while the lost QE assessment stays unlinked
- reviewed links fail closed when source identity or assessment date changes
- four historical stage changes qualify once on original dates; metadata corrections do not
- assessment targets resolve explanatory suffixes but reject ambiguous or missing references
- record review count transitions require one real instance increment and fail closed otherwise
- FR-QE-0004 restores the approved heavy-hex evidence under collision-free identifiers

### src/pages/recordPassportLayout.test.js
Reason: fixed record example or historical wording/projection.
- RD-001 metadata hides only Open and qualifies Closed

### src/data/mcpProjection.test.js
Reason: fixed record example or historical wording/projection.
- MCP history and search distinguish qualified display dates from retained storage dates
- MCP exposes five reviewed links and the explicit QE limitation without replacing original targets
- withdrawn AGI architecture wording is attributed to historical AS-001
- search attributes current assessment, evidence and mutation fields independently
- resolved challenge is preserved historically but absent from current public and MCP projections
- FIP-A02 four qualified historical assessment dates carry recordedDate in MCP without changing summary
- F1-04 exact-date qualifications propagate to MCP full records and historical search references

### src/data/issuanceStatusClarifications.test.js
Reason: historical review/receipt and exact retained evidence or history.
- FIP-A03 issuance annotations bind only to exact retained records, assessment IDs and mutation IDs
- FIP-A03 issue note annotations fail closed under source drift, mismatched transitions and missing targets
- FIP-A03 full MCP views expose the same annotations without altering thin summaries
- FIP-A03 issuance annotations survive newer append-only LPR markers without losing fail-closed checks
- operator name clarification is additive, exact, and exposed in full MCP and page provenance

### src/pages/frontierRecordLegacyDate.test.js
Reason: pinned historical date, assessment or stage projection.
- legacy provenance remains preserved outside the public opening label (archival record source)

## Acceptance boundary
The homepage introduction guard deliberately requires a reviewed introduction for a new assessment on FR-QE-0007, FR-BT-0004 and FR-AM-0005. That is a live publication control, not a historical test. It is not bypassed by R2. Simulations must not become canonical record/receipt/queue commits.

- evidenceBrief.test.js: Newcomer explanations are bounded to the four selected current assessments — frozen historical examples; additional live freshness assertion retained.

- scripts/prerender.test.js: record-reading repair preserves assessment authority and discloses evidence relationships (historical imaging/kidney passages only); audited record provenance is present in public static HTML — exact historical content rendered through a test-only SSR instance, live layout and general prerender tests unchanged.
