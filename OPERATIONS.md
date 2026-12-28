# Faultline Observatory — Operations Handbook

**Purpose:** describe how the Observatory operates.

OPERATIONS.md is the operational handbook for the Faultline Observatory website and its public implementation workflow. It should be timeless wherever possible.

It does not own current work, release history, architectural observations, or institutional learning. Those have separate canonical homes.

---

## Canonical Documentation Architecture

The Observatory uses a set of canonical documents, each with one clear institutional responsibility.

| Document | Location | Owns | Never owns |
|---|---|---|---|
| CLAUDE.md | GitHub | AI coding-agent guidance: commands, architecture, data pipeline, CI quirks. Read this first when starting AI-assisted work in the repo. | Operating workflow, release process (see OPERATIONS.md) |
| OPERATIONS.md | GitHub | Operating workflow, repo facts, release process, implementation rules | Current work, shipped history, observations |
| Outstanding Work Queue | Drive | What work currently exists | Historical implementation detail, architectural reasoning |
| Release Archive | Drive | What the Observatory has shipped | Open work, future planning |
| Institutional Learning Register | Drive `architecture/observations/` | What the institution has learned but not yet implemented | Tasks, release plans, implementation decisions |

Architecture rule: every fact has exactly one owner. Other documents may reference it, but should not duplicate it.

---
## Operational Document Structure

Operational documents are organised by institutional responsibility rather than document size.

Documents may be separated where distinct operational responsibilities or maintenance cadences would otherwise create unnecessary friction.

The release workflow is intentionally separated into distinct operational documents:

- **Outstanding Work Queue** — identifies and prioritises current work.
- **Active Release Queue** — tracks approved releases awaiting implementation.
- **Release Governance** — owns release references, review guidance, and migration support.

These documents are maintained independently because they support different operational activities and evolve at different cadences.

The exact operational document structure is not constitutional. It may evolve through observed operational experience, provided institutional responsibilities remain clear and every fact continues to have one canonical owner.
---

## Information Flow

```text
Diagnosis
  ↓
Institutional Learning Register
  ↓
Outstanding Work Queue
  ↓
Release Manifest
  ↓
GitHub Implementation
  ↓
Release Archive
```

OPERATIONS.md governs the workflow.

Release Manifests are temporary execution documents. They coordinate a single release and cease to be authoritative once the release has been recorded in the Release Archive. They are not part of the permanent documentation architecture.

---

## Document Status Convention — Drive Documents

Drive documents created or updated through AI assistance must declare their canonical status immediately below the title block:

```text
Status: [CANONICAL | Superseded | Candidate vN | Draft | Dormant | Non-authoritative copy]
Supersedes: [name of the document this replaces, or "—" if none]
Source of truth as of: [date this version was generated]
```

Rules:

- Only one document of a given title should carry `Status: CANONICAL` at any time.
- When a new version of an existing Drive document is generated, the new document becomes `CANONICAL`; the immediately preceding canonical version becomes `Superseded` on next touch.
- Drive copies, drafts, or imports whose source of truth lives elsewhere carry `Status: Non-authoritative copy`, with a one-line note naming the real source of truth.
- This convention does not apply to files inside the GitHub repo; git history already provides canonicality.

---

## Workflow — File Replacement

**The unit of execution is the release.**

**The unit of change is the file.**

**The release is the unit of meaning. The file is the unit of execution.**

Stuart does not edit code line by line. The workflow is:

```text
1. Confirm the relevant work item in the Outstanding Work Queue.
2. Create or open the Release Manifest.
3. Confirm all files and admin actions before touching anything.
4. For each file in the manifest:
   a. Locate the file in the repository.
   b. Fetch or upload the current file.
   c. AI produces a complete replacement file.
   d. Review the complete replacement.
   e. Overwrite the original in the repository.
5. Complete any admin actions such as secrets, settings, or DNS.
6. Run verification locally where required.
7. Commit the entire release as one commit where practical.
8. Push to main.
9. Verify live at faultlinewatch.com.
10. Update documentation ownership:
    - Outstanding Work Queue: remove/move actionable work.
    - Release Archive: record shipped history.
    - Institutional Learning Register: preserve any learning not yet implemented.
```

