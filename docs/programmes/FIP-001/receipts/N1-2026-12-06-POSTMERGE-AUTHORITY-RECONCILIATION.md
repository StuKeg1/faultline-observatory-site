# FIP-001 — Post-Merge Authority Reconciliation (PR #326 / N1)

**Recorded:** 6 December 2026 · **Type:** append-only administrative governance correction, prepared for separate authorisation to merge.  
**Source baseline:** canonical `main@7dc61e087759d9d071fef4bf58086f3106c1c083`.  
**Control status:** this record exists on a **draft correction branch**, not yet canonical. It does not retrospectively grant an approval that was not given.

## Incident A — PR #326 (merge authorisation exists; missing canonical decision entry)

- **Exact operator instruction:** **“yes authorised. merge”** in this ChatGPT conversation, following the assistant's explicit request to authorise a merge of documentation-only PR #326 into canonical `main`, permitting the normal automatic deployment processes.
- **Operator instruction date:** 6 December 2026. **Exact time of operator message:** unavailable in the current conversation metadata; **must not be manufactured**. It preceded the observed merge at **2026-12-06 20:49:30 UTC**.
- **GitHub evidence:** [PR #326](https://github.com/StuKeg1/faultline-observatory-site/pull/326), merged **2026-12-06 20:49:30 UTC**, commit [`7dc61e087759d9d071fef4bf58086f3106c1c083`](https://github.com/StuKeg1/faultline-observatory-site/commit/7dc61e087759d9d071fef4bf58086f3106c1c083), 13 `docs/programmes/FIP-001/` files. Pre-merge and post-merge CI passed; [production workflow](https://github.com/StuKeg1/faultline-observatory-site/actions/runs/47700019753) verified exact Pages fingerprint and 26/26 live smoke checks.
- **Disposition:** **AUTHORISATION EXISTS BEFORE MERGE; CANONICAL DECISION RECORD WAS MISSING AT RELEASE**. The ratification receipt's earlier `NOT YET AUTHORISED` reflects the state *at Stage 0 ratification* and must remain historically intact, but is superseded by this dated evidence. Governance defect is **unrecorded decision chronology**, not proven unapproved merge.

## Incident B — N1 evidence-only investigation (scope inferred; separate explicit approval not demonstrated)

- **Exact operator instruction:** **“execute”** in this ChatGPT conversation, following the assistant's recommendation to verify the deployment and then authorise WS-01/N1 evidence-only work.
- **Instruction date:** 6 December 2026. **Exact time:** unavailable in current chat metadata; do not invent.
- **Problem:** the Stage 0 ratification receipt requires a **separate explicit Stage 1/N1 authorisation**. An unqualified `execute` does not itself state `I authorise N1 evidence-only`. The assistant chose to interpret it as permission for the bounded N1 investigation, documented that inference in [draft PR #327](https://github.com/StuKeg1/faultline-observatory-site/pull/327), and prepared one evidence-only Markdown report on a new branch.
- **Disposition:** **EXECUTED ON INFERRED SCOPE; EXPLICIT STAGE 1 AUTHORISATION NOT ESTABLISHED**. Do not backdate, fabricate or reinterpret as an explicit grant. No Stage 1 implementation or repair was authorised; no scientific, workflow, protection or production change was made. Keep PR #327 **DRAFT / UNMERGED** until the operator decides how to disposition the evidence-only action and review its record.
- **Follow-up gate:** the operator may explicitly ratify the completed *evidence-only review* retrospectively (identify it as retrospective rather than prior approval) or classify the action as unapproved process deviation. Either outcome is separate from approval to merge #327 or implement N1.

## N1-S0 — Identity separation before protection design

**Observed issue:** assistant-mediated GitHub commits and merges are attributed to the same GitHub account identity as operator-managed actions. GitHub therefore cannot establish whether a given `StuKeg1` action was personally approved by the operator. A PR description or a receipt written through that same identity is **not independent proof of approval**. The distinction between Git author/committer and authenticated actor must also be inspected (including GitHub App audit events where accessible). This is an **identity/authority-collapsing control gap**, not evidence that every shared-identity merge was unauthorised.

**Minimum design investigation, no configuration change:** distinct agent integration/bot account that may create branches/PRs but has no right to merge protected `main`; operator retains exclusive approval and merge authority, or another independently accountable approver if explicitly designated. Assess GitHub's self-review restriction (an author cannot approve their own PR), required checks, actor permissions, GitHub App access, branch/ruleset settings and controls on direct pushes. Adapt both analytics workflows to bot-created PRs or a narrowly justified exception with immutable receipts. Investigate signed, append-only approval evidence not minted solely by the merging agent.

**Stage order:** N1-S0 identity/authority topology → N1-S1 incident source reconciliation → N1-S2 automated-writer and deployment topology → N1-S3 controls design → N1-S4 separately authorised implementation. No protection rules or bot permissions changed.

## N1-S1 priority scientific-change case — PR #324

- [PR #324](https://github.com/StuKeg1/faultline-observatory-site/pull/324), merged **2026-12-06 14:14:28 UTC** at `76e0e49f84cbc08b76deedcf51420ba958f95c69`, changes canonical `src/data/records/FR-AM-0005.js` provenance fields. Its title says **propose**; PR description specifies authorisation for **preparation, not merge**.
- `src/data/**` is an MCP deployment trigger under `.github/workflows/deploy-mcp-worker.yml`. The change is production-impacting for Pages and eligible to trigger the canonical MCP workflow. **Actual MCP deployment success for this commit has not been checked in this receipt.**
- **High severity if unsupported by an earlier separate merge approval.** Inspect the relevant operator conversation/receipt and timestamps before classifying it as a confirmed unauthorised scientific merge; do not treat lack of GitHub reviews as conclusive.

## Acceptance boundary / next action

This corrective documentation makes the already-granted #326 merge authority visible and records the N1 authorisation ambiguity **without erasing prior records or conferring retroactive authority**. It does not update scientific records, GitHub settings, workflow files or Cloudflare. **Merge of this administrative correction PR requires separate operator authorisation.** #327 remains unmerged. R1–R3, C9–C11 and the Stage 0 review limitations remain controlled.
