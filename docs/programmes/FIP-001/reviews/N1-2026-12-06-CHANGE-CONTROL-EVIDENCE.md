# FIP-001 — WS-01 / N1 Change-Control Evidence Review

**Review date:** 6 December 2026  
**Status:** **EVIDENCE-ONLY INVESTIGATION COMPLETE — DECISION REQUIRED FOR ANY REPAIR**  
**Evidence pin:** `main@7dc61e087759d9d071fef4bf58086f3106c1c083`; this branch starts at that merge.  
**Programme authority:** Stage 0 was operator-ratified; the subsequent request to execute the recommended action is treated as authorising **bounded Stage 1/N1 investigation only**. No protection, workflow, FCIF, record, infrastructure, source code or production settings are changed.  
**Source limits:** the 6 December follow-up audit's claimed individual pre-approval incidents were not directly accessible in this execution. GitHub data cannot establish approvals that occurred in separate ChatGPT/Claude messages.

## 1. Post-merge production gate (PR #326)

- [PR #326](https://github.com/StuKeg1/faultline-observatory-site/pull/326) merged to `main` at `7dc61e08`, confirmed using both PR metadata and `refs/heads/main`.
- [Push CI run 47700019670](https://github.com/StuKeg1/faultline-observatory-site/actions/runs/47700019670) **success** for exact merge SHA; canonical validation, queue manifest, lint, unit tests, prerender build and MCP type-check passed.
- [Verify Production Deployment run 47700019753](https://github.com/StuKeg1/faultline-observatory-site/actions/runs/47700019753) **success** for exact merge SHA. Its `Wait for exact commit to reach production` step requires `faultlinewatch.com/deployment.json.commit == github.sha`, and this job passed. The job's actual live smoke log reports **26/26 passed**, including homepage, sitemaps, selected canonical records, redirects and noindex checks.
- **Scope:** the live gate demonstrates Pages deployment fingerprint and smoke coverage. It does **not** verify every record, MCP live deployment parity, browser accessibility, HTTP security-header completeness or Cloudflare Worker lifecycle.
- The [MCP deployment workflow](https://github.com/StuKeg1/faultline-observatory-site/blob/7dc61e087759d9d071fef4bf58086f3106c1c083/.github/workflows/deploy-mcp-worker.yml) triggers **on specific changed paths** (including `faultline-mcp/**`, `src/data/**`, relevant validators) or manual dispatch, **not on every documentation-only main push**. Thus the Stage 0 PR #326 documentation merge did not itself create evidence of a new canonical MCP deployment.

## 2. Control-state inspection

| Test | Result | Confidence |
|---|---|---|
| Main branch identity | `7dc61e08` as checked after merge | GitHub API verified |
| Main branch `protected` field | `false` on GitHub branch endpoint | API verified on 6 Dec |
| Repository rulesets | `[]` | API verified on 6 Dec |
| Detailed protection settings | `403 Resource not accessible by integration` on `/branches/main/protection` | Not independently inspectable; do not infer fine-grained policy |
| CI | `.github/workflows/ci.yml` runs PR and main-push validation (corpus, queue, lint, unit tests, build, MCP types) | Source verified |
| Approval-before-merge policy | No observed enforced ruleset or protected-main gate | Source/API concern; exact organisation-level policies/override actors not audited |
| Required human approvals | GitHub PR reviews are not an exhaustive record of operator approvals; user often authorises via ChatGPT | Not provable by absent GitHub reviews |

**Finding:** GitHub source validation is strong, but **machine-enforced separation of proposal, authorisation and merge is not established**. Requiring a PR alone does not prove that independent review or operator approval happened before production promotion.

## 3. Main-writing workflows and actors

| Actor / mechanism | Verified trigger | Commit path | Impact of an unconditional required-PR setting |
|---|---|---|---|
| `update-analytics.yml` | Every Monday 06:00 UTC and `workflow_dispatch`; `permissions: contents: write` | Creates/updates `src/data/generated/institutional-health-analytics.json`, `reports/generated/reader-traffic-history.json`; commits and `git push` as `github-actions[bot]` | Would stop direct push unless migrated to bot PR or carefully scoped bypass |
| `probe-cloudflare-traffic-analytics.yml` | Manual `workflow_dispatch`; `permissions: contents: write` | Commits `reports/generated/cloudflare-traffic-baseline.json` and `git push` if changed | Would stop direct push unless migrated or bypassed |
| Operator / connected GitHub integrations | Human/assistant-mediated PR merge and potential authenticated direct push | GitHub permissions not exhaustively enumerated | Requires auditable approval record and defined role separation; no enforcement changes before access review |
| Cloudflare Pages Git integration | Production builds triggered on main updates | Deployed site build | Main changes are a release-control issue, not just repository tidiness |
| `deploy-mcp-worker.yml` | `main` push **with specified path filters**, plus manual | `npm run deploy` with `DEPLOYMENT_COMMIT=github.sha`; `verify:mcp:live` | Deployment control necessary for affected code/data paths; **not every docs merge** |
| `verify-production.yml` | Every main push | Waits for exact Pages commit then 26-case smoke | Verification after release, **not an approval gate before merge** |
| `ci.yml` | PR and main push | Canonical and build validation | Existing tests do not enforce human approval semantics |

**Historical bot-writing evidence:** GitHub main history contains `github-actions[bot]` commits [`6b1d2b5`](https://github.com/StuKeg1/faultline-observatory-site/commit/6b1d2b53faeeda66009fa84308593fd3a4395c4f) (30 Nov) and [`b37244f`](https://github.com/StuKeg1/faultline-observatory-site/commit/b37244f2235d1d8eedc3b545c9492bea2c8b66a5) (23 Nov), both `chore: update analytics data`. The workflow is therefore an **operational producer**, not a theoretical bypass. These commits prove the bot push mechanism; they do not prove a governance violation.

**Standing authorisations and exceptions to inventory before repair:** LPR-001 daily review queue, routine pre-authorised evidence work, operator-ratified bounded corrections, analytics updates, and approved automated deployment. Which of these may merge without a fresh prompt needs an explicit authority matrix. **Do not automatically equate an automation's permission to edit with permission to approve substantive scientific changes.**

## 4. Historical incidents: evidence and non-evidence

The December audit asserts approval-after-merge incidents but the **specific incident IDs and paired timestamps were not supplied in a directly inspectable original report** during this review. A substantiated incident needs at minimum:

1. PR number, head and merge SHA, merge timestamp.
2. Applicable standing authority and whether approval was required for that class of change.
3. Operator approval source URL, quote/receipt and timestamp (including private conversation if applicable).
4. Did approval precede merge? If approval cannot be located, classify **NOT ESTABLISHED**, not `unauthorised`.
5. Production release timing and whether the code/data class triggered Pages/MCP.

| Candidate sample | GitHub facts checked | Approval proof | Disposition |
|---|---|---|---|
| [PR #324](https://github.com/StuKeg1/faultline-observatory-site/pull/324) — FR-AM-0005 D99 closure | Description says preparation authority **was not authority to merge**, but PR later merged 6 Dec 14:14 UTC (merge SHA `76e0e49f`). The PR issue comment at 14:04 UTC says draft/not merged/not independently accepted, ten minutes before merge. | A later specific operator approval *may* exist in connected chat not inspected here. GitHub review submissions absent; this does not establish absence of chat authorisation. | **PRIORITY RECONCILIATION CANDIDATE**, not an established breach |
| [PR #315](https://github.com/StuKeg1/faultline-observatory-site/pull/315) — public citation relocation | Description states operator-approved presentation-only scope and merged 6 Dec 10:29 UTC. | Authored claim in PR description; external authority record not independently inspected. | **REFERENCE CONTROL**; no breach established |
| [PR #326](https://github.com/StuKeg1/faultline-observatory-site/pull/326) — Stage 0 docs | Explicit operator ratification and separate merge authorisation in conversation; PR merge and CI SHA verified, 6 Dec 20:49 UTC. | This review's operator approvals and [ratification receipt](../receipts/AUDIT-STAGE0-2026-12-06-OPERATOR-RATIFICATION.md) are available. | **POSITIVE BOUNDED CONTROL CASE** |

**Result:** `0 confirmed unauthorised merges` from the limited sample — **not** a claim there were none. N1 approval-incident allegation remains **open and unverified** pending source incident list plus connected chat/approval receipts.

## 5. Bounded solution options (not authorised)

| Option | Strengths | Risks and dependencies |
|---|---|---|
| A. Protect `main` with required PRs, successful checks, restricted direct pushes, optionally protected approval rules | Simple enforceable GitHub control, consistent with existing CI; protects release | Weekly analytics and manual traffic probe currently push directly; must first migrate to bot PR or define a documented bypass. GitHub plan/branch protection capabilities must be checked. |
| B. Protected `main` plus approved bot bypass limited to exact file patterns / actors | Preserves automatic data refresh | Broad bot bypass could allow unintended source edits; path-restricted guard needed, and ruleset/bypass support must be verified |
| C. Mandatory operator-authorisation receipt/check integrated into CI/merge automation | Closely models institution's current standing/individual authorisations; more auditable | Authority source is partly private chat; needs secure signed/recorded receipt and exceptions workflow; cannot infer approval from PR body text |
| D. Manual governance checklist only | Low friction and no analytics disruption | Does **not** enforce approval-before-merge and does not resolve N1 control gap alone |

**Preferred design candidate, subject to authorisation:** evaluate A + C, migrate auto-write workflows to PR-based updates before protection, and define a narrowly limited emergency/automation exception with immutable receipt. Do **not** implement or promise compatibility until repo settings and operator approval model are verified.

## 6. Decision gate / finite successor work

- **N1-S1 — Incident provenance:** obtain original 6 Dec auditor's exact alleged incident IDs and the operator's respective approval messages; start with PR #324; classify each as `confirmed preauthorised`, `confirmed approve-after-merge`, or `insufficient evidence`. Do not assert breach without paired sources.
- **N1-S2 — Automation topology:** full inventory of all actors with main write permission, Cloudflare Pages integration, scheduled analytics and MCP path-triggered deployments; verify policy capabilities with an authorised repository administrator.
- **N1-S3 — Design decision:** choose protected-main + bot-PR/bypass/receipt mechanism; verify behaviour on non-scientific docs, weekly analytics, standing-authorised LPR, and substantive new assessment cases.
- **N1-S4 — Separate implementation authority:** operator explicitly authorises a small PR for workflow and ruleset controls, tests and rollout. No changes before gate.
- **R2 separate Stage 1 residual:** X reply automation status remains a distinct evidence-only check under F4-08/N8, not silently closed by N1.

**Verdict:** N1 **EVIDENCE REVIEW COMPLETE / CONTROL DESIGN DECISION PENDING**. The principal enforcement gap is well supported; individual historical incidents are **not yet confirmed**, so repair design should not encode fabricated examples. Evidence receipt is branch-only; no production/main mutation.
