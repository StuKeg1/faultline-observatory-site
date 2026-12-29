/**
 * prerender.test.js — verifies the generated static HTML contract.
 *
 * These tests run against dist/, so they require a completed `npm run build`.
 * If dist/ is absent they skip rather than fail, so that `npm test` remains
 * runnable without a build; CI runs build before test.
 */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { extractHeadTags, mergeHead, composePage } from "./prerender.js";
import { ALL_RECORDS } from "../src/data/corpus.js";
import { renderFrozenRecords } from "../tests/frozen-r2/frozenRender.js";
import { getAssessmentHistory } from "../src/data/derive.js";
import { getEvidenceBrief } from "../src/data/evidenceBrief.js";

const ROOT = path.dirname(fileURLToPath(import.meta.url)).replace(/scripts$/, "");
const DIST = path.join(ROOT, "dist");
const PUBLIC_DIR = path.join(ROOT, "public");
const BASE_URL = "https://faultlinewatch.com";

const hasBuild = fs.existsSync(path.join(DIST, "index.html"));
const skip = hasBuild ? false : "dist/ not built — run `npm run build` first";

function read(route) {
  return fs.readFileSync(path.join(DIST, route, "index.html"), "utf8");
}

function head(html) {
  const match = /<head>([\s\S]*?)<\/head>/i.exec(html);
  assert.ok(match, "document has a <head>");
  return match[1];
}

function body(html) {
  const open = html.indexOf('<div id="root">');
  const close = html.lastIndexOf("</div>");
  if (open === -1 || close <= open) return "";
  return html.slice(open + '<div id="root">'.length, close);
}

function sitemapRoutes(filename) {
  const xml = fs.readFileSync(path.join(PUBLIC_DIR, filename), "utf8");
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) =>
    m[1].replace(BASE_URL, "")
  );
}

function count(haystack, needle) {
  return haystack.split(needle).length - 1;
}

function readDistTextFiles(dir = DIST) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const target = path.join(dir, entry.name);
    if (entry.isDirectory()) return readDistTextFiles(target);
    if (!entry.isFile()) return [];
    return [fs.readFileSync(target, "utf8")];
  });
}

// ─── PURE UNITS ──────────────────────────────────────────────
// These need no build and always run.

test("extractHeadTags lifts leading hoistable tags and leaves the body intact", () => {
  const fragment =
    '<title>T</title><meta name="description" content="D"/>' +
    '<link rel="canonical" href="https://x/"/><main>content</main>';
  const { tags, body: rendered } = extractHeadTags(fragment);
  assert.equal(tags.length, 3);
  assert.equal(rendered, "<main>content</main>");
});

test("extractHeadTags does not reach past the first non-hoistable tag", () => {
  // SVG <title> elements are used for accessible names on record pages and
  // must never be lifted into the document head.
  const fragment = '<title>Page</title><svg><title>Chart</title></svg>';
  const { tags, body: rendered } = extractHeadTags(fragment);
  assert.equal(tags.length, 1);
  assert.ok(rendered.includes("<title>Chart</title>"));
});

test("mergeHead replaces existing keys rather than appending duplicates", () => {
  const template =
    '<head><title>Default</title><meta property="og:title" content="Default"/></head>';
  const merged = mergeHead(template, [
    "<title>Page</title>",
    '<meta property="og:title" content="Page"/>',
  ]);
  assert.equal((merged.match(/<title>/g) || []).length, 1);
  assert.equal((merged.match(/og:title/g) || []).length, 1);
  assert.ok(merged.includes("<title>Page</title>"));
});

test("mergeHead appends keys the template does not already carry", () => {
  const merged = mergeHead("<head><title>D</title></head>", [
    '<link rel="canonical" href="https://x/"/>',
  ]);
  assert.ok(merged.includes('rel="canonical"'));
});

