# Cloudflare build entry-point repair — isolated candidate

**Date:** 2026-12-06  
**Status:** DRAFT / DO NOT MERGE without routing-parity acceptance  
**Scope:** only the missing Wrangler deployment entry point for the `faultline-observatory-site` Workers Builds workflow.

## Root cause

Cloudflare build #6d85be59 on branch `source/am0005-d99-bounded-attribution-20261206` completed the build stage but failed `npx wrangler versions upload`:

> Missing entry-point to Worker script or to assets directory.

The Cloudflare Build settings are `npm run build` and `npx wrangler versions upload` from repository root. Previously no root `wrangler.jsonc` or `wrangler.toml` existed. `vite.config.js` outputs to `dist`, with `scripts/prerender.js` writing canonical pages into that directory.

## Proposed minimal deployment configuration

`wrangler.jsonc` declares `assets.directory = "./dist"` for the currently configured Workers deployment command, with `not_found_handling = "404-page"` to avoid silently introducing universal SPA 200 responses for unknown paths.

This declaration **may resolve the Worker-upload entry-point error**. It **does not automatically compile or include the repository's Cloudflare Pages Functions**, including:
- `functions/[[path]].js` — canonical/legacy redirects, route selection, noindex headers and real 404s
- `functions/the-record/[[recordId]].js` — record canonicalisation, legacy FR-MF redirects and proper unknown-record 404s.

The deployed system and repo operations documents historically describe Cloudflare Pages, while the inspected Cloudflare dashboard shows a Workers Builds project using `wrangler versions upload`. These two deployment models must not be conflated. A successful **Workers asset-only upload cannot alone establish behavioural parity** with Pages Functions.

## Acceptance gates

1. Repository PR CI passes with no unrelated changes.
2. Cloudflare branch build reaches **Ready** instead of the missing-entry-point error; identify its exact preview deployment.
3. Test the deployed preview for: prerendered record HTML and canonical metadata; `/the-record` → `/the-record/` (301); unknown record IDs (404); legacy `/the-record/fr-mf-0005/` redirect; canonical slash normalization and query preservation; protected routes' `X-Robots-Tag: noindex, nofollow`; unknown paths (404); `/robots.txt` and sitemap availability.
4. Compare each result to **live production**. A mismatch blocks merge, even if upload succeeds.
5. If the Worker asset-only preview omits Pages Functions behaviour, determine the correct deployment model separately: preserve Pages Functions via proper Pages project deployment (with `wrangler pages deploy` and matching Cloudflare project settings), or propose a separately scoped migration that compiles and preserves the functions. Do **not** change the build command or add an unreviewed Worker routing rewrite within this entry-point PR.
6. Separate operator approval required before merge or production deployment.

No canonical corpus, Pages Functions, SEO configuration, scientific content or MCP Worker source changed.
