# FIP-001 — Stage 0 Evidence Crosswalk (support to Register v1.0)

**Recorded:** 6 December 2026 · **Baseline source:** `main` commit `76e0e49f84cbc08b76deedcf51420ba958f95c69`.  
**Scope:** **111/111 source references**, including 9 original F6 findings and original STEP-5/STEP-8 controls omitted from the first draft.  
**Upstream:** [Original 15 Nov full analysis](https://docs.google.com/document/d/1AHmt-Snc4RSHaDzbT41feH6Kdp7FnAdUrYf9nuk40lU/edit), [original FIP finding triage](FINDINGS.csv), 6 Dec delta/Step 5 attachment and later auditor corrections.

**Important:** Mapping an ID to an audit or a legacy receipt is *not* evidence of current deployment. `Current source` includes only paths directly re-inspected this turn. `Live observation` is a web retrieval subject to crawl-age and build-commit limitations. `Not checked` is an explicit verification gap, not a failed control. Historical receipts carry their own bounded acceptance.

| ID | Origin locator | Original FIP package / triage | Prior receipt (if available) | Current source evidence (when inspected) | Public observation (build not pinned) | Acceptance |
|---|---|---|---|---|---|---|
| F1-01 | 15 Nov original F1-01 | A / VERIFY | [bounded precedent](receipts/A01-2026-11-15.md) | Not checked | Not checked | Not accepted in this Stage 0 register |
| F1-02 | 15 Nov original F1-02 | A / VERIFY | None identified | Not checked | Not checked | Not accepted in this Stage 0 register |
| F1-03 | 15 Nov original F1-03 | A / VERIFY | None identified | Not checked | Not checked | Not accepted in this Stage 0 register |
| F1-04 | 15 Nov original F1-04 | A / VERIFY | [bounded precedent](receipts/A02-2026-11-17-FORMAL-ACCEPTANCE.md) | Not checked | Not checked | Not accepted in this Stage 0 register |
| F1-05 | 15 Nov original F1-05 | C / VERIFY | None identified | Not checked | Not checked | Not accepted in this Stage 0 register |
| F1-06 | 15 Nov original F1-06 | C / VERIFY | None identified | Not checked | Not checked | Not accepted in this Stage 0 register |
| F1-07 | 15 Nov original F1-07 | C / VERIFY | None identified | Not checked | Not checked | Not accepted in this Stage 0 register |
| F1-08 | 15 Nov original F1-08 | C / VERIFY | None identified | src/pages/Welcome.jsx:62 (neets) | Not checked | Not accepted in this Stage 0 register |
| F1-09 | 15 Nov original F1-09 | B / ADAPT | None identified | Not checked | Not checked | Not accepted in this Stage 0 register |
| F1-10 | 15 Nov original F1-10 | D / VERIFY | [bounded precedent](receipts/D01-2026-11-17-CONDITIONAL-CLOSURE.md) | Not checked | Not checked | Not accepted in this Stage 0 register |
| F2-01 | 15 Nov original F2-01 | C / VERIFY | None identified | src/pages/TheRecord.jsx (directory search controls) | https://faultlinewatch.com/the-record/ — q-search observed, index cache age uncertain | Not accepted in this Stage 0 register |
| F2-02 | 15 Nov original F2-02 | C / ADOPT | [bounded precedent](reviews/C01-2026-11-19-G1-INITIAL-EVIDENCE.md) | Not checked | Not checked | Not accepted in this Stage 0 register |
| F2-03 | 15 Nov original F2-03 | C / ADAPT | [bounded precedent](reviews/C01-2026-11-19-G1-INITIAL-EVIDENCE.md) | Not checked | Not checked | Not accepted in this Stage 0 register |
| F2-04 | 15 Nov original F2-04 | C / VERIFY | None identified | Not checked | Not checked | Not accepted in this Stage 0 register |
| F2-05 | 15 Nov original F2-05 | C / VERIFY | None identified | Not checked | Not checked | Not accepted in this Stage 0 register |
| F2-06 | 15 Nov original F2-06 | C / ADAPT | None identified | Not checked | Not checked | Not accepted in this Stage 0 register |
| F2-07 | 15 Nov original F2-07 | B / VERIFY | None identified | Not checked | Not checked | Not accepted in this Stage 0 register |
| F2-08 | 15 Nov original F2-08 | C / ADOPT | None identified | Not checked | Not checked | Not accepted in this Stage 0 register |
| F2-09 | 15 Nov original F2-09 | C / ADAPT | None identified | Not checked | Not checked | Not accepted in this Stage 0 register |
| F2-10 | 15 Nov original F2-10 | C / VERIFY | [bounded precedent](reviews/C01-2026-11-19-G1-INITIAL-EVIDENCE.md) | Not checked | Not checked | Not accepted in this Stage 0 register |
| F2-11 | 15 Nov original F2-11 | C / VERIFY | None identified | src/components/SiteNav.jsx (mobile nav) | Not checked | Not accepted in this Stage 0 register |
| F2-12 | 15 Nov original F2-12 | D / ADOPT | [bounded precedent](receipts/D02-2026-11-20-PROTOTYPE-ACCEPTANCE.md) | src/components/RecordCitation.jsx | https://faultlinewatch.com/the-record/fr-am-0005/ — Cite present (6 Dec crawl, build unverified) | Not accepted in this Stage 0 register |
| F2-13 | 15 Nov original F2-13 | C / VERIFY | None identified | src/pages/InstitutionalChangelog.jsx:65 (stale feed wording) | Not checked | Not accepted in this Stage 0 register |
| F2-14 | 15 Nov original F2-14 | C / ADAPT | None identified | Not checked | Not checked | Not accepted in this Stage 0 register |
| F2-15 | 15 Nov original F2-15 | A / VERIFY | [bounded precedent](receipts/A01-2026-11-15.md) | Not checked | Not checked | Not accepted in this Stage 0 register |
| F2-16 | 15 Nov original F2-16 | C / ADAPT | None identified | Not checked | Not checked | Not accepted in this Stage 0 register |
| F2-17 | 15 Nov original F2-17 | B / VERIFY | None identified | Not checked | Not checked | Not accepted in this Stage 0 register |
| F3-01 | 15 Nov original F3-01 | A / ADAPT | [bounded precedent](receipts/A02-2026-11-17-FORMAL-ACCEPTANCE.md) | src/data/verificationStageReviews.js (date overlays) | Not checked | Not accepted in this Stage 0 register |
| F3-02 | 15 Nov original F3-02 | A / ADAPT | [bounded precedent](receipts/A05-2026-11-17-INTERNAL-ACCEPTANCE.md) | Not checked | Not checked | Not accepted in this Stage 0 register |
| F3-03 | 15 Nov original F3-03 | A / ADOPT | [bounded precedent](receipts/A04-2026-11-16-POSTMERGE-ACCEPTANCE.md) | Not checked | https://faultlinewatch.com/about/ — dated correction vocabulary present | Not accepted in this Stage 0 register |
| F3-04 | 15 Nov original F3-04 | B / ADAPT | [bounded precedent](reviews/B01-G1-FACT-VERIFICATION-LEDGER-2026-11-17.md) | src/pages/About.jsx:62-70 | Not checked | Not accepted in this Stage 0 register |
| F3-05 | 15 Nov original F3-05 | B / VERIFY | None identified | Not checked | Not checked | Not accepted in this Stage 0 register |
| F3-06 | 15 Nov original F3-06 | B / VERIFY | None identified | Not checked | Not checked | Not accepted in this Stage 0 register |
| F3-07 | 15 Nov original F3-07 | A / VERIFY | [bounded precedent](receipts/A03-2026-11-16-LIVE-CHECK-GATE.md) | Not checked | Not checked | Not accepted in this Stage 0 register |
| F3-08 | 15 Nov original F3-08 | B / DECLINE | None identified | Not checked | Not checked | Not accepted in this Stage 0 register |
| F3-09 | 15 Nov original F3-09 | E / ADAPT | None identified | Not checked | Not checked | Not accepted in this Stage 0 register |
| F3-10 | 15 Nov original F3-10 | B / VERIFY | None identified | Not checked | Not checked | Not accepted in this Stage 0 register |
| F3-11 | 15 Nov original F3-11 | A / VERIFY | None identified | Not checked | Not checked | Not accepted in this Stage 0 register |
| F3-12 | 15 Nov original F3-12 | C / ADAPT | None identified | Not checked | Not checked | Not accepted in this Stage 0 register |
| F3-13 | 15 Nov original F3-13 | B / ADAPT | None identified | Not checked | Not checked | Not accepted in this Stage 0 register |
| F3-14 | 15 Nov original F3-14 | B / ADOPT | [bounded precedent](receipts/B02-2026-11-19-FORMAL-CLOSURE.md) | Not checked | Not checked | Not accepted in this Stage 0 register |
| F4-01 | 15 Nov original F4-01 | B / ADAPT | [bounded precedent](reviews/B01-G1-FACT-VERIFICATION-LEDGER-2026-11-17.md) | src/pages/About.jsx:62-70 | https://faultlinewatch.com/about/ — present (tool crawled 6 Dec; commit unverified) | Not accepted in this Stage 0 register |
| F4-02 | 15 Nov original F4-02 | B / VERIFY | [bounded precedent](receipts/B02-2026-11-19-FORMAL-CLOSURE.md) | Not checked | Not checked | Not accepted in this Stage 0 register |
| F4-03 | 15 Nov original F4-03 | E / VERIFY | None identified | Not checked | Not checked | Not accepted in this Stage 0 register |
| F4-04 | 15 Nov original F4-04 | E / ADAPT | None identified | Not checked | Not checked | Not accepted in this Stage 0 register |
| F4-05 | 15 Nov original F4-05 | E / VERIFY | None identified | src/pages/InstitutionalHealth.jsx | https://faultlinewatch.com/institutional-health/ — 30 Nov, 1928 clients/2896 views, unfiltered | Not accepted in this Stage 0 register |
| F4-06 | 15 Nov original F4-06 | D / ADAPT | [bounded precedent](receipts/D01-2026-11-17-CONDITIONAL-CLOSURE.md) | Not checked | Not checked | Not accepted in this Stage 0 register |
| F4-07 | 15 Nov original F4-07 | D / ADOPT | [bounded precedent](receipts/D02-2026-11-20-PROTOTYPE-ACCEPTANCE.md) | Not checked | Not checked | Not accepted in this Stage 0 register |
| F4-08 | 15 Nov original F4-08 | B / ADOPT | [bounded precedent](receipts/B02-2026-11-19-FORMAL-CLOSURE.md) | Not checked | Not checked | Not accepted in this Stage 0 register |
| F4-09 | 15 Nov original F4-09 | A / VERIFY | [bounded precedent](receipts/A01-2026-11-15.md) | Not checked | Not checked | Not accepted in this Stage 0 register |
| F4-10 | 15 Nov original F4-10 | E / ADAPT | None identified | Not checked | Not checked | Not accepted in this Stage 0 register |
| Q1 | 15 Nov Step 7 roadmap Q1 | Not separately triaged in original FIP | None identified | src/pages/About.jsx:62-70 | https://faultlinewatch.com/about/ — governance present (commit unverified) | Not accepted in this Stage 0 register |
| Q2 | 15 Nov Step 7 roadmap Q2 | Not separately triaged in original FIP | None identified | Not checked | Not checked | Not accepted in this Stage 0 register |
| Q3 | 15 Nov Step 7 roadmap Q3 | Not separately triaged in original FIP | None identified | Not checked | Not checked | Not accepted in this Stage 0 register |
| Q4 | 15 Nov Step 7 roadmap Q4 | Not separately triaged in original FIP | None identified | src/data/verificationStageReviews.js | Not checked | Not accepted in this Stage 0 register |
| Q5 | 15 Nov Step 7 roadmap Q5 | Not separately triaged in original FIP | None identified | Not checked | Not checked | Not accepted in this Stage 0 register |
| Q6 | 15 Nov Step 7 roadmap Q6 | Not separately triaged in original FIP | None identified | src/components/RecordCitation.jsx | Not checked | Not accepted in this Stage 0 register |
| Q7 | 15 Nov Step 7 roadmap Q7 | Not separately triaged in original FIP | None identified | Not checked | Not checked | Not accepted in this Stage 0 register |
| Q8 | 15 Nov Step 7 roadmap Q8 | Not separately triaged in original FIP | None identified | Not checked | Not checked | Not accepted in this Stage 0 register |
| Q9 | 15 Nov Step 7 roadmap Q9 | Not separately triaged in original FIP | None identified | src/pages/InstitutionalHealth.jsx | Not checked | Not accepted in this Stage 0 register |
| Q10 | 15 Nov Step 7 roadmap Q10 | Not separately triaged in original FIP | None identified | Not checked | Not checked | Not accepted in this Stage 0 register |
| M1 | 15 Nov Step 7 roadmap M1 | Not separately triaged in original FIP | None identified | src/pages/TheRecord.jsx | https://faultlinewatch.com/the-record/ — q-search present, no global search verified | Not accepted in this Stage 0 register |
| M2 | 15 Nov Step 7 roadmap M2 | Not separately triaged in original FIP | None identified | Not checked | Not checked | Not accepted in this Stage 0 register |
| M3 | 15 Nov Step 7 roadmap M3 | Not separately triaged in original FIP | None identified | Not checked | Not checked | Not accepted in this Stage 0 register |
| M4 | 15 Nov Step 7 roadmap M4 | Not separately triaged in original FIP | None identified | Not checked | Not checked | Not accepted in this Stage 0 register |
| M5 | 15 Nov Step 7 roadmap M5 | Not separately triaged in original FIP | None identified | Not checked | Not checked | Not accepted in this Stage 0 register |
| M6 | 15 Nov Step 7 roadmap M6 | Not separately triaged in original FIP | None identified | Not checked | Not checked | Not accepted in this Stage 0 register |
| M7 | 15 Nov Step 7 roadmap M7 | Not separately triaged in original FIP | None identified | Not checked | Not checked | Not accepted in this Stage 0 register |
| M8 | 15 Nov Step 7 roadmap M8 | Not separately triaged in original FIP | None identified | Not checked | Not checked | Not accepted in this Stage 0 register |
| S1 | 15 Nov Step 7 roadmap S1 | Not separately triaged in original FIP | None identified | Not checked | Not checked | Not accepted in this Stage 0 register |
| S2 | 15 Nov Step 7 roadmap S2 | Not separately triaged in original FIP | None identified | Not checked | Not checked | Not accepted in this Stage 0 register |
| S3 | 15 Nov Step 7 roadmap S3 | Not separately triaged in original FIP | None identified | Not checked | Not checked | Not accepted in this Stage 0 register |
| S4 | 15 Nov Step 7 roadmap S4 | Not separately triaged in original FIP | None identified | Not checked | Not checked | Not accepted in this Stage 0 register |
| S5 | 15 Nov Step 7 roadmap S5 | Not separately triaged in original FIP | None identified | Not checked | Not checked | Not accepted in this Stage 0 register |
| S6 | 15 Nov Step 7 roadmap S6 | Not separately triaged in original FIP | None identified | Not checked | Not checked | Not accepted in this Stage 0 register |
| S7 | 15 Nov Step 7 roadmap S7 | Not separately triaged in original FIP | None identified | Not checked | Not checked | Not accepted in this Stage 0 register |
| F5-01 | 6 Dec Step 5 §Findings, F5-01 | Not separately triaged in original FIP | None identified | src/pages/About.jsx:16; Welcome.jsx:16; TheRecord.jsx:231; Methodology.jsx:40; FrontierRecord.jsx (no main observed) | Not checked | Not accepted in this Stage 0 register |
| F5-02 | 6 Dec Step 5 §Findings, F5-02 | Not separately triaged in original FIP | None identified | src/components/PageMeta.jsx:22-42; src/pages/FrontierRecord.jsx | https://faultlinewatch.com/the-record/fr-am-0005/ — long title | Not accepted in this Stage 0 register |
| F5-03 | 6 Dec Step 5 §Findings, F5-03 | Not separately triaged in original FIP | None identified | Not checked | Not checked | Not accepted in this Stage 0 register |
| F5-04 | 6 Dec Step 5 §Findings, F5-04 | Not separately triaged in original FIP | None identified | Not checked | Not checked | Not accepted in this Stage 0 register |
| F5-05 | 6 Dec Step 5 §Findings, F5-05 | Not separately triaged in original FIP | None identified | src/styles/tokens.css:6 | Not checked | Not accepted in this Stage 0 register |
| F5-06 | 6 Dec Step 5 §Findings, F5-06 | Not separately triaged in original FIP | None identified | public/_headers | Not checked | Not accepted in this Stage 0 register |
| F5-07 | 6 Dec Step 5 §Findings, F5-07 | Not separately triaged in original FIP | None identified | Not checked | Not checked | Not accepted in this Stage 0 register |
| F5-08 | 6 Dec Step 5 §Findings, F5-08 | Not separately triaged in original FIP | None identified | Not checked | Not checked | Not accepted in this Stage 0 register |
| F5-09 | 6 Dec Step 5 §Findings, F5-09 | Not separately triaged in original FIP | None identified | src/pages/FrontierRecord.jsx:677-686; src/pages/guides/MCPAccess.jsx:141-160; src/pages/FrontierRecord.css:241 | Not checked | Not accepted in this Stage 0 register |
| F5-10 | 6 Dec Step 5 §Findings, F5-10 | Not separately triaged in original FIP | None identified | scripts/generate-sitemap.js | Not checked | Not accepted in this Stage 0 register |
| F5-11 | 6 Dec Step 5 §Findings, F5-11 | Not separately triaged in original FIP | None identified | src/components/PageMeta.jsx; scripts/generate-redirects.js | Not checked | Not accepted in this Stage 0 register |
| F5-12 | 6 Dec Step 5 §Findings, F5-12 | Not separately triaged in original FIP | None identified | Not checked | Not checked | Not accepted in this Stage 0 register |
| F5-13 | 6 Dec Step 5 §Findings, F5-13 | Not separately triaged in original FIP | None identified | Not checked | Not checked | Not accepted in this Stage 0 register |
| F5-14 | 6 Dec Step 5 §Findings, F5-14 | Not separately triaged in original FIP | None identified | Not checked | Not checked | Not accepted in this Stage 0 register |
| N1 | 6 Dec Delta §3, N1 | Not separately triaged in original FIP | None identified | GitHub main: protected=false; rulesets=[]; scripts/validate-mutations.js + validate-provenance.js | Not checked | Not accepted in this Stage 0 register |
| N2 | 6 Dec Delta §3, N2 | Not separately triaged in original FIP | None identified | src/pages/FrontierRecord.jsx; current FR-AM-0005 rendered copy | https://faultlinewatch.com/the-record/fr-am-0005/ — public process language requires precise readback | Not accepted in this Stage 0 register |
| N3 | 6 Dec Delta §3, N3 | Not separately triaged in original FIP | None identified | src/pages/InstitutionalHealth.jsx; public health page dated 30 Nov | https://faultlinewatch.com/institutional-health/ — 30 Nov; withdrawn stale-9-Nov claim | Withdrawn as defect, noted |
| N4 | 6 Dec Delta §3, N4 | Not separately triaged in original FIP | None identified | Not checked | Not checked | Not accepted in this Stage 0 register |
| N5 | 6 Dec Delta §3, N5 | Not separately triaged in original FIP | None identified | src/pages/InstitutionalChangelog.jsx (taxonomy); FR-BT-0004 admission | Not checked | Not accepted in this Stage 0 register |
| N6 | 6 Dec Delta §3, N6 | Not separately triaged in original FIP | None identified | src/pages/Methodology.jsx and guide (exact glossary compare pending) | Not checked | Not accepted in this Stage 0 register |
| N7 | 6 Dec Delta §3, N7 | Not separately triaged in original FIP | None identified | Not checked | Not checked | Not accepted in this Stage 0 register |
| N8 | 6 Dec Delta §3, N8 | Not separately triaged in original FIP | None identified | Not checked | Not checked | Not accepted in this Stage 0 register |
| N9 | 6 Dec Delta §3, N9 | Not separately triaged in original FIP | None identified | Not checked | Not checked | Not accepted in this Stage 0 register |
| N10 | 6 Dec Delta §3, N10 | Not separately triaged in original FIP | None identified | Not checked | Not checked | Not accepted in this Stage 0 register |
| F6-01 | 15 Nov Step 6 F6-01 | E / VERIFY | None identified | Not checked | Not checked | Not accepted in this Stage 0 register |
| F6-02 | 15 Nov Step 6 F6-02 | E / ADAPT | None identified | Not checked | Not checked | Not accepted in this Stage 0 register |
| F6-03 | 15 Nov Step 6 F6-03 | B / ADAPT | [bounded precedent](reviews/B01-G1-FACT-VERIFICATION-LEDGER-2026-11-17.md) | Not checked | Not checked | Not accepted in this Stage 0 register |
| F6-04 | 15 Nov Step 6 F6-04 | D / VERIFY | [bounded precedent](receipts/D01-2026-11-17-CONDITIONAL-CLOSURE.md) | Not checked | Not checked | Not accepted in this Stage 0 register |
| F6-05 | 15 Nov Step 6 F6-05 | B / ADAPT | None identified | Not checked | Not checked | Not accepted in this Stage 0 register |
| F6-06 | 15 Nov Step 6 F6-06 | F / DEFER | None identified | Not checked | Not checked | Not accepted in this Stage 0 register |
| F6-07 | 15 Nov Step 6 F6-07 | D / ADAPT | [bounded precedent](receipts/D01-2026-11-17-CONDITIONAL-CLOSURE.md) | Not checked | Not checked | Not accepted in this Stage 0 register |
| F6-08 | 15 Nov Step 6 F6-08 | E / DEFER | None identified | Not checked | Not checked | Not accepted in this Stage 0 register |
| F6-09 | 15 Nov Step 6 F6-09 | E / DEFER | None identified | Not checked | Not checked | Not accepted in this Stage 0 register |
| STEP-5 | 15 Nov audit STEP-5 | D / VERIFY | [bounded precedent](receipts/D01-2026-11-17-CONDITIONAL-CLOSURE.md) | Not checked | Not checked | Not accepted in this Stage 0 register |
| STEP-8 | 15 Nov audit STEP-8 | ALL / REFERENCE | None identified | Not checked | Not checked | Not accepted in this Stage 0 register |

## Evidentiary QA and current limitations

- The original FIP register contains nine extra F6 competitor/positioning findings and two Step-level controls, missing from initial 100. All are present here; do not suppress or conflate them with later strategic suggestions.
- The original FIP programme contains accepted **bounded** A02/A03/A04/A05/B02/D02 work and a deferred C01. New findings do not erase those decisions. D02 was not public Cite acceptance; A02 concerned four assessed-date overlays, not blanket 32-record provenance.
- Public About, Records Directory, FR-AM-0005 and Institutional Health were retrievable but the live Pages `deployment.json` JSON was inaccessible through web text retrieval. MCP `/health` was likewise not accessible. **No present-day exact source–Pages–MCP commit equality is claimed.**
- The follow-up audit's main-landmark claim is **overbroad**. Direct source shows `<main>` on About, Welcome, Methodology, TheRecord, ReadingRoom, InstitutionalHealth, PublicRecord, Changelog, MCPAccess and Trajectories. FrontierRecord template needs targeted accessibility repair assessment. This is a source-level correction, not a live keyboard/axe pass.
- The global 'no focus-visible' conclusion is overbroad: `FrontierRecord.css` uses explicit `:focus-visible` selectors; Trajectories JS checks reduced-motion. Record section tabs appear to scroll while using tablist/tab roles; MCPAccess has paired tabpanel and must not be conflated.
- `src/styles/tokens.css:6` confirms Google Fonts import. It does *not* establish actual production request count, privacy risk severity or measurable performance cost.
- A generated Institutional Health period of 22–29 November dated 30 November, with unfiltered counts, establishes weekly updating for this interval, not a human audience count.
- Brand visibility, full performance metrics, index coverage and externally supported accessibility results remain unverified.

## Independent-review readiness verdict

**NOT READY FOR STAGE 0 FORMAL ACCEPTANCE.** The register now captures 111 source references and legacy decisions, and this crosswalk provides each item's source locator and FIP triage where available. It does **not** yet satisfy the programme's strict per-item evidence requirement: many entries lack a directly inspected current-source locator, implementing PR/commit, production commit, or explicit operator disposition. This is an honest finite deficit, not reason to restart the programme.

**Next bounded work:** establish source/production/MCP commit parity by a method that can retrieve raw JSON; then complete missing evidence for High/Medium findings and record signed disposition decisions for optional/waiting items. After independent review of that completed evidence ledger, request operator Stage 0 acceptance. No changes to governed records or production are authorised.
