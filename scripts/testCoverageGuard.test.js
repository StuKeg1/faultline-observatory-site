import test from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

test("npm test explicitly includes every tracked test file", () => {
  const root = fileURLToPath(new URL("../", import.meta.url));
  const pkg = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8"));
  const listed = new Set(pkg.scripts.test.trim().split(/\s+/));
  const tracked = execFileSync("git", ["ls-files", "-z"], { cwd: root, encoding: "utf8" })
    .split("\0").filter(path => path.endsWith(".test.js"));
  const missing = tracked.filter(path => !listed.has(path));
  assert.deepEqual(missing, [], "Test files missing from npm test: " + missing.join(", "));
});
