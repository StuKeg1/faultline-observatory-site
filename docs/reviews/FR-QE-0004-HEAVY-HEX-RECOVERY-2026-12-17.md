# FR-QE-0004 — historical integrity recovery, 17 December 2026

**Status:** Implementation preparation authorised by operator (“Agreed.execute” following the explicit IN-012/M-024 proposal on 17 December). Draft PR; independent acceptance, separate merge authorisation and production verification outstanding. No new admission or assessment.

## Provenance and identifier collision

- [10 October 2026 controlling cycle receipt](https://docs.google.com/document/d/137xKATK71LgDLxq94JvcPJLIhoGZbjWYkpqi05HlLCQ/edit): approved INSTANCE ONLY, authorised implementation, previously verified live; original post-selection and component-exclusion bounds retained.
- [Original immutable commit c39f7c3](https://github.com/StuKeg1/faultline-observatory-site/commit/c39f7c346a7e4e0887d0099f3bbba3a8c8c6f21f): IN-011 and M-019.
- [Deletion commit fc8c04e](https://github.com/StuKeg1/faultline-observatory-site/commit/fc8c04e49a283cf8b7ca727946f54cb1fdc53465): both objects removed in an unrelated homepage change.
- [Pinned pre-repair record](https://github.com/StuKeg1/faultline-observatory-site/blob/874913ee41a66de727bb5813f66f8101b279dfb8/src/data/records/FR-QE-0004.js): IN-011 now identifies Helios; M-019 identifies D65. Neither is renumbered or overwritten.
- IN-012 restores the complete historical instance exactly except its identifier. M-024 records the actual date of restoration, maps the previous identifiers and references the immutable original mutation. The historical AS-004 reference in the original evidence is intentionally retained; current AS-005 continues to govern.
- No new assessment, state/stage, mechanism, lineage, claim or open-question edit. D97 reviewed the eleven then-present instances; the restored IN-012 is not claimed to have passed D97. A later separately governed provenance check can cover it.

## Verification and constraints

Local Node exact-object comparison: PASS. Original historical instance equals restored IN-012 with ID substitution only. Removing IN-012 and M-024 reconstructs the complete pinned baseline record exactly; both ID namespaces remain unique; 12 instances, 5 unchanged assessments, AS-005 RESOLVING / VS-04. Canonical mutation history is append-only, with the new log row newest first.

SHA-256 over JSON.stringify(record/object), not Git blob hashes:
- pre-repair record: `aa9b035f0ba785089799b7a25005cb80ba0348718fbd7de9c605c133d989fe4e`
- proposed record: `d5990f6a195a330d7c454f3615cc813d8000fadc0609d168bbaec3bc35b800e3`
- restored instance: `9727e21c806c0aadba1026219c0b80d0bd1d8aae711dd1c11bfdb1fbfce4de95`
- M-024: `0041b5ec81c4b0a1fe971fc55438744964c5bd4316854f42d0dfeb3793fe407a`

Regression tests preserve the prior frozen checkpoint hashes by reversing only the exact two restored objects before historical checks. M-024 remains fail-closed for homepage eligibility, following the PR #307 precedent; it is not a fresh scientific admission.

Required before merge: full repository CI, independent object-diff and preview/MCP verification, explicit independent acceptance and separate operator merge approval. After merge: verify production IN-012 and M-024, unchanged AS-005 and existing IN-011/M-019. No X publication authorised; source discovery is a separate decision.


## 18 December 2026 — post-merge closure addendum

Supersedes the initial preparation status above without rewriting the historical receipt. [PR #383](https://github.com/StuKeg1/faultline-observatory-site/pull/383) merged on 17 December at `73219355bd4355bcaa11eff897176dfb87f4b10d`; CI run 50129435659 passed at reviewed head. Independent acceptance and merge authorisation were operator-confirmed, not a separately retrieved reviewer artifact.

- Production verification PASS on 18 December, by direct public-web retrieval of [FR-QE-0004](https://faultlinewatch.com/the-record/fr-qe-0004/): M-024 (dated 17 December), IN-012 and later IN-011 and M-019 visible; latest assessment AS-005 RESOLVING / VS-04 preserved, 12 evidence entries.
- Canonical exact-match recheck PASS: original c39f7c3 IN-011 and current main IN-012 matched text exactly after substituting only the identifier (record blob `28224460a4db342bbc2f2cee448321950fb9b546`).
- PR #383 post-merge verification checklist marked complete. Historical restoration CLOSED.

### Separate bounded provenance check — IN-012 only

Sources: [arXiv:2610.11658](https://arxiv.org/abs/2610.11658), version 1 dated 8 October 2026; [author-group publication listing](https://skku-qctg.github.io/publications/); [version-labelled manuscript preview](https://paperity.org/p/387719884/error-corrected-memory-and-logic-on-a-heavy-hex-superconducting-qubit-processor). The abstract and opening text were retrieved through indexed search/preview; arXiv direct HTML/PDF retrieval was unavailable in the web tool. Indexed manuscript section summaries support the finer quantitative details but are not substitutes for raw full-manuscript inspection.

Checks: source identity/date/DOI; 156-qubit IBM Boston heavy-hex device and dynamic compass code; conditioned memory improvement up to approximately 35%; stability error improvement up to 56%; lattice-surgery Bell fidelity exceeding 77% after pre-selection and 97% only with added logical-gap post-selection; component exclusion, noise-informed decoding, leakage and selection caveats. All retained headline values and conditions are consistent with accessible source material. The paper's scope is device-level experiments, not evidence establishing the record's d≥11 scalable logical-error suppression and matched physical versus logical comparison. No discrepancy confirmed and no correction recommended. This is a bounded source-fidelity check (abstract, version-labelled preview, and indexed section context), not a comprehensive full-manuscript methods audit, formal D97 rerun or independent replication. Preserve the historical AS-004 reference, current AS-005, D97 coverage, all evidence and other fields. No scientific corpus edit or provenance-marker advance authorised.

Follow-up: a full source-method check can be incorporated at the next governed provenance review if required; no restoration blocker remains.
