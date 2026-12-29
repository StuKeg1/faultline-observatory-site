import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync, existsSync } from "node:fs";
import { createHash } from "node:crypto";
import { execFileSync } from "node:child_process";
import { join } from "node:path";
import { ALL_RECORDS as frozen } from "../tests/frozen-r2/corpus.js";
import { ALL_RECORDS as live } from "../src/data/corpus.js";

const BASE = "1a3c0cf1da974ed044e6e4c5b1e991e718a5e55f";
const root = new URL("../tests/frozen-r2/", import.meta.url);
const sha256 = bytes => createHash("sha256").update(bytes).digest("hex");
const hashes = Object.fromEntries(readFileSync(new URL("SHA256SUMS", root), "utf8").trim().split("\n").map(line => {
  const [hash, name] = line.split("  ");
  return [name, hash];
}));

test("R2 frozen corpus, index and closed undo helper equal their exact baseline Git blobs", () => {
  const names = readdirSync(new URL("records/", root)).sort();
  assert.equal(names.length, 32);
  assert.deepEqual(names, Object.keys(hashes).sort());
  assert.deepEqual(frozen.map(r => r.id + ".js").sort(), names);
  for (const name of names) {
    const bytes = readFileSync(new URL("records/" + name, root));
    assert.equal(sha256(bytes), hashes[name], name + " frozen SHA-256 mismatch");
    assert.deepEqual(bytes, execFileSync("git", ["show", BASE + ":src/data/records/" + name]), name + " differs from frozen baseline");
  }
  for (const name of ["corpus.js", "historicalCheckpointTestSupport.js"]) {
    assert.deepEqual(readFileSync(new URL(name, root)), execFileSync("git", ["show", BASE + ":src/data/" + name]), name + " differs from frozen baseline");
  }
});

for (const snapshot of frozen) {
  test("R2 frozen history is an unchanged live suffix/prefix: " + snapshot.id, () => {
    const record = live.find(r => r.id === snapshot.id);
    assert.ok(record, snapshot.id + " missing from live corpus");
    assert.deepEqual(record.mutationLog.slice(record.mutationLog.length - snapshot.mutationLog.length), snapshot.mutationLog, "frozen mutation log changed");
    assert.deepEqual(record.assessments.slice(0, snapshot.assessments.length), snapshot.assessments, "frozen assessments changed");
  });
}

test("R2 frozen modules are not runtime imports or deployed files", () => {
  const walk = dir => readdirSync(dir, { withFileTypes: true }).flatMap(e => {
    const path = join(dir, e.name);
    return e.isDirectory() ? walk(path) : [path];
  });
  for (const path of walk("src").filter(p => /\.(?:js|jsx|ts|tsx)$/.test(p) && !p.endsWith(".test.js"))) {
    assert.doesNotMatch(readFileSync(path, "utf8"), /tests\/frozen-r2|frozen-r2\//, path);
  }
  if (existsSync("dist")) {
    assert.ok(walk("dist").every(p => !p.includes("frozen-r2") && !p.endsWith("SHA256SUMS")));
  }
});