test("composePage mounts the rendered body inside the root element", () => {
  const page = composePage(
    '<html><head><title>D</title></head><body><div id="root"></div></body></html>',
    '<title>P</title><main>hello</main>'
  );
  assert.ok(page.includes('<div id="root"><main>hello</main></div>'));
  assert.ok(!/<div id="root">\s*<title>/.test(page));
});

// ─── GENERATED OUTPUT ────────────────────────────────────────

test("every sitemap URL has a generated HTML page", { skip }, () => {
  for (const filename of ["sitemap-records.xml", "sitemap-notes.xml", "sitemap-pages.xml"]) {
    for (const route of sitemapRoutes(filename)) {
    assert.ok(
      fs.existsSync(path.join(DIST, route, "index.html")),
      `missing generated page for ${route}`
    );
    }
  }
});

test("record pages carry substantive content before JavaScript runs", { skip }, () => {
  for (const route of sitemapRoutes("sitemap-records.xml")) {
    const id = route.split("/").filter(Boolean).at(-1).toUpperCase();
    const record = ALL_RECORDS.find((item) => item.id === id);
    const rendered = body(read(route));

    assert.ok(record, `${id} is missing from ALL_RECORDS`);
    assert.ok(rendered.length > 4000, `${id} body is only ${rendered.length} bytes`);
    assert.ok(rendered.includes(id), `${id} body omits its own identifier`);
    for (const section of ["Verification Matrix", "State Warrant", "Assessment History", "Mutation Log", "Evidence Sources"]) {
      assert.ok(rendered.includes(section), `${id} body omits ${section}`);
    }
    if (record.mechanisms?.length) assert.ok(rendered.includes("Mechanisms"), `${id} body omits mechanisms`);
    if (record.lineage?.items?.length) assert.ok(rendered.includes("Claim Lineage"), `${id} body omits claim lineage`);
    if (record.openQuestions?.length) assert.ok(rendered.includes("Questions on record"), `${id} body omits open questions`);
  }
});

test("record-reading repair preserves assessment authority and discloses evidence relationships", { skip }, async () => {
  for (const id of ["fr-ai-0008", "fr-bt-0005", "fr-am-0001", "fr-bt-0001", "fr-qe-0001"]) {
    const rendered = body(read(`/the-record/${id}/`));
    const warrant = rendered.match(/<div class="warrant-panel"[\s\S]*?<\/section>/)?.[0];
    assert.ok(warrant, id);
    if (warrant.includes("Assessment context")) assert.ok(warrant.indexOf("Current assessment") < warrant.indexOf("Assessment context"), id);
    assert.ok(!warrant.includes("Why this state?"), id);
    assert.ok(rendered.includes("not counts of independent studies or patients"), id);
    if (id !== "fr-qe-0001") assert.ok(rendered.includes('<details class="evidence-description">'), id);
  }
  const frozenPages = await renderFrozenRecords(["/the-record/fr-ai-0008/", "/the-record/fr-bt-0005/"]);
  const imaging = frozenPages["/the-record/fr-ai-0008/"];
  assert.ok(imaging.includes("Recorded as 15 Jan 2024"));
  assert.ok(imaging.includes("Original question date unconfirmed"));
  assert.ok(imaging.includes('id="historical-date-note"'));
  assert.ok(!imaging.includes("date uncertain (legacy)"), "public page should not expose the governed internal label");
  assert.ok(imaging.includes("wording revised 2026-09-06"));
  assert.ok(imaging.includes("verification-stage correction"));
  assert.ok(!imaging.includes("On record for"));
  const kidney = frozenPages["/the-record/fr-bt-0005/"];
  assert.ok(kidney.includes("not another patient or independent replication"));
  assert.ok(kidney.includes('href="#evidence-IN-003"'));
  assert.ok(kidney.includes('href="#evidence-IN-008"'));
  assert.ok(kidney.includes('id="evidence-IN-003"'));
  assert.ok(kidney.includes('id="evidence-IN-008"'));
});

