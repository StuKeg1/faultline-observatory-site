// Runs ONLY inside a disposable local clone with a filesystem-only origin.
// The CI workflow creates a separate local bare repository for each scenario.
import { execFileSync } from "node:child_process";
import { readFileSync, writeFileSync, realpathSync } from "node:fs";
import { isAbsolute, join } from "node:path";
import { tmpdir } from "node:os";
import { json } from "./lpr-r3-core.js";
import { prepare, weeklyClose } from "./lpr-r3.js";
import { syntheticFindings, syntheticReview, scenarios } from "./lpr-r3-fixture.js";

const scenario = process.argv[2];
if (scenario !== "weekly-five" && !Object.hasOwn(scenarios, scenario)) throw new Error("Invalid acceptance scenario");
const git = (...args) => execFileSync("git", args, { encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] }).trim();
const origin = git("remote", "get-url", "origin");
const sandbox = process.env.R3_ACCEPTANCE_ROOT;
if (!sandbox || !isAbsolute(origin) || !realpathSync(origin).startsWith(realpathSync(sandbox) + "/") ||
    !realpathSync(process.cwd()).startsWith(realpathSync(sandbox) + "/") ||
    !realpathSync(sandbox).startsWith(realpathSync(process.env.RUNNER_TEMP || tmpdir()) + "/")) {
  throw new Error("Acceptance requires a disposable local-only repository");
}
const main = git("rev-parse", "HEAD");
async function weeklyFive() {
  const audits = Array.from({ length: 5 }, () => prepare());
  if (audits.some(audit => !audit.packet)) throw new Error("Expected five prepared audits");
  for (const audit of audits) {
    git("fetch", "origin", audit.branch);
    git("switch", "--detach", audit.head);
    const draft = syntheticFindings(audit.packet, "clean");
    push(audit.branch, draft, syntheticReview(draft), "Synthetic weekly acceptance");
  }
  const closed = await weeklyClose();
  if (closed.accepted.length !== 5 || closed.waiting.length) throw new Error("Expected five accepted audits in one weekly commit");
  git("fetch", "origin", closed.branch);
  git("switch", "--detach", closed.head);
  const parents = git("show", "-s", "--format=%P", closed.head).split(" ");
  if (parents.length !== 6 || parents[0] !== main) throw new Error("Incorrect weekly commit parents");
  for (const [index, row] of closed.accepted.entries()) {
    const number = Number(row.receipt.reviewId.split("-D")[1]);
    const first = Number(closed.accepted[0].receipt.reviewId.split("-D")[1]);
    if (number !== first + index) throw new Error("Nonconsecutive weekly review numbers");
  }
  console.log(`weekly-five: integrated five audits at ${closed.head}; comparison ${main}`);
}

const push = (branch, findings, review, message) => {
  writeFileSync("findings.json", json(findings));
  writeFileSync("review.json", json(review));
  git("add", "findings.json", "review.json");
  git("commit", "-m", message);
  const head = git("rev-parse", "HEAD");
  git("push", "origin", "HEAD:refs/heads/" + branch);
  git("switch", "--detach", main);
  return head;
};

async function singleScenario() {
  const prepared = prepare({ recordId: scenarios[scenario].recordId });
  if (!prepared.packet) throw new Error("Fixture Prepare did not create a packet");
  git("fetch", "origin", prepared.branch);
  git("switch", "--detach", prepared.head);
  const draft = syntheticFindings(prepared.packet, scenario);
  const waitUnchanged = async (head, pattern) => {
    const stopped = await weeklyClose();
    if (!stopped.waiting?.some(s => pattern.test(s))) throw new Error("Expected Close to wait: " + pattern);
    const remoteHead = git("ls-remote", "--heads", "origin", "refs/heads/" + prepared.branch).split(/\s+/)[0];
    if (remoteHead !== head) throw new Error("Waiting changed the branch head");
    git("switch", "--detach", head);
  };
  if (scenario.startsWith("review-")) {
    const initial = syntheticReview(draft, { decision: "CHANGES REQUIRED" });
    let head = push(prepared.branch, draft, initial, "Synthetic reviewer requests changes");
    await waitUnchanged(head, /CHANGES REQUIRED/);
    if (scenario === "review-revise") {
      const olderAccept = syntheticReview(draft);
      draft.instances[0].finding += " Synthetic revision addressing objection.";
      head = push(prepared.branch, draft, initial, "Synthetic auditor revises findings");
      await waitUnchanged(head, /SHA-256/);
      head = push(prepared.branch, draft, olderAccept, "Synthetic stale acceptance");
      await waitUnchanged(head, /SHA-256/);
    }
    push(prepared.branch, draft, syntheticReview(draft), "Synthetic review accepts current findings");
  } else {
    push(prepared.branch, draft, syntheticReview(draft), "Synthetic acceptance data; never real evidence");
  }
  const closed = await weeklyClose();
  const receipt = closed.accepted[0]?.receipt;
  if (!receipt) throw new Error("Fixture Close did not complete");
  const expected = scenarios[scenario].outcome;
  if (receipt.provenanceOutcome !== expected) throw new Error("Unexpected synthetic outcome");
  git("fetch", "origin", closed.branch);
  git("switch", "--detach", closed.head);
  const receiptPath = `docs/reviews/${receipt.reviewId}-${receipt.recordId}-${receipt.reviewDate}-FINAL.json`;
  if (JSON.parse(readFileSync(join(process.cwd(), receiptPath), "utf8")).provenanceOutcome !== expected) throw new Error("Receipt absent from closure tree");
  console.log(`${scenario}: ${expected}; synthetic closed head ${closed.head}; comparison ${main}`);
}

if (scenario === "weekly-five") await weeklyFive();
else await singleScenario();
