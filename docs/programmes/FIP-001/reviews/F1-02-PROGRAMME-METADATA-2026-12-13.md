# F1-02 — Programme-count metadata: bounded Stage 2 source investigation

**Date:** 13 December 2026  
**Workstream:** WS-02 / Stage 2  
**Source baseline:** `main@4033b488882bedec1861e8e1e6e777f4061b15b1`  
**Status:** Source defect **CONFIRMED**; production meta / deployment **NOT INDEPENDENTLY VERIFIED**. Evidence-only; no implementation authorised.

## Allegation and scope

The original 15 November audit F1-02 reports that the `/programmes/` meta description says **“Five observation programmes”** while the page lists **four**. This exact allegation is reproduced in `AUDIT-RECONCILIATION-REGISTER-v1.0.md` and `FINDINGS.csv` (F1-02: Programme count metadata). Stage 0 allocated F1-02 to source/receipt verification in Stage 2 and did **not** accept or repair it.

## Current source verification

1. [`src/pages/Stubs.jsx`](../../../src/pages/Stubs.jsx), `Programmes()`: `<PageMeta title="Programmes" description="Five observation programmes tracking frontier claims in Quantum Engineering, Artificial Intelligence, Advanced Materials, Physics & Energy, and Biotechnology & Life Sciences." path="/programmes/" />`. The string lists **four named domains** but labels them “Five”.
2. [`src/data/corpus.js`](../../../src/data/corpus.js), `PROGRAMMES`: **four** declarations: `PROG-QE`, `PROG-AI`, `PROG-AM`, `PROG-BT`. `Programmes()` renders `PROGRAMMES.map(...)`; it does not dynamically add a fifth programme.
3. [`src/components/PageMeta.jsx`](../../../src/components/PageMeta.jsx) uses the supplied `description` as `<meta name="description" content={desc} />` on non-homepage routes. The programmes route is non-homepage; the mismatch is therefore in the source of the page's metadata, rather than merely historical copy in an audit.
4. [`src/App.jsx`](../../../src/App.jsx) exposes `/programmes` via the `Programmes` component. An older `PROG-MF` redirect to `PROG-AM` is a compatibility route, not a fifth active programme.
5. [A01 15 Nov source review](reviews/A01-2026-11-15.md) already reported four programmes; it was a bounded cross-surface count check, **not acceptance of this meta description**.

## Independent public observation and limits

The public [Programmes page](https://faultlinewatch.com/programmes/) was retrieved on 13 December 2026 via external web retrieval; exposed body content listed **four** programme cards with 8 QE, 9 AI, 8 AM and 7 BT records. However the retrieval was marked **crawled three weeks earlier**, did not expose raw `<head>` metadata, and did not pin the deployment commit. Attempts to retrieve a live deployment fingerprint from that tool failed. An independent network request for HTML from the execution environment was blocked by DNS resolution failure. **Do not claim a live-production SEO defect proved by an actual same-build HTML head inspection.**

## Disposition and narrowly bounded next step

**F1-02: CONFIRMED SOURCE METADATA COUNT MISMATCH; LIVE-BUILD VERIFICATION OPEN; SIMPLE EDITORIAL REPAIR CANDIDATE.** The source is internally inconsistent even though the canonical programme dataset and page body correctly enumerate four. This does **not** establish scientific-record, FCIF, MCP or data-count corruption, and is not evidence that a fifth programme should be invented. Do not infer SEO rankings or search-index effects.

Recommended **separately authorised** fix: change only `src/pages/Stubs.jsx` metadata phrase from “Five observation programmes” to “Four observation programmes” (or an evergreen count-neutral “Observation programmes”), preserve the four domain descriptions and existing canonical route, and add a regression test asserting the page metadata against `PROGRAMMES.length` or a count-neutral assertion. Before closing the implementation, capture same-build production `<meta name="description">` and `/deployment.json` if accessible; distinguish source test success from live verification. No automated bulk metadata rewrite, new programme, corpus alteration, MCP change or merge authorised here.

**Acceptance gate:** reviewer validates the two exact source locators and the production evidence limitation; operator separately accepts this investigation and decides whether to implement, defer or decline the editorial correction.
