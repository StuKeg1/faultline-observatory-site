# LPR-001-D99 — FR-AM-0005 bounded attribution repair proposal

**Date:** 2026-12-06  
**Status:** DRAFT — requires independent review and operator-authorised merge; not an accepted LPR closure.  
**Basis:** canonical FR-AM-0005 review mutation M-023, retained `LPR-001-D67-FR-AM-0005-2026-10-31.json` and `AM-0005-BOUNDED-ATTRIBUTION-REVIEW-2026-10-19.md`, plus fresh primary-source verification.

## Authority boundary

This proposal changes the source attributions of IN-002, IN-004, IN-005 and IN-006; corrects an already-disclaimed roadmap in IN-006's title; and proposes M-024 as an attribution-only mutation. It **does not** alter scientific descriptions, vectors, evidence dates, assessments, claim boundary, pressure state, verification stage, administrative status, admitted instances or LPR D99's `discrepancies_found/pending` state. In particular, it **does not** resolve the separate IN-001 vector inconsistency reported by D67, and cannot justify automatic provenance-completion status.

Corrections are **newly verified attribution substitutions**, not a recovered D22 or D67 source ledger. Relevant publisher pages and primary abstracts are sufficient for the bounded identities below, but inaccessible full text should not be represented as reviewed. External academic claims remain limited to the scopes described in the instance descriptions. The existing Semenok IN-007 and Song-vs-Semenok methodological uncertainty remain unchanged.

## Exact prior citation strings retained for audit

**IN-002:**
1. `Nature, ‘The search for room-temperature superconductors is heating up’ (2023)` — generic/inadequately identified.
2. `Guo et al., ‘Pressure-induced zero resistance in a three-dimensional topological material’ is not LK-99 evidence; LK-99 replication literature finds no superconducting transition` — expressly unrelated.
3. Prior sourceReference: `Nature reporting and peer-reviewed LK-99 replication studies (2023)`.

**IN-004:**
1. `Nature Physics, commentary on the LK-99 episode and standards of evidence for superconductivity claims (2023)`.
2. Prior sourceReference: `Post-LK-99 methodological commentary and replication literature`.

**IN-005:**
1. `Nature reporting and peer-reviewed replication literature on LK-99; Nature retraction notices for Dias-associated claims`.
2. Prior sourceReference: `Candidate-specific replication and retraction evidence represented in IN-001 and IN-002`.

**IN-006:**
1. `SLAC National Accelerator Laboratory, nickelate superconductivity announcement (4 Feb 2025)`.
2. `LaSc₂H₂₄ high-temperature-superconductivity preprint (submitted 29 Sep 2025)`.
3. Prior sourceReference: `Stanford/SLAC nickelate Nature publication (Dec 2024); LaSc₂H₂₄ preprint submitted 29 Sep 2025`.
4. Prior qualifiedEvent: `2025–26 activity — nickelate stabilisation, a new high-pressure record claim, and a field-wide roadmap`. The description already states that the unverified PNAS roadmap was removed.

## Verified substitution and provenance

| Instance | Replacement identity | Direct source / bounded reading |
|---|---|---|
| IN-002 | Guo, Li & Jia, *Ferromagnetic half levitation of LK-99-like synthetic samples*, Science China Physics, Mechanics & Astronomy 66, 107411 (2023), DOI 10.1007/s11433-023-2201-9 | Publisher identity and author arXiv abstract (https://arxiv.org/abs/2308.03110): soft ferromagnetism explains half levitation of **those samples**; neither Meissner effect nor zero resistance observed |
| IN-002 | Kumar, Karn et al., *Absence of Superconductivity in LK-99 at Ambient Conditions*, ACS Omega 8, 41737–41743 (2023), DOI **10.1021/acsomega.3c06096** | ACS publisher (https://pubs.acs.org/doi/10.1021/acsomega.3c06096), PMC primary text (https://pmc.ncbi.nlm.nih.gov/articles/PMC10633996/): no superconductivity in tested sample, not a universal null |
| IN-002 | *LK-99 isn’t a superconductor — how science sleuths solved the mystery*, Nature (2023) | Secondary synthesis (https://www.nature.com/articles/d41586-023-02585-7), not counted as another primary result |
| IN-004 | *Party like it’s LK-99*, Nature Physics 19, 1222 (2023), DOI 10.1038/s41567-023-02225-x | Identifiable editorial (https://www.nature.com/articles/s41567-023-02225-x), **not** a universal formal measurement policy |
| IN-005 | Two IN-001 Nature retraction notices, plus the two IN-002 primary experiments | Direct links repeated in IN-005 solely as an attributed **synthesis**; not new evidence/replication |
| IN-006 | Ko et al., *Signatures of ambient pressure superconductivity in thin film La3Ni2O7*, Nature 638, 935–940 (2025; online Dec 2024), DOI 10.1038/s41586-024-08525-3 | Publisher article (https://www.nature.com/articles/s41586-024-08525-3); onset about 26–42 K, **not room temperature**; publisher lists 31 Mar 2026 author correction |
| IN-006 | SLAC announcement of same Ko study, dated 4 Feb 2025 | Institutional communication (https://www6.slac.stanford.edu/news/2025-02-04-first-researchers-stabilize-promising-new-class-high-temperature-superconductors), **not a separate study** |
| IN-006 | Song et al., *Room-Temperature Superconductivity at 298 K in Ternary La-Sc-H System at High-pressure Conditions*, arXiv:2510.01273v2 (submitted 29 Sep, revised 6 Oct 2025), DOI 10.48550/arXiv.2510.01273 | Primary arXiv abstract/version history (https://arxiv.org/abs/2510.01273v2); single-team high-pressure **preprint claim**, not independently confirmed |

## Scoped audit disposition

- **IN-002 — proposed correction:** unrelated Guo attribution removed; two direct primary LK-99 sample studies plus identified secondary review replace generic sources.
- **IN-004 — proposed correction:** precise editorial replaces unattributed generalisation, without manufacturing a universal institutional rule.
- **IN-005 — proposed correction:** traceable retraction and replication-source lineage provided; repeated citations do **not** create new admitted studies.
- **IN-006 — proposed correction:** precise Ko/SLAC and Song sources, with publication/version distinction; obsolete roadmap removed from title only.
- **IN-001 — explicitly remains open:** D67 identified vector `contesting--data-manipulation-both-papers-retracted` as broader than its carefully limited description. No changes authorised within this bounded citation repair.
- **IN-003 and IN-007 — unchanged.**
- **D99 provenance marker — remains discrepancies_found/pending**, until independently reviewed and an authorised subsequent disposition closes every applicable discrepancy.

## Review gates

1. Independent reviewer compares old/new entry attribution and checks primary identity, dates, DOI strings, link resolution and sample-specific limitations.
2. Confirm that the full record has no assessment/claim/evidence-instance/scientific-description changes and that M-024 does not imply new evidence.
3. Run corpus validators, structural/unit tests, built-output tests, and MCP Worker typecheck.
4. Request separate operator authorisation before merge and deploy. Do **not** update LPR completion status automatically.