test("Evidence Brief prototype is prerendered for every record", { skip }, () => {
  for (const route of sitemapRoutes("sitemap-records.xml")) {
    const id = route.split("/").filter(Boolean).at(-1).toUpperCase();
    const rendered = body(read(route));
    const map = rendered.match(/<aside class="evidence-brief"[\s\S]*?<\/aside>/)?.[0];
    assert.ok(map, `${id}: reading map missing`);
    const record = ALL_RECORDS.find((item) => item.id === id);
    const brief = getEvidenceBrief(record);
    const evidenceId = brief.whatChanged?.evidenceId;
    assert.equal(map.includes("What changed?"), Boolean(evidenceId), `${id}: update heading`);
    assert.equal((map.match(/href="#s-warrant"/g) ?? []).length, 1, `${id}: current assessment link`);
    if (evidenceId) {
      assert.ok(!/\bVS-\d{2}\b/.test(map), `${id}: stage codes belong in the State Warrant`);
      assert.ok(map.includes(`href="#evidence-${evidenceId}"`));
      assert.ok(rendered.includes(`id="evidence-${evidenceId}"`));
    }
    assert.equal(map.includes("Questions on record"), brief.questionCount > 0);
    assert.equal(map.includes("Mechanisms and barriers"), brief.attractorCount > 0);
    assert.ok(!map.includes("Attractor"));
    assert.ok(rendered.indexOf(map) < rendered.indexOf('id="s-matrix"'), `${id}: map must precede matrix`);
    for (const target of ["s-warrant", "evidence-entries", ...(brief.questionCount > 0 ? ["s-open-questions"] : []), ...(brief.attractorCount > 0 ? ["s-mechanisms"] : [])]) {
      assert.ok(map.includes(`href="#${target}"`), `${id}: missing link ${target}`);
      assert.ok(rendered.includes(`id="${target}"`), `${id}: missing target ${target}`);
    }
    const escape = (text) => text.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;").replaceAll("'", "&#x27;");
    assert.ok(!map.includes(escape(record.assessments.at(-1).summary)), `${id}: duplicates assessment prose`);
    for (const item of (record.mechanisms ?? []).filter((item) => item.type === "ATTRACTOR")) {
      assert.ok(!map.includes(escape(item.description)), `${id}: duplicates Attractor prose`);
    }
    for (const item of record.openQuestions ?? []) assert.ok(!map.includes(escape(item.question)), `${id}: duplicates question prose`);

  }
});

test("evidence entries are present without JavaScript", { skip }, () => {
  // The sources panel is collapsed by default via native <details>, so the
  // entries must still be in the markup.
  for (const route of sitemapRoutes("sitemap-records.xml")) {
    const rendered = body(read(route));
    assert.ok(rendered.includes('class="evidence-list"'), `${route} omits the evidence list`);
    assert.ok(/class="ev-code"/.test(rendered), `${route} omits evidence entry codes`);
  }
});

test("audited record provenance is present in public static HTML", { skip }, async () => {
  const expected = [
    ["/the-record/fr-ai-0009/", "10.1038/s41586-025-08744-2"],
    ["/the-record/fr-qe-0007/", "10.1038/s41586-021-04257-w"],
    ["/the-record/fr-bt-0004/", "10.1200/JCO.2026.44.17_suppl.LBA100"],
  ];

  const frozenPages = await renderFrozenRecords(expected.map(([route]) => route));
  for (const [route, reference] of expected) {
    const rendered = frozenPages[route];
    assert.match(
      rendered,
      /class="(?:ev-source-reference|ev-structured-source)"/,
      `${route} hides source provenance`,
    );
    assert.ok(rendered.includes(reference), `${route} omits ${reference}`);
  }
});

test("note pages carry their content before JavaScript runs", { skip }, () => {
  for (const route of sitemapRoutes("sitemap-notes.xml")) {
    const id = route.split("/").filter(Boolean).at(-1).toUpperCase();
    const rendered = body(read(route));
    assert.ok(rendered.length > 4000, `${id} body is only ${rendered.length} bytes`);
    assert.ok(rendered.includes(id), `${id} body omits its own identifier`);
  }
});

