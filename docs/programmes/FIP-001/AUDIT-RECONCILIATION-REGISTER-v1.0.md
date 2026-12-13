# Faultline Observatory — Audit Reconciliation Register v1.0

**Created:** 6 December 2026 · **State:** **Stage 0 ACCEPTED by explicit operator ratification on 6 Dec; documentation PR #326 still draft/unmerged; Stage 1 N1 not authorised.** No implementation approval implied  
**Baseline repository `main`:** [`76e0e49f`](https://github.com/StuKeg1/faultline-observatory-site/commit/76e0e49f84cbc08b76deedcf51420ba958f95c69) (6 Dec 14:14 GMT)  
**Source A:** [Original 15 November audit and its red-team corrections](https://docs.google.com/document/d/1AHmt-Snc4RSHaDzbT41feH6Kdp7FnAdUrYf9nuk40lU/edit)  
**Source B:** Operator-provided “Delta audit: Faultline Observatory, 6 Dec 2026” and “STEP 5 of 8” (conversation attachment `Pasted markdown(1).md`).  
**Source C:** Subsequent 6 December correction against `main`, including concessions on governance, weekly Institutional Health, directory search, PATHFINDER 2, reconstruction date mechanism and historical feed placement.

## Control objective and governance

Reconcile *every* original finding and recommendation with the corrected follow-up and actual source/deployment evidence. Repair real institutional controls and demonstrable defects. Preserve FCIF, scientific record provenance, evidence-admission authorisations and the distinction between time-indexed claim assessments and binary fact-check verdicts. Do not automatically promote growth ideas, legal structures, external panels, newsletters, DOI datasets or AI discovery experiments to mandatory requirements.

**Five workstreams:** WS-01 Institutional integrity and change control; WS-02 Historical evidence and provenance; WS-03 Public clarity and reader experience; WS-04 Technical assurance and accessibility; WS-05 Reach, discoverability and measurement.

**Six sequential programme stages:** Stage 0 reconcile and ratify register → 1 safeguards → 2 historical evidence and reader-facing integrity → 3 technical verification and repairs → 4 discoverability and measurement → 5 independent programme acceptance.

**Source hierarchy:** A finding about code must cite pinned `main`; one about live behaviour must independently cite the current `/deployment.json` commit and direct live behaviour; one about MCP must independently cite MCP deployment commit. Stored/cached tool output cannot be silently described as live. GitHub CI success does not itself establish Pages deployment success.

**Closure rules:** Each row must ultimately record a primary audit locator, correcting observation, disposition, severity, workstream, source commit, implementation PR + SHA (or not applicable), Pages/MCP deployment SHA if relevant, test/verification receipt, operator decision, and accepted/deferred/withdrawn date. The row table here is an **inventory with provisional dispositions**, not a declaration that 111 items are independently verified.

**Disposition vocabulary:** `Implemented in source` needs deployed verification and acceptance; `Partially implemented` needs finite residual scope; `Unreconciled` means evidence outstanding, not evidence of absence; `Decision` is optional until operator authorisation; `Withdrawn` persists for traceability; `Positive` is preserved, not a remediation.

## Programme priority register

| Priority | Work | Type | Acceptance gate |
|---|---|---|---|
| 1 | N1 approval-before-merge, protected main, approved-ID preservation | Control | Test permitted standing-authorised and forbidden changes; document enforcement and exception path |
| 2 | Q4 / F3-01 dating provenance | Evidence | Reconcile record/date populations and establish date taxonomy before any bulk relabelling; web, trajectories, mutations, MCP agree |
| 3 | N2 process language and N6 glossary | Public clarity | Historical audit trail untouched; rendered summaries understandable and vocabulary consistent |
| 4 | F5-01/F5-09 accessibility; F5-05 Google Fonts; F5-06/07 headers/performance | Verification then bounded repair | Known production SHA, axe + keyboard/mobile, actual network/font requests and HTTP headers, baseline metrics |
| 5 | Q9 / F4-05, F5-02/F5-03 and indexing | Measured discovery | Human-filtered analytics and Search Console baseline; precision-preserving title/schema experiments |
| 6 | All remaining findings, options and positives | Reconciliation | 111/111 receive independently reviewable resolution, explicit deferral or rejected-with-reason receipt |

**Separate dependency:** INF-CF-001 redundant Worker is not this programme. PR #325 is a separate documentation receipt; scheduled deletion *decision* 5 January 2027; no Worker deletion, DNS or MCP modification authorised by this register.

## Complete item inventory (111 source references)

**Interpretation:** The 60 F1–F4/F6 entries reproduce the original report's numbered finding propositions in shortened form. The 25 Q/M/S entries are *roadmap options*, not automatically defects. N1–N10 are follow-up deltas; F5-01–F5-14 are Step 5 technical findings. Original source descriptions are not updated to rewrite history; corrections are in the final column. This inventory is not an acceptance log.

| ID | Original source | WS | Original severity | Original claim or recommendation | Reconciled provisional state | Scope / next verification |
|---|---|---|---|---|---|---|
| F1-01 | 15 Nov finding | WS-02 | High | The same facts differ across pages [OBSERVED]. FR-AM-0005 has 2 assessments and VS-04 on its record page, 3 on the directory, and 4 with VS-05 on the trajectories page and MCP sample. /programmes/ says AM 7 and BT 5 records, while the trajectories page says 8  | Partially implemented | Original mixed-build diagnosis confounded by cached pages; compare deployed commit |
| F1-02 | 15 Nov finding | WS-02 | Medium | /programmes/ meta description says “Five observation programmes”, but the page lists four. | Unreconciled; inspect source and live | Locate PR, current source, live build and acceptance evidence |
| F1-03 | 15 Nov finding | WS-02 | Medium | /public-record/ shows FR-AI-0007 with a “31-month assessment gap”, but its history has four assessments (latest 2026-10-03). | Unreconciled; inspect source and live | Locate PR, current source, live build and acceptance evidence |
| F1-04 | 15 Nov finding | WS-02 | Medium | 20 of 32 records share the baseline date 2024-01-15, which predates the first institutional note (2026-06-10). | Partially implemented | Reconstruction date taxonomy and affected record population are not yet reconciled |
| F1-05 | 15 Nov finding | WS-02 | Medium | Directory filter includes “Audit (legacy)” as a state. The methodology lists six states only. | Open candidate | Locate PR, current source, live build and acceptance evidence |
| F1-06 | 15 Nov finding | WS-03 | Medium | Four overlapping browse entry points, and no per-Programme Reading Rooms despite /welcome/. | Unreconciled; inspect source and live | Locate PR, current source, live build and acceptance evidence |
| F1-07 | 15 Nov finding | WS-03 | Medium | /evidence-trajectories/ repeats the generic link text “Read the complete Frontier Record” for all 32 records. The page is also so long that my fetch tool truncated it. | Verification needed | Locate PR, current source, live build and acceptance evidence |
| F1-08 | 15 Nov finding | WS-03 | Low | Typo on /welcome/ (“neets”). | Open candidate | `neets` typo confirmed in `Welcome.jsx` |
| F1-09 | 15 Nov finding | WS-02 | Medium | Changelog entries cite review receipts in repo paths (docs/reviews/…). The record page says review documentation is not published on the site. | Partially implemented | Locate PR, current source, live build and acceptance evidence |
| F1-10 | 15 Nov finding | WS-05 | Low | A search for the brand returned unrelated “Faultline” projects, with no hits from the domain. A quoted-phrase search surfaced it. | Unreconciled; inspect source and live | Locate PR, current source, live build and acceptance evidence |
| F2-01 | 15 Nov finding | WS-03 | High | No search on any page; directory has filters only (/, /the-record/) [OBSERVED] | Partially implemented | Directory q-search exists; site-wide search is separate option |
| F2-02 | 15 Nov finding | WS-03 | High | “Escalating” defined as increasing confidence or increasing pressure (/methodology/); 12 of 32 records carry it | Partially implemented | Locate PR, current source, live build and acceptance evidence |
| F2-03 | 15 Nov finding | WS-03 | High | /the-record/fr-am-0005/: two stage values, an asterisk on stage provenance, mutation counts, internal codes, a caveat-first “Why this state?”, and the 2026-06-29 assessment text repeated in State Warrant and Lineage | Partially implemented | Locate PR, current source, live build and acceptance evidence |
| F2-04 | 15 Nov finding | WS-03 | Medium | State definitions only on /methodology/; “How to Read” guide only in footer [OBSERVED] | Implemented in source; verify acceptance | Locate PR, current source, live build and acceptance evidence |
| F2-05 | 15 Nov finding | WS-03 | Medium | Primary nav has 5 items. Welcome, Trajectories, Programmes, Directory, Changelog and Guides appear only in footer or body links | Open candidate | Locate PR, current source, live build and acceptance evidence |
| F2-06 | 15 Nov finding | WS-03 | Medium | Observatory / Public Record / The Record / Records Directory / Frontier Record naming; /notes/ under “Reading Room”; Programme (4) vs Frontier (5) filters | Unreconciled; inspect source and live | Locate PR, current source, live build and acceptance evidence |
| F2-07 | 15 Nov finding | WS-03 | Medium | Records tag instances supportive/contesting/partial/neutral; EN-001 blurb names Primary/Secondary/Contested/Counter weights (/reading-room/) [INFERRED mismatch] | Unreconciled; inspect source and live | Locate PR, current source, live build and acceptance evidence |
| F2-08 | 15 Nov finding | WS-03 | Medium | Codes BN, RM, AT, CM, OQ, IN, AS, LPR and GP appear publicly; not defined on pages read | Implemented in source; verify acceptance | Locate PR, current source, live build and acceptance evidence |
| F2-09 | 15 Nov finding | WS-03 | Medium | /evidence-trajectories/: position = stage, x = sequence not time, dashed vs dotted rings; all 32 histories on one very long page | Verification needed | Locate PR, current source, live build and acceptance evidence |
| F2-10 | 15 Nov finding | WS-03 | Medium | Whole-card links, repeated “Read the complete Frontier Record” ×32, arrow glyphs (/, /the-record/, /evidence-trajectories/) | Verification needed | Locate PR, current source, live build and acceptance evidence |
| F2-11 | 15 Nov finding | WS-04 | Medium | Two nav blocks per page in markup | Reframed / source check | Inactive mobile nav appears adequately hidden; live keyboard check pending |
| F2-12 | 15 Nov finding | WS-03 | Medium | No cite control, “data as of” stamp, previous/next or related-records on FR-AM-0005 | Implemented in source; verify acceptance | Locate PR, current source, live build and acceptance evidence |
| F2-13 | 15 Nov finding | WS-03 | Low-Med | Homepage lacks the “Latest Developments” feed the changelog says it carries (appears on /public-record/) | Partially implemented | Home feed deliberately relocated; stale changelog sentence, not missing feature |
| F2-14 | 15 Nov finding | WS-02 | Low-Med | “closed” status but reassessed on 2026-09-20 and 2026-10-30 (/the-record/fr-am-0005/, /evidence-trajectories/) | Implemented in source; verify acceptance | Locate PR, current source, live build and acceptance evidence |
| F2-15 | 15 Nov finding | WS-02 | Low | Template drift: footer MCP label varies across pages | Unreconciled; inspect source and live | Locate PR, current source, live build and acceptance evidence |
| F2-16 | 15 Nov finding | WS-03 | Low | Mutation log: prior and current value columns mostly “—”; raw codes | Verification needed | Locate PR, current source, live build and acceptance evidence |
| F2-17 | 15 Nov finding | WS-03 | Low | Contact is a JS-decoded email link; no form or fallback seen | Verification needed | Locate PR, current source, live build and acceptance evidence |
| F3-01 | 15 Nov finding | WS-02 | High | 20 records’ AS-001 dated 2024-01-15 cite Willow (2024-12-09) and o3 (2024-12-20); /evidence-trajectories/ | Partially implemented | 25 stored 2024-01-15 literals; nine AS-001 LAD-001 qualifications, 16 AS-001 unqualified; opening-date reconstruction is a separate field population |
| F3-02 | 15 Nov finding | WS-02 | High | First-cycle audits corrected or withdrew legacy instances in ~80% of reviewed records [ESTIMATED]; /institutional-changelog/ | Partially implemented | Review yield decreased; do not impose automatic provenance-review cap |
| F3-03 | 15 Nov finding | WS-01 | High | Homepage says records are “never rewritten”; changelog shows instance text edited in place (reference_corrected, provenance_correction); prior values live in repo receipts | Implemented in source; verify acceptance | Correction language and mutation history implemented |
| F3-04 | 15 Nov finding | WS-01 | High | Single operator; no COI, funding or AI-use statement on About or Welcome | Decision, not mandate | About disclosures implemented; panel is optional |
| F3-05 | 15 Nov finding | WS-01 | High | 26 of 28 multi-assessment records reaffirmed; states retained after evidence was withdrawn (e.g. FR-AI-0003 to FR-AI-0008) | Open candidate | Locate PR, current source, live build and acceptance evidence |
| F3-06 | 15 Nov finding | WS-01 | Medium | FR-QE-0001 state changed by rescoping, no new evidence | Verification needed | Locate PR, current source, live build and acceptance evidence |
| F3-07 | 15 Nov finding | WS-01 | Medium | VS-04 on counter-simulation (QE-0001); VS-05 on collapsed claims and a single-RCT workflow (AM-0001/0005, AI-0008); AM-0005 flipped VS-04↔VS-05 | Partially implemented | Stage semantics substantially reconciled; source examples to confirm |
| F3-08 | 15 Nov finding | WS-03 | Medium | Collapsed has no positive counterpart; headline “yet” framing; Escalating ambiguity | Decision, not mandate | Locate PR, current source, live build and acceptance evidence |
| F3-09 | 15 Nov finding | WS-01 | Medium | No search protocol or selection log; 10 absences incl. in-scope genomics, energy, frontier physics | Open candidate | Locate PR, current source, live build and acceptance evidence |
| F3-10 | 15 Nov finding | WS-01 | Medium | No per-instance risk-of-bias or certainty rating; EN-001 weights unread | Open candidate | Locate PR, current source, live build and acceptance evidence |
| F3-11 | 15 Nov finding | WS-02 | Medium | o3 87.5% given without compute qualifier; Zhao “fidelity” overstated (corrected); Berliner misattribution (corrected) | Verification needed | Locate PR, current source, live build and acceptance evidence |
| F3-12 | 15 Nov finding | WS-03 | Medium | ~20% of assessments are about provenance or stage corrections [ESTIMATED]; assessment grade level ~18 | Partially implemented | Locate PR, current source, live build and acceptance evidence |
| F3-13 | 15 Nov finding | WS-01 | Medium | Instance-level independence and funding not consistently surfaced (e.g. NHS-Galleri funded by GRAIL; Microsoft/Quantinuum authors) | Open candidate | Locate PR, current source, live build and acceptance evidence |
| F3-14 | 15 Nov finding | WS-03 | Low-Med | No right-of-reply or corrections-request policy for named claimants (Google, D-Wave, GRAIL) | Implemented in source; verify acceptance | Locate PR, current source, live build and acceptance evidence |
| F4-01 | 15 Nov finding | WS-01 | High | Single operator; no team, funding or independence page; AI use disclosed only in an external comment (/about/, third-party blog) | Implemented in source; verify acceptance | About includes funding, COI, AI-use and approval authority |
| F4-02 | 15 Nov finding | WS-01 | High | No privacy policy, terms or content licence in nav or footer of 12 pages read; Cloudflare analytics in use; contact is an obfuscated email | Open candidate | Site-wide privacy/terms/licence require separate verification |
| F4-03 | 15 Nov finding | WS-01 | Medium | An unlisted political-reporting pilot exists; page unread; the owner described AI-assisted classification in an external comment | Decision, not mandate | Locate PR, current source, live build and acceptance evidence |
| F4-04 | 15 Nov finding | WS-03 | Medium | About says “not for general news readers”; homepage cards use plain-language questions; MCP and X outreach reach other groups | Decision, not mandate | Locate PR, current source, live build and acceptance evidence |
| F4-05 | 15 Nov finding | WS-05 | Medium | Only published metric is unfiltered (1,866 clients, 2,439 views for the week); bots included | Partially implemented | 30 Nov generated weekly Health source; metric includes crawlers |
| F4-06 | 15 Nov finding | WS-05 | Medium | Brand collides with unrelated “Faultline” projects; few third-party mentions found; acquisition appears owner-driven | Open candidate | Locate PR, current source, live build and acceptance evidence |
| F4-07 | 15 Nov finding | WS-02 | Medium | No “Cite this record” or reuse guidance (FR-AM-0005) | Implemented in source; verify acceptance | Locate PR, current source, live build and acceptance evidence |
| F4-08 | 15 Nov finding | WS-01 | Medium | X account replies to authors of tracked papers with assessments; no stated right-of-reply or corrections policy; automation status unknown | Implemented in source; verify acceptance | Locate PR, current source, live build and acceptance evidence |
| F4-09 | 15 Nov finding | WS-01 | Low-Med | MCP data fresher than web pages for the same record (FR-AM-0005); machine users and human readers see different states | Verification needed | Locate PR, current source, live build and acceptance evidence |
| F4-10 | 15 Nov finding | WS-01 | Low | Traffic transparency page is a trust positive but gives no breakdown (per page, per source, humans vs bots) | Unreconciled; inspect source and live | Locate PR, current source, live build and acceptance evidence |
| Q1 | 15 Nov roadmap | WS-01 | Recommendation | Governance page: roles, funding (even “self-funded”), COI policy, AI-use statement | Implemented in source; verify acceptance | Corrected from Not done: governance disclosed on About |
| Q2 | 15 Nov roadmap | WS-01 | Recommendation | Privacy notice, terms, content licence, corrections and right-of-reply policy, contact/corrections form | Partially implemented | Corrections policy live, full legal baseline unresolved |
| Q3 | 15 Nov roadmap | WS-02 | Recommendation | Rebuild all pages from one data snapshot; add “data as of”; fix known count and label errors | Partially implemented | Decide whether this recommendation is obligatory or optional; find evidence |
| Q4 | 15 Nov roadmap | WS-02 | Recommendation | Relabel baseline assessments as “baseline reconstructed (date unverified)” | Partially implemented | 25 stored 2024-01-15 literals; nine AS-001 qualified by LAD-001 (eight uncertain, one historical date), 16 unqualified; openedDate to be audited independently |
| Q5 | 15 Nov roadmap | WS-03 | Recommendation | Inline state and stage definitions; direction cue on “Escalating”; glossary for codes | Partially implemented | Decide whether this recommendation is obligatory or optional; find evidence |
| Q6 | 15 Nov roadmap | WS-03 | Recommendation | “Cite this record” block (record ID, assessment ID, date, permalink) | Implemented in source; verify acceptance | Cite feature exists; URLs remain living records |
| Q7 | 15 Nov roadmap | WS-05 | Recommendation | Brand disambiguation in titles and meta | Unreconciled; inspect source and live | Decide whether this recommendation is obligatory or optional; find evidence |
| Q8 | 15 Nov roadmap | WS-01 | Recommendation | Decide on the political pilot: label experimental, integrate into scope, or remove | Decision, not mandate | Decide whether this recommendation is obligatory or optional; find evidence |
| Q9 | 15 Nov roadmap | WS-05 | Recommendation | Human-filtered analytics, Search Console and Bing Webmaster Tools | Partially implemented | Health cadence operational; human-filtered measurement unresolved |
| Q10 | 15 Nov roadmap | WS-04 | Recommendation | Run Step 5 technical SEO audit and live mobile/accessibility tests | Verification needed | Decide whether this recommendation is obligatory or optional; find evidence |
| M1 | 15 Nov roadmap | WS-03 | Recommendation | Site search; directory sort by state and stage; related records and prev/next | Partially implemented | Directory search exists; other search/navigation proposals remain |
| M2 | 15 Nov roadmap | WS-03 | Recommendation | Redesign record page: plain verdict plus three bullets, audit tab, deduplicated text; simplify trajectories; fix link naming; accessibility audit | Partially implemented | Decide whether this recommendation is obligatory or optional; find evidence |
| M3 | 15 Nov roadmap | WS-01 | Recommendation | Reliability programme: publish a legacy-audit summary and error rate; second assessor on a sample; transition rules; stage definitions with examples | Partially implemented | Provenance audits run regularly; summary/external assessor decisions remain |
| M4 | 15 Nov roadmap | WS-01 | Recommendation | External review panel (3–5 experts); sponsor and independence field on every instance | Decision, not mandate | Decide whether this recommendation is obligatory or optional; find evidence |
| M5 | 15 Nov roadmap | WS-01 | Recommendation | Lightweight appraisal rubric displayed per instance | Open candidate | Decide whether this recommendation is obligatory or optional; find evidence |
| M6 | 15 Nov roadmap | WS-05 | Recommendation | Newsletter or RSS, per-record follow, press page, claim-and-evidence submission form with triage rules | Partially implemented | Decide whether this recommendation is obligatory or optional; find evidence |
| M7 | 15 Nov roadmap | WS-05 | Recommendation | Cross-link records to Quantum Advantage Tracker, Metaculus and Hindsight | Decision, not mandate | Decide whether this recommendation is obligatory or optional; find evidence |
| M8 | 15 Nov roadmap | WS-01 | Recommendation | “Considered but not admitted” register and coverage roadmap | Decision, not mandate | Decide whether this recommendation is obligatory or optional; find evidence |
| S1 | 15 Nov roadmap | WS-01 | Recommendation | Choose two funding streams with safeguards; publish an annual report | Decision, not mandate | Decide whether this recommendation is obligatory or optional; find evidence |
| S2 | 15 Nov roadmap | WS-04 | Recommendation | Database-backed, API-first architecture; one source of truth for web and MCP | Decision, not mandate | Decide whether this recommendation is obligatory or optional; find evidence |
| S3 | 15 Nov roadmap | WS-01 | Recommendation | Legal entity or fiscal sponsor; advisory board; editorial standards; annual external audit | Decision, not mandate | Decide whether this recommendation is obligatory or optional; find evidence |
| S4 | 15 Nov roadmap | WS-01 | Recommendation | Expand to about 60 records, with programme syntheses for AM and BT | Decision, not mandate | Decide whether this recommendation is obligatory or optional; find evidence |
| S5 | 15 Nov roadmap | WS-05 | Recommendation | Versioned open dataset with DOI, CC BY licence and structured data | Decision, not mandate | Decide whether this recommendation is obligatory or optional; find evidence |
| S6 | 15 Nov roadmap | WS-01 | Recommendation | Invite an independent audit of state transitions; formal partnerships | Decision, not mandate | Decide whether this recommendation is obligatory or optional; find evidence |
| S7 | 15 Nov roadmap | WS-01 | Recommendation | Claimant right-of-reply workflow | Implemented in source; verify acceptance | Right-of-reply policy live; response target optional |
| F5-01 | 6 Dec Step 5 | WS-04 | High | Source-confirmed: FrontierRecord lacks main landmark and source-wide skip link not found; live axe/keyboard scope verification remains | Verification / decision pending | Stage 3 repair candidate for record main landmark/skip link; live axe, keyboard and mobile scope checks before claiming WCAG outcomes |
| F5-02 | 6 Dec Step 5 | WS-05 | High | Record titles long and label-first | Verification / decision pending | Measure Search Console baseline then bounded question-first tests |
| F5-03 | 6 Dec Step 5 | WS-05 | Medium–high | Structured data appears limited to homepage | Verification / decision pending | Evaluate semantically appropriate Breadcrumb/Article/Dataset; no automatic ClaimReview |
| F5-04 | 6 Dec Step 5 | WS-05 | Medium–high | Political pilot and event pages allegedly indexed | Verification / decision pending | Verify source, sitemap, live response, then scope/indexing decision |
| F5-05 | 6 Dec Step 5 | WS-04 | Medium | Google Fonts CSS import in tokens.css | Source verified; measure live | Confirmed source; inspect browser requests, subsets and privacy, then weigh self-hosting |
| F5-06 | 6 Dec Step 5 | WS-04 | Medium | Security headers not configured in source _headers | Verification / decision pending | Inspect live Cloudflare headers before recommending changes |
| F5-07 | 6 Dec Step 5 | WS-04 | Medium | Potentially heavy corpus/trajectories content | Verification / decision pending | Measure Lighthouse/CrUX before splitting bundles |
| F5-08 | 6 Dec Step 5 | WS-05 | Medium | No llms.txt and no confirmed MCP registry listing | Verification / decision pending | Optional experiment; prioritise indexing and content integrity |
| F5-09 | 6 Dec Step 5 | WS-04 | Medium | Possible ARIA-tabs, motion and focus issues | Verification / decision pending | Live axe, keyboard and reduced-motion test |
| F5-10 | 6 Dec Step 5 | WS-05 | Low–medium | Notes/pages sitemap URLs lack lastmod | Verification / decision pending | Confirm robust modification timestamp source |
| F5-11 | 6 Dec Step 5 | WS-05 | Low–medium | Redirect hops and canonical/og:url inconsistencies | Verification / decision pending | Verify emitted HTML and redirects |
| F5-12 | 6 Dec Step 5 | WS-05 | Low | Shared OG preview image | Verification / decision pending | Strategic option governed by distribution evidence |
| F5-13 | 6 Dec Step 5 | WS-04 | Low | Faint colour token may fail contrast if applied to text | Verification / decision pending | Check rendered usage before treating as WCAG failure |
| F5-14 | 6 Dec Step 5 | WS-05 | Low | No explicit AI-crawler policy | Verification / decision pending | Align with any agreed licence and rights policy |
| N1 | 6 Dec delta | WS-01 | High | Unauthorised-before-merge incidents and unprotected main | Open control repair | Stage 1 evidence-only: identify alleged approve-after-merge incidents by PR/SHA, enumerate automated main writers (including weekly analytics), standing authority and bot PR/bypass options; merging to main triggers Pages/MCP release |
| N2 | 6 Dec delta | WS-03 | Medium | Reader-facing text contains proposed FIP/PR/process prose | Open control repair | Stage 2: preserve A02-E01/E02 and A03 accepted ISC annotations; distinguish historical source from current rendered process copy, with no silent rewriting |
| N3 | 6 Dec delta | WS-05 | Withdrawn | Institutional Health alleged stale since 9 Nov | Withdrawn | Withdraw: source generated 30 Nov for 22–29 Nov; unfiltered clients remain issue |
| N4 | 6 Dec delta | WS-01 | Medium | Higher volume of mutations and reviews | Verification / decision pending | Monitor workload and review yield; do not automatically cap provenance reviews |
| N5 | 6 Dec delta | WS-03 | Medium | Some substantive entries tagged UNKNOWN | Verification / decision pending | Reconcile actual admissions and corresponding feed classification entry by entry |
| N6 | 6 Dec delta | WS-03 | Medium | Escalating/Collapsed descriptions diverge | Verification / decision pending | Compare Methodology and How-to-Read at same commit |
| N7 | 6 Dec delta | WS-02 | Low–medium | Citations use living rather than immutable snapshot URLs | Verification / decision pending | Decide provenance model before building snapshots |
| N8 | 6 Dec delta | WS-01 | Low–medium | No fixed response target or appeals panel | Verification / decision pending | Optional governance decision; not necessarily a defect |
| N9 | 6 Dec delta | WS-02 | Positive | Stage confidence and evidence-since-assessment explanations | Positive / preserve | Preserve current effective approach |
| N10 | 6 Dec delta | WS-05 | Positive | Improved state-aware meta descriptions | Positive / preserve | Preserve; verify deployment parity |

| F6-01 | 15 Nov Step 6 | WS-05 | Original finding | Quantum Advantage Tracker overlap | Verify/adapt as applicable | Legacy FIP classification E/VERIFY; reconcile original Step 6 and accepted decisions |
| F6-02 | 15 Nov Step 6 | WS-05 | Original finding | Competitive differentiation | Verify/adapt as applicable | Legacy FIP classification E/ADAPT; reconcile original Step 6 and accepted decisions |
| F6-03 | 15 Nov Step 6 | WS-01 | Original finding | Governance peer comparison | Verify/adapt as applicable | Legacy FIP classification B/ADAPT; reconcile original Step 6 and accepted decisions |
| F6-04 | 15 Nov Step 6 | WS-05 | Original finding | Reach and discovery estimates | Verify/adapt as applicable | Legacy FIP classification D/VERIFY; reconcile original Step 6 and accepted decisions |
| F6-05 | 15 Nov Step 6 | WS-01 | Original finding | Independent reliability review | Verify/adapt as applicable | Legacy FIP classification B/ADAPT; reconcile original Step 6 and accepted decisions |
| F6-06 | 15 Nov Step 6 | WS-05 | Original finding | Funding model | Strategic/deferred | Legacy FIP classification F/DEFER; reconcile original Step 6 and accepted decisions |
| F6-07 | 15 Nov Step 6 | WS-05 | Original finding | AI answer-engine use | Verify/adapt as applicable | Legacy FIP classification D/ADAPT; reconcile original Step 6 and accepted decisions |
| F6-08 | 15 Nov Step 6 | WS-05 | Original finding | Metaculus links | Strategic/deferred | Legacy FIP classification E/DEFER; reconcile original Step 6 and accepted decisions |
| F6-09 | 15 Nov Step 6 | WS-05 | Original finding | Hindsight partnership | Strategic/deferred | Legacy FIP classification E/DEFER; reconcile original Step 6 and accepted decisions |
| STEP-5 | 15 Nov audit limitation | WS-04 | Not run in original | Technical SEO and AI discoverability step not performed originally | Follow-up audit completed source-level review | 6 Dec F5-01–F5-14 require individual validation; live tests still missing |
| STEP-8 | 15 Nov red-team corrections | WS-01 | Controlling source qualification | CH-01 through CH-24 qualify the original audit | Apply as interpretive constraints | Do not overwrite original audit assertions; preserve red-team corrections |

## C1 verified historical-date populations — controlling Stage 2 baseline

Pinned source: `main@76e0e49f84cbc08b76deedcf51420ba958f95c69`, `src/data/verificationStageReviews.js` (`HISTORICAL_EFFECTIVE_DATES`) and `src/data/records/FR-*.js`. The *stored literals* and the *display/projection qualifications* are not the same quantity.

- **25 of 32 records** store `claim.openedDate = 2024-01-15` **and** `AS-001.date = 2024-01-15`; these literal fields are retained.
- **Nine** of the 25 have **AS-001 qualified by LAD-001**. Eight use `date uncertain (legacy)`: `FR-QE-0002`, `FR-AM-0003`, `FR-BT-0004` (19 October pilot); `FR-QE-0003`, `FR-QE-0008`, `FR-AI-0001`, `FR-QE-0005` (four-record A02 accepted 17 November); and `FR-AI-0008` (18 October repair). **FR-AM-0001 is different:** its overlay uses actual historical date expressions (e.g. `Mar 1989`, `Apr–Nov 1989`, `2004 or earlier`), **not** an uncertainty label.
- **Sixteen AS-001 dates remain unqualified by LAD-001**: `FR-AI-0002`, `FR-AI-0003`, `FR-AI-0004`, `FR-AI-0005`, `FR-AI-0006`, `FR-AI-0007`; `FR-AM-0002`, `FR-AM-0004`, `FR-AM-0005`, `FR-AM-0006`; `FR-BT-0001`, `FR-BT-0002`, `FR-BT-0003`; `FR-QE-0004`, `FR-QE-0006`, `FR-QE-0007`.
- **Separate opening-date review:** all 25 `openedDate` literals require their own field semantics/provenance analysis. Do not infer that nine AS-001 overlays change `openedDate`.
- **Separate reconstruction:** `FR-QE-0001` has approximate `openedDate = 2024-01-01` and S4 effective reconstruction date 2026-06-11, **not** an AS-001 LAD-001 qualification.
- The accepted A02 four-record scope and prior pilot/repair overlays remain unchanged. **No canonical date rewriting** follows from this documentary reconciliation.

## Corrections controlling this version

1. **Governance Q1/F3-04/F4-01:** About discloses operator responsibility, self-funding, AI use and conflicts; auditor's `Not done` finding was wrong. Separate legal terms/licensing remain open to verification.
2. **Institutional Health N3:** auditor's claim of a 9 Nov stuck update withdrawn; source includes a weekly generation dated 30 Nov. Reported clients remain unfiltered, so audience measurement is still limited.
3. **Search M1/F2-01:** Directory search exists; site-wide search, sorting and related-record navigation are distinct choices.
4. **PATHFINDER 2 N5:** IN-009/AS-005 admission is real; earlier D68 non-admission was historically correct. Tag and feed exclusion require exact event-level comparison.
5. **Dating Q4/F3-01:** 25 records hold 2024-01-15 in both openedDate and AS-001. Nine AS-001 dates are **qualified by LAD-001** (eight uncertain legacy dates and one FR-AM-0001 historical chronology); **16 AS-001 remain unqualified**. openedDate and FR-QE-0001's approximate S4 reconstruction are separate provenance populations. Preserve accepted A02 overlays.
6. **Homepage feed F2-13:** deliberate relocation, so remedy is stale text, not automatically restoring a feature.
7. **Change control N1:** main unprotected, rulesets absent at baseline; build-time validators do exist. Approval enforcement is the unresolved part and must respect standing authorisations.
8. **Google Fonts F5-05:** `src/styles/tokens.css` imports Google font CSS (IBM Plex families). Live external requests/performance still need measurement.
9. **Original scorecards:** original ~5.0 on ten dimensions, follow-up revised ~5.6 on eleven. They are ordinal, methodologically non-comparable and are not programme acceptance criteria.

## Stage 0 finite acceptance checklist

- [x] Confirm 111 source references against original FIP FINDINGS.csv, original audit, corrected 6-Dec source and the STEP-5/STEP-8 control references. Any further unnumbered finding discovered in later review requires an explicit register amendment.
- [x] For each of 111 rows assign a provisional disposition, workstream and explicit stage or documented no-residual closure; preserve original FIP triage and link [Stage 0 Disposition Matrix](AUDIT-STAGE0-DISPOSITION-MATRIX-2026-12-06.md). The [23-item Operator Decision Log](AUDIT-STAGE0-OPERATOR-DECISION-LOG-2026-12-06.md) makes Stage 2 exit the decision gate. Checked against all 111 matrix rows after C3, with current-source/production testing still deferred to named stages.
- [ ] Retrieve deployed Pages `/deployment.json` and MCP `deploymentCommit` where direct protocol access permits. This remains a **verification limitation**, not grounds to declare an unrelated source finding defective or to block Stage 0 planning classification.
- [ ] Inspect FIP and relevant earlier PR receipts without conflating records, documentation, infrastructure or production acceptance.
- [ ] Agree explicit defer/reject rationale for growth and advisory proposals; preserve source recommendations but avoid mandate inflation.
- [ ] A **separate independent reviewer** checks [50 priority source inspections](AUDIT-STAGE0-PRIORITY-SOURCE-VERIFICATION-2026-12-06.md), [111-row disposition matrix](AUDIT-STAGE0-DISPOSITION-MATRIX-2026-12-06.md) and source/receipt exceptions; operator then explicitly accepts baseline. No Stage 1 implementation before that gate.

## Stage 0 execution supplements

- [23 strategic decisions — Stage 2 exit Operator Decision Log](AUDIT-STAGE0-OPERATOR-DECISION-LOG-2026-12-06.md)
- [111-row evidence crosswalk](AUDIT-STAGE0-EVIDENCE-CROSSWALK-2026-12-06.md)
- [50 priority source inspections, including exact 32-record date census](AUDIT-STAGE0-PRIORITY-SOURCE-VERIFICATION-2026-12-06.md)
- [111-row provisional classification and staging matrix](AUDIT-STAGE0-DISPOSITION-MATRIX-2026-12-06.md)
- [Stage 0 acceptance-readiness receipt](receipts/AUDIT-STAGE0-2026-12-06-READINESS-REVIEW.md)

**Stage 0 status:** inventory and planning classifications complete; independent review + operator ratification pending. Production identity and future live technical tests expressly remain unverified. Stage 0 accepts a *controlled work programme*, not 111 already-fixed defects.

## Fresh internal review and acceptance boundary

A fresh adversarial review found and corrected **14 provisional classification errors** and repaired the N1 evidence link. The written [Stage 0 adversarial review](reviews/AUDIT-STAGE0-ADVERSARIAL-CLASSIFICATION-2026-12-06.md) recommends accepting the *controlled plan* conditionally, not treating every original finding as technically established. Because the same assistant conducted the review, it does **not** satisfy the separate independent-review gate. Operator ratification or an explicit gate change is still required; later live tests remain allocated to their stages.

## Stage 0 independent review correction checkpoint

Claude's separate-session review of PR #326 (`10d440f`) issued **REJECT / REWORK — bounded** with four acceptance blockers C1–C4 and additional C5–C11. This amendment resolves the documentation text of C1/C3 and records the additional requirements; the separate reviewer has **not yet rechecked the corrected branch**. The live-/audit-source limitations remain explicit. **Current controlling status: Stage 0 ACCEPTED as controlled baseline after Claude's ACCEPT WITH EXPLICIT NON-BLOCKING RESIDUALS re-check at efeaf488 and explicit operator ratification. PR #326 not merged; Stage 1 N1 not authorised.**

C9–C11 are named non-blocking residuals: N2 must preserve A02-E01/E02 and A03 ISC public clarifications; the political pilot and D01 diagnostic references must be cross-linked across workstreams; the previous review receipt title 'Independent' is historical but is qualified as same-assistant QA. These are not hidden closures.

## Stage 0 formal ratification

The founder/operator explicitly ratified Stage 0 on 6 December 2026, **including C9–C11, R1–R3 and all external review limitations**. See [ratification receipt](receipts/AUDIT-STAGE0-2026-12-06-OPERATOR-RATIFICATION.md). This is acceptance of the *programme baseline*, not approval to merge PR #326, begin N1, or declare any outstanding findings repaired. Subsequent merge and Stage 1 evidence-only authority remain separate decisions.

## Session continuation contract

At every meaningful checkpoint report: current stage / WS; latest independently accepted receipt; completed vs outstanding findings; material deviations or detours; current blockers; next *one* bounded action. When a side investigation ends, reconcile its findings back here. No auto-merges, scientific record changes or unapproved programme scope expansion.

**Current programme status (v1.0):** Stage 0 **formally ratified** by operator, PR still unmerged; **1/6 stages accepted**. Inventory **111/111 references captured**; **0/111 newly closure-accepted by this programme baseline** (earlier bounded acceptance receipts remain in force). Next: final documentation PR diff/CI checks and separate operator merge authorisation; only thereafter seek separate N1 evidence-only authority. 

## Version history

- **v1.0 operator ratification — 6 December 2026:** Stage 0 formally accepted with reviewer caveats and C9–C11/R1–R3; merge and N1 work remain separately gated.

- **v1.0 C1–C8 remediation — 6 December 2026:** corrected 25/9/16 AS-001 baseline and separate opening-date cohort, bounded A01 acceptance, 111 explicit stages and 23-item operator decision gate, C4 F3-08 status; C5–C8 evidence and readiness corrections. Awaiting external narrow recheck.

- **v1.0 Stage 0 adversarial QA — 6 December 2026:** fourteen classifications corrected; N1 evidence link fixed; explicit external-review and operator-acceptance boundary retained.
- **v1.0 Stage 0 evidence/classification supplement — 6 December 2026:** 50 priority source inspections including 25/32 exact date cohort; all 111 references classified, staged and linked to a separate decision matrix. Awaiting independent review and operator acceptance.
- **v1.0 Stage 0 correction — 6 December 2026:** added missing F6-01–F6-09 and STEP-5/STEP-8 control references; initial inventory count amended to 111.
- **v1.0 — 6 December 2026:** consolidated 60 original F1–F4/F6 findings, 25 Q/M/S roadmap actions, 10 December new findings, 14 December Step 5 findings, and original STEP-5/STEP-8 controls. Corrected auditor concessions and programme controls included. Draft on isolated branch; production/main unchanged.

## 13 December 2026 — F3-12 accepted closeout and next Stage 2 selection (additive status overlay)

**F3-12 — BOUNDED INVESTIGATION ACCEPTED/CLOSED; OPTIONAL RESIDUAL.** Operator explicitly accepted the evidence-only F3-12 source verification and separately authorised merging [PR #346](https://github.com/StuKeg1/faultline-observatory-site/pull/346), now merged at `0d10ca438d31d4586f99e562bc0af90e926e9740`. The original register's `Partially implemented` describes the website's reader-aid coverage, **not an unperformed source investigation**. Actual investigation disposition: existing current-assessment reading controls partially address the issue; a remaining burden is plausible, not population-quantified. The alleged ~20% process-note share and ~18 reading grade are unverified and cannot be used as measured acceptance criteria. Any new legibility pilot is optional and separately gated by demonstrated reader task failure, exact assessment-ID/source pins, and operator authorisation. No global summary layer, historical assessment rewrite, FCIF/MCP/UI change or scientific reassessment authorised.

**Stage 2 reconciliation / selection:** Stage 0's 111-item matrix remains a frozen *allocation baseline*, not a live completion ledger. Among source-verification entries explicitly allocated to Stage 2, **F1-02 (WS-02)** is the earliest numbered eligible outstanding investigation identified in this pass; its original allegation must be reconstructed from the primary audit and checked against current source, prior acceptance receipts and pinned public/MCP behaviour before proposing a disposition. This is a **selection for evidence-only investigation**, not a finding that F1-02 fails or authority to repair it. Later Stage 2 items remain pending their individual checks; their order is not an assertion of severity. Separately, [F3-13 PR #347](https://github.com/StuKeg1/faultline-observatory-site/pull/347) is an existing *Stage 1* sponsor/independence investigation draft and must not be duplicated or counted in Stage 2.

**Boundary:** This status overlay corrects a later acceptance/merge fact while leaving the original Stage 0 historical table and original auditor claims intact. A future F1-02 source-investigation PR, if opened, requires separate acceptance; no merge, deployment or canonical data edit approved by this selection.
