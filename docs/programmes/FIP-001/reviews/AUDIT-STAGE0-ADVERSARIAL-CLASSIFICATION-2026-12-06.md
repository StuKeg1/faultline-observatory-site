# FIP-001 Stage 0 — Fresh adversarial classification review

**Date:** 6 December 2026 · **Reviewer:** ChatGPT, fresh check of source and programme control evidence.  
**Independence limitation:** This review was performed by the same assistant system involved in preparing the draft. It is an **internal adversarial QA**, not independent external acceptance.  
**Review target:** PR #326, register v1.0, 111-row evidence crosswalk, 50-row priority source review and 111-row disposition matrix. **Current branch head after corrections:** `addc1d26440eb64b6ab15ce92e679b692d451fa3`.  
**Baseline canonical source:** `main@76e0e49f84cbc08b76deedcf51420ba958f95c69` (unchanged throughout this review).

## Acceptance tests

| Gate | Observation | Assessment |
|---|---|---|
| Complete item preservation | Register, evidence crosswalk and disposition matrix each carry 111 unique IDs. Includes the original nine F6 findings and original Step 5/8 controls, plus the December 10+14. | PASS — identifier coverage |
| Existing FIP provenance | Existing `FINDINGS.csv`, BACKLOG and accepted A01/A02/A03/A04/A05/B02/D02, conditional D01, published B01 and deferred C01 are cross-referenced. Prior scope limitations remain expressed. | PASS — documented lineage; not 111 item-level current deployment validation |
| Provisional disposition for every ID | Every row has a workstream and handling category; the corrected matrix distinguishes evidence-testing obligations from optional implementation proposals. | PASS — provisional classification |
| Red-team challenge to classifications | Found 14 classifications which confused verification duties or already implemented scopes with strategic choices, including STEP-5, F3-05, F3-06, F3-04, F3-09, F3-10, F3-13, F4-03, Q8, M1, M2, M3, M5, F6-05. Corrected on isolated branch. | PASS — corrections committed |
| Evidence citation integrity | Found N1 link wrongly formatted as a GitHub blob to a non-existent file; replaced with GitHub main-branch and rulesets API links. | PASS — this defect corrected; full link crawl not performed |
| Date population | 32/32 canonical record files inspected: 25 legacy `openedDate` literals and 25 matching AS-001 dates, six other contemporary dates, plus special S4 reconstructed FR-QE-0001. Existing A02 overlays separately accepted. | PASS — pinned source-only census |
| Scientific and methodological bounds | No FCIF/record/assessment/instance changes. No publication of unratified rates. Optional second reviewer, newsletter, DOI, schema or rebuild remains optional. | PASS — documentation-only |
| Production and MCP identity | `https://faultlinewatch.com/deployment.json` and `https://mcp.faultlinewatch.com/health` not retrievable from web tool; direct container curl failed DNS lookup. | UNVERIFIED — do not imply live parity |
| Separate independent reviewer | None available in this execution. | NOT MET — independent acceptance outstanding |
| Operator's explicit Stage 0 ratification | The operator authorised execution of the next bounded action, not explicit acceptance of this reviewed disposition matrix. | NOT MET — ratification outstanding |

## Material review corrections: rationale

1. **F3-04**: About governance statements are present. The proposed external panel is strategic; these must not be merged into a simple `optional` verdict for the entire original disclosure finding.
2. **F3-05 / F3-06**: Test pressure-state transition consistency and the rescoping history first; do not declare research-integrity allegation optional merely because a new state-transition rule would require authorisation.
3. **F3-09 / F3-10 / F3-13 / F6-05**: An externally published candidate register, new appraisal rubric, mandatory sponsor fields and external assessor are choices. Verification of the existing selection/evidence provenance control remains a required audit disposition.
4. **F4-03 / Q8**: Verify the political pilot's actual indexed footprint before choosing whether to exclude, label or integrate.
5. **M1 / M2 / M3 / M5**: Preserve partially or previously implemented capabilities and verify residual claims. Do not require an entire redesign or second-assessor programme by treating roadmap recommendations as defects.
6. **STEP-5**: Source-level December follow-up exists, but live technical verification is still due; correcting this from strategic to later-stage verification prevents accidental loss of a core workstream.
7. **N1**: Evidence of absent protection is in GitHub's main branch and rulesets API, not an invented `GitHub` file path.

## Review outcome and next decision

**Verdict: CONDITIONAL RECOMMENDATION TO RATIFY THE STAGE 0 *PLAN*, NOT A CLAIM OF EXTERNAL INDEPENDENT ACCEPTANCE.**

The proposed 111-reference programme has passed an internal adversarial consistency review after 14 classification fixes and the N1 link repair. No confirmed defect was silently deleted, but not every source-level issue has been independently established: 61 IDs still lack a *new* item-specific source verification, and live acceptance tests remain explicitly assigned to later stages.

Stage 0 can be accepted as a **controlled inventory, prioritised investigation and authorisation-boundary plan** if the operator approves this narrower acceptance meaning and a genuinely separate reviewer confirms the register or the operator explicitly waives that external-review requirement. Stage 0 must **not** be represented as every underlying allegation verified or repaired, or as production/MCP parity established.

**Recommended next action:** seek operator decision on accepting the Stage 0 programme baseline subject to documented verification in later stages; independently review prior to any N1 production changes. Keep PR #326 draft/unmerged until that decision, and keep INF-CF-001 separate.