test("titles, descriptions and canonical links are page-specific", { skip }, () => {
  const routes = [
    ...sitemapRoutes("sitemap-records.xml"),
    ...sitemapRoutes("sitemap-notes.xml"),
    ...sitemapRoutes("sitemap-pages.xml"),
  ];
  const titles = new Set();

  for (const route of routes) {
    const h = head(read(route));

    assert.equal((h.match(/<title>/g) || []).length, 1, `${route} has more than one <title>`);
    assert.equal((h.match(/rel="canonical"/g) || []).length, 1, `${route} has more than one canonical link`);

    const canonical = /<link rel="canonical" href="([^"]+)"/.exec(h);
    assert.ok(canonical, `${route} has no canonical link`);
    assert.equal(canonical[1], `${BASE_URL}${route}`, `${route} canonical link points elsewhere`);

    const title = /<title>([\s\S]*?)<\/title>/.exec(h)[1];
    if (route !== "/") assert.notEqual(title, "Faultline Observatory", `${route} still carries the default title`);
    titles.add(title);

    for (const key of ["og:title", "og:description", "og:url", "twitter:title", "twitter:description", 'name="description"']) {
      const occurrences = h.split(key).length - 1;
      assert.equal(occurrences, 1, `${route} has ${occurrences} occurrences of ${key} in <head>`);
    }
  }

  assert.equal(titles.size, routes.length, "generated titles are not unique per page");
});

test("internal navigation is present as real anchors", { skip }, () => {
  const rendered = body(read("/the-record/fr-qe-0001/"));
  assert.ok(/<a [^>]*href="\/the-record\/fr-qe-\d{4}\/"/.test(rendered), "no related-record anchors");
  assert.ok(/<a [^>]*href="\/"/.test(rendered), "no institutional navigation anchors");
});

test("political-rumour pilot preserves its scope boundary and Observatory entry path", { skip }, () => {
  const route = "/political-rumour-accuracy-pilot/";
  const rendered = body(read(route));

  assert.ok(rendered.length > 6000, "pilot page does not carry the substantive study content");
  assert.ok(rendered.includes("Independent method pilot"), "pilot identity is missing");
  assert.ok(
    rendered.includes("sits outside the Observatory’s scientific and technological record"),
    "pilot scope boundary is missing",
  );
  assert.ok(rendered.includes("Method and sources"), "pilot method disclosure is missing");
  assert.ok(rendered.includes("What the reporting actually captured"), "pilot interpretation is missing");
  assert.ok(rendered.includes("The key failure was a collapse of claim types"), "pilot institutional lesson is missing");
  assert.ok(rendered.includes("Why there is no journalist leaderboard"), "pilot leaderboard limitations are missing");
  assert.ok(rendered.includes("must not be presented as a publication or journalist accuracy rate"), "pilot rate caveat is missing");
  assert.ok(rendered.includes("Terence Eden’s challenge"), "pilot challenge attribution is missing");
  assert.ok(rendered.includes("GPT-5.6 Sol, medium reasoning"), "pilot model disclosure is missing");
  assert.ok(!rendered.includes("Research window:"), "pilot still exposes the retired research-window metadata");
  assert.ok(!rendered.includes("Resolved: 20 July 2026"), "pilot still exposes the retired resolution metadata");
  assert.ok(!rendered.includes("Claim register"), "pilot still exposes the long claim register");
  assert.ok(rendered.includes('href="/"'), "pilot has no entry path to the Observatory homepage");
  assert.ok(!rendered.includes('href="/welcome/"'), "pilot still exposes a competing secondary action");
});

test("generated pages load the same hashed entry bundle as the shell", { skip }, () => {
  const shellScript = /<script type="module"[^>]*src="([^"]+)"/.exec(
    fs.readFileSync(path.join(DIST, "index.html"), "utf8")
  )[1];

  for (const route of sitemapRoutes("sitemap-records.xml")) {
    assert.ok(read(route).includes(shellScript), `${route} does not load ${shellScript}`);
  }
});

