import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { HOME_QUESTIONS, resolveHomeQuestion } from "../src/pages/homeQuestions.js";
import { getCurrentAssessment } from "../src/data/derive.js";
import { ALL_RECORDS } from "../src/data/corpus.js";

const ROOT = path.dirname(fileURLToPath(import.meta.url)).replace(/scripts$/, "");
const INDEX = path.join(ROOT, "dist", "index.html");
const hasBuild = fs.existsSync(INDEX);
const skip = hasBuild ? false : "dist/index.html not built — run npm run build first";

function escapeHtmlText(value) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll(">", "&gt;")
    .replaceAll("<", "&lt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#x27;");
}

test("homepage prerender preserves Refined A for every direct Frontier Record question", { skip }, () => {
  const html = fs.readFileSync(INDEX, "utf8");
  const recordEntries = HOME_QUESTIONS.filter((entry) => entry.target.type === "record");
  assert.ok(recordEntries.length >= 3, "expected at least three direct record questions");

  for (const entry of recordEntries) {
    const record = ALL_RECORDS.find((candidate) => candidate.id === entry.target.id);
    assert.ok(record, `missing canonical record ${entry.target.id}`);
    const resolved = resolveHomeQuestion(entry);
    const current = getCurrentAssessment(record);

    assert.ok(html.includes(`home-question-card home-question-card--record`), "homepage omits record discovery-card class");
    assert.ok(html.includes(record.id), `${record.id} missing from homepage prerender`);
    assert.ok(html.includes(entry.question), `${record.id} question missing from homepage prerender`);
    assert.ok(html.includes(record.claim.shortLabel), `${record.id} canonical title missing from homepage prerender`);
    assert.ok(html.includes(escapeHtmlText(resolved.introduction)), `${record.id} reviewed introduction missing from homepage prerender`);
    assert.ok(html.toLowerCase().includes(current.pressureState.toLowerCase()), `${record.id} Pressure State missing from homepage prerender`);
  }

  const openRecordCount = (html.match(/Follow the evidence/g) || []).length;
  assert.ok(openRecordCount >= recordEntries.length, "homepage prerender does not expose Follow the evidence for every direct record question");
});

test("homepage identity JSON-LD is valid, bounded, and absent from record pages", { skip }, () => {
  const html = fs.readFileSync(INDEX, "utf8");
  const scripts = [...html.matchAll(/<script type="application\/ld\+json" data-faultline-identity="homepage">([\s\S]*?)<\/script>/g)];
  assert.equal(scripts.length, 1, "exactly one homepage identity graph");
  const graph = JSON.parse(scripts[0][1]);
  assert.equal(graph["@context"], "https://schema.org");
  assert.deepEqual(graph["@graph"].map((entry) => entry["@type"]), ["Organization", "WebSite"]);
  const [organization, website] = graph["@graph"];
  assert.equal(organization.name, "Faultline Observatory");
  assert.equal(organization.url, "https://faultlinewatch.com");
  assert.deepEqual(organization.sameAs, ["https://x.com/FaultlineWatch"]);
  assert.equal(website.url, "https://faultlinewatch.com/");
  assert.equal(website.publisher["@id"], organization["@id"]);
  assert.equal(html.includes('<link rel="canonical" href="https://faultlinewatch.com/"'), true);
  const recordPage = path.join(ROOT, "dist", "the-record", "fr-qe-0005", "index.html");
  assert.ok(fs.existsSync(recordPage), "record prerender must exist");
  const recordHtml = fs.readFileSync(recordPage, "utf8");
  assert.equal(recordHtml.includes('data-faultline-identity="homepage"'), false, "homepage schema leaked to record");
  assert.equal(recordHtml.includes("ClaimReview"), false, "no unsupported ClaimReview markup");
});
