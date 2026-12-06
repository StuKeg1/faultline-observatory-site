# FIP-001 · WS-01 / N1-S0 — Identity and Merge-Authority Separation Design

**Date:** 6 December 2026  
**Decision state:** EVIDENCE-ONLY DESIGN PROPOSAL; **NOT OPERATOR-APPROVED FOR IMPLEMENTATION**  
**Source baseline:** `main@dcb7b6bf69a97484838a488a7b0f2fd8d5364036` (PR #328 governance correction already merged).  
**Related work:** [N1 evidence review, draft PR #327](https://github.com/StuKeg1/faultline-observatory-site/pull/327); [PR #328](https://github.com/StuKeg1/faultline-observatory-site/pull/328) (governance correction); [N1-S1 candidate PR #324](https://github.com/StuKeg1/faultline-observatory-site/pull/324).  
**Boundaries:** no GitHub App installed, connection replaced, account created, ruleset changed, code or deployment workflow changed; no merge to canonical `main`. The single evidence document is a draft PR only.

## 1. Problem and direct observations

The canonical public repository is **personal-account owned** by `StuKeg1`. GitHub repository metadata currently reports `visibility=public`, `owner.type=User`, and that **the connected integration currently has `admin=true`, `push=true`** on this repository. `main` reports `protected=false`, repository rulesets endpoint returns `[]`, and the detailed protection endpoint returns `403 Resource not accessible by integration`. We cannot infer effective enterprise/org overrides or hidden token grants from this limited response, but the current connection clearly has too much effective capability for a demonstrably *proposal-only* assistant role.

Canonical commits on PRs #326/#328 and their ordinary branch histories show the `StuKeg1` attribution. This **does not prove all commits were written by a human**; Git author and committer fields are not a verified human-approval trail. GitHub commits and the ChatGPT-linked GitHub API can be presented as the same identity. The fact that the assistant could mark a PR ready and merge #326/#328 demonstrates the current *end-to-end* capability in this session. Operator chat authorisation for #326 and #328 existed, but the capability to merge is technically present even when an approval receipt is absent.

**Threat model:** an assistant, connector, workflow or compromised token that can submit a change **and** complete the merge under the same effective privileged identity; self-authored `DECISIONS.md` text is not an independent approval witness. Scientific records (`src/data/**`) trigger potential MCP deployment; all updates to `main` can trigger Pages deployment. Machine rules must distinguish proposal actors from the accountable operator.

## 2. N1-S0 recommendation — external fork and restricted proposer

**Preferred first-stage architecture for this public personal repository:**

1. **Operator remains `StuKeg1` and retains sole authorised production approval/merge function.** A human must personally approve the change in GitHub, using their own account; a ChatGPT instruction/receipt can accompany, but not substitute for that account-level action once enforced.
2. **Assistant writes to an isolated fork under a distinct bot/service identity or to an independently controlled fork via a GitHub App.** The agent credential has **no collaborator/write/admin access to `StuKeg1/faultline-observatory-site`** and no upstream rule bypass. The assistant may clone/read upstream, make branches/commits in the fork, and submit upstream PRs. If a GitHub App is used, its installation and access token must be **scoped to the fork only**; do not reuse the currently privileged upstream connection. No upstream merge token is exposed to the agent.
3. **Operator-owned `main` ruleset** requires a PR, passing named CI checks, an approving review from a genuinely separate GitHub actor and no routine direct push. GitHub PR authors cannot approve their own PRs. The operator account provides approval; the merge action also remains in the operator's own session. Avoid broad admin/agent bypass; test exact effect and repository plan first.
4. **Credential separation must be real, not cosmetic.** Merely changing commit author strings or documenting a human operator in the PR is insufficient. The existing ChatGPT connector still carries admin/push permissions until disconnected/replaced/restricted and must not be left accessible as a backdoor merge route. Audit any other integrations, PATs and deployment credentials with upstream write authority.
5. **Explicit approval evidence:** link the GitHub review to its PR head SHA; record the class of change (administrative, presentation, assessment/scientific, scheduled maintenance), source authority and exact approved scope. A separate accepted operator-chat instruction may still support governance but does not become self-issued machine proof.

**Why prefer a fork over only changing the bot display name or giving an app `Contents:write` and `Pull requests:write` on upstream?** Permission to create PRs on the same repository can coincide with permission to merge under permitted rules. A fork-only actor with no upstream write credentials cannot merge the target repository even after obtaining review; this is a hard authority boundary. GitHub's fork-PR process and required-review/self-review rules are documented by GitHub.

**Tradeoff:** the currently connected assistant GitHub integration may not support controlling a separate fork or bot installation. It is **not proven deployable in the current ChatGPT connector**. During migration, proposals could instead be prepared as file patches for operator review, but do not treat that as full identity separation until the old privileged credential is disabled.

## 3. Machine-enforceable control design and limitations

Proposed `main` branch ruleset, once separately authorised and tested:

- Require pull requests and named CI checks (canonical validation, LPR queue, unit tests, build, MCP typecheck); keep required checks scoped so existing PR CI supplies them.
- Require **one non-author approval** by the operator for assistant-fork PRs; prevent the assistant's own review from counting. Dismiss stale approvals after meaningful head changes or require approval of the most recent reviewable push, with actual GitHub settings tested before deployment.
- Restrict direct pushes, restrict/monitor bypass actors, and require operator-only merge **operationally backed by an upstream-no-write agent identity**. Do not claim that the ruleset by itself always restricts *who clicks merge* after an approval; that depends on role and configured permissions.
- Verify administrator bypass behavior and whether rulesets apply to repository admins on this public repository before rollout. This connected app's inability to read detailed protection endpoint is an access limitation, not evidence of a working protection policy.
- Include a manual emergency route that requires an operator action plus a separate incident receipt; no standing broad bot bypass for scientific `src/data/**` changes.

## 4. Existing bot and deployment dependencies

| Actor | Current behaviour verified from source / history | Migrated role |
|---|---|---|
| `update-analytics.yml` | Mondays 06:00 UTC and manual dispatch; `contents:write`, `git push`; bot commits `6b1d2b5` (30 Nov) and `b37244f` (23 Nov) on main | Open a narrow PR with generated `src/data/generated/institutional-health-analytics.json` and `reports/generated/reader-traffic-history.json`; operator reviews and merges. No automatic scientific merge. |
| `probe-cloudflare-traffic-analytics.yml` | Manually dispatched, `contents:write` and direct `git push` to `reports/generated/cloudflare-traffic-baseline.json` | PR-only to generated report path, with operator merge. |
| `ci.yml` | Runs on PR and push to main; checks repository invariants | Required PR status check; keep fork PR safety and permissions read-only. |
| `verify-production.yml` | Runs after main push; exact deployed Pages commit fingerprint and live smoke | Retained as **after-merge** release receipt, not substituted for operator approval. |
| `deploy-mcp-worker.yml` | Manual or path-filtered main push, including `src/data/**` | Preserve path filters; requires operator-approved scientific change before merge; postdeploy verification separate. |
| Cloudflare Pages | Main updates can deploy production | Restrict upstream merge to operator-controlled action; keep exact SHA verification |

**Automation caution:** GitHub Actions `GITHUB_TOKEN`-authored PRs can require explicit workflow approval before CI proceeds; other token-triggered workflow semantics also differ. Test generated-bot PR creation, required checks and preview behavior in a controlled non-scientific experiment **before** setting blocking branch rules. Never use `pull_request_target` to run untrusted fork code with production secrets.

## 5. Migration phases and test receipts (no implementation approved)

| Phase | Bounded check | Exit receipt |
|---|---|---|
| **S0-01 — Access inventory** | Human operator inspects GitHub repository collaborators, installed apps, deploy keys, PAT/connector privileges, Actions tokens and ruleset support; note whether this ChatGPT connector can be restricted/reconnected as fork-only. | Actor → credential → repository → scopes → direct-push/PR/approve/merge capabilities, with secrets redacted. |
| **S0-02 — Nonprivileged proposer** | Configure a separate actor/fork, credentials scoped to its fork; explicitly verify the actor cannot push to, modify settings of, or merge upstream. | Denied upstream write/merge attempts; successful fork-branch and draft PR creation under distinguishable actor. |
| **S0-03 — Rule trial** | Operator tests required PR and status checks on a non-scientific document change; confirm operator review/merge works while assistant self-review and bypass fail. | Positive/negative CI and merge-gate results; no unsupported admin exceptions. |
| **S0-04 — Analytics migration** | Switch both automated direct writers to bot PRs **only after S0-02/S0-03 pass**; validate scheduled run output, generated file restriction, CI trigger and manual approvals. | Weekly analytics remains functional without direct main push. |
| **S0-05 — Harden and deprivilege** | Owner enables final ruleset and disables/restricts old shared-identity assistant credentials; verify genuine read-only/PR-only capability and an incident-safe recovery path. | Owner-signed rollout receipt; negative tests include attempted agent merge, admin bypass, unapproved scientific update. |
| **S0-06 — Steady-state verification** | Test docs, reader copy, standing LPR, fresh scientific record proposal and generated analytics; assess Pages/MCP release triggers and audit evidence. | No proposal-side merge rights, all approvals attributable to operator, no unattended change to canonical records. |

**Acceptance tests (must all pass):** (T1) bot-authored PR visibly distinct from operator; (T2) bot cannot merge, push or administer upstream; (T3) author cannot approve own PR; (T4) operator can approve/merge after green checks; (T5) stale-head approval invalidated; (T6) both generated analytics paths continue via PR; (T7) scientific `src/data/**` proposal held until operator review; (T8) Pages and MCP release fingerprints checked independently where applicable; (T9) old privileged ChatGPT connector can no longer bypass the control; (T10) exceptions and rollback use an operator-only procedure.

## 6. Issues that remain unresolved

- **Account identity:** user-owned repository is public and the connected app reports `admin=true`. No independent operator-only agent credential has been created. Whether the ChatGPT/GitHub integration can be scoped to a fork rather than upstream requires product configuration review; do not promise it.
- **Review provenance:** N1-S1 must still reconcile PR #324 scientific closure and alleged approve-after-merge incidents using exact operator chat/source timestamps. The completed #326 merger has prior explicit authorisation but a late ledger entry; the bounded N1 review followed contextual `execute`, not a separately explicit Stage 1 approval.
- **Deployment:** postmerge CI and production verification for #328 succeeded, but this report does not claim full MCP parity or universal accessibility/security verification.
- **Programme gates:** Stage 0 accepted, PR #328 merged, PR #327 still draft/unmerged. This S0 design **is neither adoption nor implementation**, and a separate operator decision is required before granting credentials, installing apps, creating a new service identity, enabling rulesets or changing workflow files.

## 7. Decision request to the operator (not decided by this report)

Approve or amend the architecture **in principle**, subject to explicit security and capability tests: **distinct fork-only assistant/bot proposer, operator-only upstream approval and merge, protected main, PR-based analytics writers, separately documented provenance**. Following conceptual design acceptance, authorise only an **access-inventory and nonprivileged proof-of-capability** run (S0-01/S0-02). Do not authorise full rollout, service access or protections simply by accepting this design.

**Source references**

- Repository pinned workflows: `https://github.com/StuKeg1/faultline-observatory-site/tree/dcb7b6bf69a97484838a488a7b0f2fd8d5364036/.github/workflows`
- GitHub Docs: `https://docs.github.com/en/pull-requests/how-tos/create-pull-requests/creating-a-pull-request-from-a-fork`
- GitHub Docs: `https://docs.github.com/en/pull-requests/how-tos/review-pull-requests/reviewing-proposed-changes-in-a-pull-request`
- GitHub Docs: `https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/available-rules-for-rulesets`
- GitHub Docs: `https://docs.github.com/en/actions/how-tos/write-workflows/choose-when-workflows-run/trigger-a-workflow`
- GitHub Docs: `https://docs.github.com/en/actions/reference/security/securely-using-pull_request_target`