test("generation is deterministic for a fixed corpus", { skip }, () => {
  const first = read("/the-record/fr-qe-0001/");
  const second = read("/the-record/fr-qe-0001/");
  assert.equal(first, second);
});

test("legacy Verification Stage provenance is disclosed without exposing its restricted authority", { skip }, () => {
  const recordPages = sitemapRoutes("sitemap-records.xml").map((route) => ({
    route,
    rendered: body(read(route)),
  }));

  const markerNeedle = 'class="stage-provenance-ref"';
  const noteNeedle = 'id="stage-provenance-documentation"';
  const affected = recordPages.filter(({ rendered }) => rendered.includes(markerNeedle));
  const multiMarker = affected.filter(({ rendered }) => count(rendered, markerNeedle) > 1);
  const reviewedHistories = ALL_RECORDS.map((record) => ({
    assessments: getAssessmentHistory(record),
  })).filter(({ assessments }) =>
    assessments.some((assessment) => assessment.verificationStageProvenance)
  );
  const markerCount = ({ assessments }) => {
    const reviewed = assessments.filter((assessment) => assessment.verificationStageProvenance).length;
    const currentIsReviewed = assessments.at(-1)?.verificationStageProvenance ? 1 : 0;
    return reviewed + currentIsReviewed;
  };
  const expectedMarkers = reviewedHistories.reduce((total, history) => total + markerCount(history), 0);
  const expectedMultiMarkerRecords = reviewedHistories.filter((history) => markerCount(history) > 1).length;

  assert.equal(
    recordPages.reduce((total, { rendered }) => total + count(rendered, markerNeedle), 0),
    expectedMarkers,
    "unexpected provenance marker count",
  );
  assert.equal(affected.length, reviewedHistories.length, "unexpected affected-record count");
  assert.equal(multiMarker.length, expectedMultiMarkerRecords, "unexpected multi-marker record count");

  for (const { route, rendered } of affected) {
    assert.equal(count(rendered, noteNeedle), 1, `${route} must carry exactly one disclosure note`);
    assert.ok(
      rendered.includes('href="/documentation-requests/"'),
      `${route} disclosure does not link to the documented request process`,
    );
  }

  const unaffected = body(read("/the-record/fr-qe-0001/"));
  assert.equal(count(unaffected, markerNeedle), 0, "FR-QE-0001 must not carry a provenance marker");
  assert.equal(count(unaffected, noteNeedle), 0, "FR-QE-0001 must not carry a disclosure note");

  const deployableText = readDistTextFiles().join("\n");
  assert.equal(deployableText.includes("1aDpuzdV01cWV9ZOZ17r_R1UbrUDJqUPoKH6b359kJhA"), false);
  assert.equal(deployableText.includes("Review authority"), false);
});

test("reading guide is discoverable, prerendered and links to real evidence fragments", { skip }, async () => {
  const { READING_GUIDES } = await import("../src/data/readingGuides.js");
  for (const guide of READING_GUIDES) {
    const route = `notes/${guide.id.toLowerCase()}`;
    const html = read(route);
    assert.ok(read("reading-room").includes(`/notes/${guide.id.toLowerCase()}/`));
    assert.ok(html.includes(guide.title));
    assert.ok(html.includes("Reading Guide"));
    assert.ok(html.includes("State Warrant remains the authority"));
    assert.ok(sitemapRoutes("sitemap-notes.xml").includes(`/${route}/`));
    for (const ref of guide.reviewedRecords) {
      const record = ALL_RECORDS.find(r => r.id === ref.id);
      assert.ok(record.assessments.some(a => a.id === ref.assessmentId));
      for (const id of ref.entries) {
        assert.ok(record.instances.some(i => i.id === id));
        const target = `the-record/${ref.id.toLowerCase()}`;
        assert.ok(html.includes(`/${target}/#evidence-${id}`));
        assert.ok(read(target).includes(`id="evidence-${id}"`));
      }
    }
  }
});