Stuart's role: reviewer and operator.

AI's role: file-generation and implementation-support layer.

Repository: receives complete approved files, not line edits.

Release grouping principle:

> If a visitor saw this release note, would the items feel like they belong together?

Not:

> Did the same tool create these files?

---

## Repository

| | |
|---|---|
| Repo | `StuKeg1/faultline-observatory-site` |
| Branch | `main` |
| Framework | Vite + React SPA |
| Deploy | Cloudflare Pages — auto-deploy on push to `main` |
| Live site | `https://faultlinewatch.com` |
| Pages project target | `https://faultline-observatory-site.pages.dev` (confirmed from apex DNS; actual Pages deployment status must be checked separately) |
| Distinct Worker URL | `https://faultline-observatory-site.sjoerdkeg.workers.dev` (**not** the website's Pages preview) |
| Local dev | `npm run dev` → `localhost:5173` |

---

## Cloudflare / Public Infrastructure

**Verified infrastructure inventory — 6 December 2026 (Cloudflare dashboard DNS and Worker overview).** This is the canonical operational map for diagnosing build/deploy notifications; verify again before changing infrastructure.

| Resource | Verified routing / deployment | Responsibility |
|---|---|---|
| Public apex `faultlinewatch.com` | Proxied CNAME → `faultline-observatory-site.pages.dev` | Public website on **Cloudflare Pages**, not the similarly named Worker |
| Pages project target | `faultline-observatory-site.pages.dev` | Actual Pages deployment destination inferred from the apex CNAME; use **Pages deployment history**, not Workers Builds, to verify production |
| Separate Worker `faultline-observatory-site` | GitHub-triggered builds **still running** as of 28 Dec 2026, despite the disconnection recorded on 6 Dec 2026; production and preview `workers.dev` URLs **disabled** (6 Dec 2026); no custom domains/routes. Production URL returned HTTP **404** from Cloudflare at 14:42:13 GMT | Retained duplicate static-assets Worker with public addresses off but builds still active; **not** public Pages origin; deletion requires separate review/approval |
| MCP hostname `mcp.faultlinewatch.com` | Cloudflare **Worker** record → `faultline-mcp` | Independent MCP service at `https://mcp.faultlinewatch.com/mcp` |
| `www.faultlinewatch.com` | No www DNS record shown; Cloudflare dashboard reports www unavailable | Not a working alternate website hostname; do not assume www redirect exists |

**Build/deployment interpretation:**

- Public website source: `StuKeg1/faultline-observatory-site`, `main`; Vite prerender output `dist/`; Cloudflare **Pages Functions** in `functions/[[path]].js` and `functions/the-record/[[recordId]].js` enforce canonical paths, redirects, 404 and noindex rules. Do not deploy its assets alone to Workers and assume routing parity.
- The separate `faultline-observatory-site` **Workers Builds** dashboard uses `npm run build` then `npx wrangler versions upload`. On 6 December it failed with **Missing entry-point to Worker script or to assets directory**. A temporary `wrangler.jsonc` declaring `assets.directory: "./dist"` made Workers build `7b0b9d97` Ready, but did not establish Pages Function parity. **PR #318 was closed unmerged**; this configuration is not in canonical `main`.
- **Do not conflate the green/red status of this separate Worker with the live Pages website.** Pages deployment verification must confirm the released commit and live pages; GitHub CI alone and Workers Builds alone are insufficient.
- **INF-CF-001 execution on 6 December 2026:** Operator disconnected the separate Worker's GitHub Builds integration; a fresh dashboard inspection showed only provider-connection options (no linked repository). Operator disabled **both production and preview** `workers.dev` URLs; browser inspection of the Domains page showed both checkboxes unchecked and zero custom domains/routes. The operator then executed `curl.exe -I https://faultline-observatory-site.sjoerdkeg.workers.dev/` in Windows PowerShell. Exact response: `HTTP/1.1 404 Not Found`, `Date: Sun, 06 Dec 2026 14:42:13 GMT`, `Server: cloudflare`, `Content-Type: text/plain; charset=UTF-8`, `Content-Length: 17`, `CF-RAY: a65c0e50af9d94b5-LHR`. **The duplicate endpoint is no longer serving the Observatory homepage.** This verifies the production URL only; the preview checkbox is confirmed disabled, but no separate wildcard-preview HTTP probe was performed. The Worker itself was **not deleted**; Pages website/MCP routing, DNS, and application code remained unchanged. GitHub branch settings showed no classic protection rules; the repository rulesets API returned `[]` (no required Workers Builds check). This is an infrastructure cleanup, not a scientific-record change.
- **INF-CF-001 correction, 28 December 2026:** GitHub check runs show that Workers Builds did not stop. A build ran on commit `da78223` at 14:44:17 GMT on 6 December, two minutes after the 404 receipt, and builds have continued since, including on `ee51f88` on 28 December. The integration was therefore reconnected or never fully disconnected; which one is not established. Recent builds failed on every PR branch checked and mostly passed on `main`. The current failure logs were not inspected. The production `workers.dev` URL still showed Cloudflare's placeholder page on 28 December. Preview URLs were not probed, and the Cloudflare dashboard was not re-inspected.
- **INF-CF-001 status:** Public URL retirement **verified** for the production address. Build disconnection **not effective; operator action outstanding**: disconnect the Worker's Git integration in the Cloudflare dashboard, then confirm that a later commit shows no Workers Builds check. Do not repair the build. Do not change the Pages project, DNS or `faultline-mcp`. Keep the Worker retained pending the **5 January 2027** dependency and deletion-decision review. That review may recommend deletion but **must not delete without separate express approval**. Avoid a manual Wrangler deployment that could re-enable public URLs. The DNS CNAME confirms the public apex targets Pages; it does not itself verify the Pages production commit.
- For an affected website release: check GitHub CI; the **Cloudflare Pages** production deployment; live `https://faultlinewatch.com` content and version; and the `npm run smoke:live` routing gate where relevant. For MCP releases, verify `faultline-mcp` separately.

**Investigation evidence:** Cloudflare DNS Records (6 Dec 2026); Workers project overview and failed build `6d85be59`; successful Worker-only build `7b0b9d97`; closed infrastructure investigation PR #318. These are diagnostic references, not production release authorisation.

Secrets and account-level credentials are not recorded in OPERATIONS.md. If a release requires Cloudflare or GitHub secrets, the Release Manifest must name the required secret keys but not their values.

---

## Key File Map

This map contains frequently used paths only: components that have caused friction during a real release and are likely to be touched again.

If a path causes friction during a release, ask: is this a recurring operational path? If yes, add it here.

Operational Promotion Rule: a path earns promotion into this map when:

1. It was needed during a real release.
2. Finding it caused friction.
3. It is likely to be touched again.

If OPERATIONS.md grows into a full repository map, it has failed. OPERATIONS.md contains the recurring operational 20%; detailed release-specific files belong in Release Manifests.

| Need to... | File |
|---|---|
| Change site routing | `src/App.jsx` |
| Change homepage structure | `src/pages/Home.jsx` |
| Change homepage styles | `src/pages/Home.css` |
| Change the record list/archive | `src/pages/TheRecord.jsx` |
| Change how a record card renders | `src/components/RecordCard.jsx` |
| Change how a record page renders | `src/pages/FrontierRecord.jsx` |
| Change record page styles | `src/pages/FrontierRecord.css` |
| Change what data is derived | `src/data/derive.js` |
| Change a specific record's data | `src/data/records/FR-*.js` |
| Change programme definitions | `src/data/corpus.js` |
| Change a programme page | `src/pages/Programme.jsx` |
| Change programme page styles | `src/pages/Programme.css` |
| Change site navigation | `src/components/SiteNav.jsx`, `src/components/SiteNav.css` |
| Change footer links or layout | `src/components/SiteFooter.jsx` |
| Change global styles | `src/styles/global.css` |
| Change design tokens | `src/styles/design-tokens.css` |
| Add static assets | `public/` |
| Change HTML head | `index.html` |
| Change GitHub automation | `.github/workflows/` |
| Change analytics update logic | `scripts/` and `src/data/generated/` |
| Change what routes exist / are public | `scripts/route-manifest.js` |
| Change `_redirects` generation | `scripts/generate-redirects.js` |
| Change `sitemap.xml` generation | `scripts/generate-sitemap.js` |
| Change record-URL routing (`/the-record/*`) | `functions/the-record/[[recordId]].js` — owns this subtree directly; not `_redirects` (see file header) |
| Run the post-deploy live routing check | `scripts/smoke-live.js` (`npm run smoke:live`) |

Rendering chain:

```text
FR-*.js → corpus.js → derive.js → page/component renderer → CSS
```

---

## Constitutional Implementation Rules

Never violate these rules during implementation:

- `getCurrentAssessment()` always returns `assessments[last]`; current assessment is never stored separately.
- `getTransitionFeed()` is always derived; transition history is never manually stored.
- Summary statistics are derived from the live corpus unless explicitly documented otherwise.
- Evidence Trajectories (`EvidenceTrajectories.jsx`) renders only from `corpus.js`/`derive.js` — no independent trajectory storage (ADR-004).
- The Outstanding Work Queue owns current actionable work.
- The Release Archive owns shipped implementation history.
- The Institutional Learning Register owns preserved institutional learning that has not yet become work.
- OPERATIONS.md owns process only.

---

## Structural Test Records

Every release that affects record rendering, corpus derivation, programme rendering, or state/assessment display should test the structural records most likely to strain the system.

| Record | File | Why it matters |
|---|---|---|
| FR-QE-0001 | `src/data/records/FR-QE-0001.js` | Multi-assessment quantum record; transition/reassessment behaviour |
| FR-AM-0001 | `src/data/records/FR-AM-0001.js` | Advanced Materials record after MF→AM migration; multi-assessment behaviour |
| FR-BT-0001 | `src/data/records/FR-BT-0001.js` | Biotechnology baseline record; programme identity check |

Minimum checks at `localhost:5173` where relevant:

- state band renders correctly;
- warrant panel renders correctly;
- verification matrix renders correctly;
- programme pages render correct programme identity;
- archive/list cards render expected metadata;
- mobile layout holds at 375px;
- no console errors.

---

## Live Routing Smoke Gate

A routing/Function change can pass a green build, green `npm test`, and clean lint while still being broken in production — Cloudflare gives a matched Pages Function routing precedence over `public/_redirects` for the same path in ways local tooling (`wrangler pages dev`) does not reliably reproduce. This is not hypothetical: it shipped once (see Release Archive).

Any release that touches routing — `src/App.jsx`, `scripts/route-manifest.js`, `scripts/generate-redirects.js`, or anything under `functions/` — does not close until `npm run smoke:live` passes against the live deploy:

```bash
npm run smoke:live
# or, against a preview URL before promoting:
SMOKE_BASE_URL=https://<preview>.pages.dev npm run smoke:live
```

It asserts real HTTP status codes (known routes, unknown routes, legacy redirects, slash canonicalization) and greps the Googlebot-UA response for a record-specific `og:title`, reading its route sample live from `scripts/route-manifest.js` rather than a hardcoded list, so it keeps covering current records as the corpus grows.

---

## Deployment Status Vocabulary

A release's state is one of the following. Use this vocabulary verbatim when reporting release status — don't invent synonyms.

| Status | Meaning |
|---|---|
| **MERGED — PRODUCTION VERIFICATION PENDING** | On `main`; exact production SHA not yet verified. |
| **DEPLOYING** | Cloudflare Pages building/propagating. |
| **DEPLOYMENT FAILED — PLATFORM BUILD FAILURE** | Cloudflare could not install or build the revision. |
| **LIVE — VERIFIED** | `deployment.json` matches current `main` SHA and live smoke passes. |

A release closes only as **LIVE — VERIFIED**.

---

## After Every Release

After a release ships:

1. Verify live at `faultlinewatch.com`.
2. Move or remove shipped actionable work from the Outstanding Work Queue.
3. Add the shipped release to the Release Archive with objective, manifest reference, commit hash, implementation notes, and historical rationale.
4. Preserve any non-implemented institutional learning in the Institutional Learning Register.
5. Update OPERATIONS.md only if the operating workflow, repository map, file map, or implementation rules changed.

---

## Operating Principle

OPERATIONS.md should be boring, stable, and re-enterable.

If a future edit adds current status, release chronology, long diagnosis, or historical explanation, the edit probably belongs somewhere else.
