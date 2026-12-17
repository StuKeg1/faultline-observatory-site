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
