// Runs ONLY inside a disposable local clone with a filesystem-only origin.
// The CI workflow creates a separate local bare repository for each scenario.
import { execFileSync } from "node:child_process";
import { readFileSync, writeFileSync, realpathSync } from "node:fs";
import { isAbsolute, join } from "node:path";
import { tmpdir } from "node:os";
import { json } from "./lpr-r3-core.js";
import { prepare, close } from "./lpr-r3.js";
import { syntheticFindings, syntheticReview } from "./lpr-r3-fixture.js";

const scenario = process.argv[2];
if (!["clean", "correction", "gap", "correction-gap"].includes(scenario)) throw new Error("Invalid acceptance scenario");
const git = (...args) => execFileSync("git", args, { encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] }).trim();
const origin = git("remote", "get-url", "origin");
const sandbox = process.env.R3_ACCEPTANCE_ROOT;
if (!sandbox || !isAbsolute(origin) || !realpathSync(origin).startsWith(realpathSync(sandbox) + "/") ||
    !realpathSync(process.cwd()).startsWith(realpathSync(sandbox) + "/") ||
    !realpathSync(sandbox).startsWith(realpathSync(process.env.RUNNER_TEMP || tmpdir()) + "/")) {
  throw new Error("Acceptance requires a disposable local-only repository");
}
const options = { recordId: "FR-AM-0007" };
const main = git("rev-parse", "HEAD");
const prepared = prepare(options);
if (!prepared.packet) throw new Error("Fixture Prepare did not create a packet");
git("fetch", "origin", prepared.branch);
git("switch", "--detach", prepared.head);
const draft = syntheticFindings(prepared.packet, scenario);
writeFileSync("findings.json", json(draft));
writeFileSync("review.json", json(syntheticReview(draft)));
git("add", "findings.json", "review.json");
git("commit", "-m", "Synthetic acceptance data; never real evidence");
git("push", "origin", "HEAD:refs/heads/" + prepared.branch);
git("switch", "--detach", main);
const closed = await close({ branch: prepared.branch });
if (!closed.receipt) throw new Error("Fixture Close did not complete");
const expected = scenario.includes("gap") ? "reviewed_with_gaps" : scenario.includes("correction") ? "pass_after_correction" : "verified";
if (closed.receipt.provenanceOutcome !== expected) throw new Error("Unexpected synthetic outcome");
git("fetch", "origin", prepared.branch);
git("switch", "--detach", closed.head);
const receiptPath = `docs/reviews/${closed.receipt.reviewId}-${closed.receipt.recordId}-${closed.receipt.reviewDate}-FINAL.json`;
if (JSON.parse(readFileSync(join(process.cwd(), receiptPath), "utf8")).provenanceOutcome !== expected) throw new Error("Receipt absent from closure tree");
console.log(`${scenario}: ${expected}; synthetic closed head ${closed.head}; comparison ${main}`);
