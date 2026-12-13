/** F1-02: the programmes route's SEO description must match the canonical programme register. */
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { PROGRAMMES } from "../data/corpus.js";

const source = readFileSync(new URL("./Stubs.jsx", import.meta.url), "utf8");

test("F1-02: programmes PageMeta uses the canonical four-programme count", () => {
  const metadata = source.match(
    /<PageMeta\s+title="Programmes"\s+description="([^"]+)"\s+path="\/programmes\/"\s*\/>/
  );
  assert.ok(metadata, "expected programmes route PageMeta with explicit description");
  assert.equal(PROGRAMMES.length, 4, "programme additions require metadata review");
  assert.match(metadata[1], /^Four observation programmes tracking frontier claims in /);
  assert.doesNotMatch(metadata[1], /Five observation programmes/);
  assert.deepEqual(
    PROGRAMMES.map(({ id }) => id),
    ["PROG-QE", "PROG-AI", "PROG-AM", "PROG-BT"]
  );
});
