import { FOLLOWUPS_DATA, FOLLOWUPS_DOC, readFollowUps, renderFollowUps, checkFollowUpHistory, checkFollowUpList } from "./lpr-followups.js";
import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, relative, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { isDeepStrictEqual as equal } from "node:util";
import { ALL_RECORDS } from "../src/data/corpus.js";
import { buildLprQueueManifest, getNextProvenanceReviewRecord } from "../src/data/provenanceReviewQueue.js";
import { readLprDeferrals } from "./lpr-deferrals.js";
import { json, nextReviewNumber, makePacket, planClose, finalPath, renderGaps, describeClose, resumeFindings, RESTART } from "./lpr-r3-core.js";

import { editEvidence } from "./lpr-r3-render.js";

const ROOT = fileURLToPath(new URL("../", import.meta.url));
export const GAP_PATH = "docs/reviews/OPEN-SOURCE-GAPS.md";
const WORK = ["packet.json", "findings.json", "review.json"];
const BRANCH = /^lpr\/D([1-9]\d*)-(FR-[A-Z]{2}-\d{4})$/;
const SHA = /^[a-f0-9]{40}$/;
const dateNow = () => new Date().toISOString().slice(0, 10);
const require = (condition, message) => { if (!condition) throw new Error(message); };

export function readReceipts(root = ROOT) {
  const values = {};
  const walk = dir => {
    for (const entry of readdirSync(dir, { withFileTypes: true })) {
      const path = join(dir, entry.name);
      if (entry.isDirectory()) walk(path);
      else if (entry.isFile() && entry.name.endsWith(".json")) values[relative(root, path)] = JSON.parse(readFileSync(path, "utf8"));
    }
  };
  walk(join(root, "docs/reviews"));
  return values;
}

function repository(root) {
  const git = (args, { input, env, bytes = false } = {}) => execFileSync("git", args, {
    cwd: root, input, env: { ...process.env, ...env }, maxBuffer: 128 * 1024 * 1024,
    encoding: bytes ? undefined : "utf8", stdio: ["pipe", "pipe", "pipe"],
  });
  const sha = ref => git(["rev-parse", "--verify", ref]).trim();
  const read = (ref, path) => {
    const rows = git(["ls-tree", ref, "--", path]).trim();
    if (!rows) return null;
    require(/^100644 blob [a-f0-9]{40}\t/.test(rows) && rows.endsWith("\t" + path), `Not a regular data file: ${path}`);
    return git(["show", `${ref}:${path}`], { bytes: true });
  };
  const names = (from, to) => git(["diff", "--name-only", "--no-renames", "-z", from, to]).split("\0").filter(Boolean);
  const remote = () => git(["ls-remote", "--heads", "origin", "refs/heads/main", "refs/heads/lpr/*"]).trim().split("\n").filter(Boolean).map(line => {
    const [head, ref] = line.split("\t");
    return { head, branch: ref.slice("refs/heads/".length) };
  });
  const sync = () => {
    git(["fetch", "--prune", "origin", "+refs/heads/main:refs/remotes/origin/main", "+refs/heads/lpr/*:refs/remotes/origin/lpr/*"]);
    const main = sha("refs/remotes/origin/main");
    require(sha("HEAD") === main, "Trusted checkout is not current main; rerun from main");
    require(!git(["status", "--porcelain", "--untracked-files=no"]).trim(), "Trusted checkout has modified tracked files");
    return main;
  };
  const assertCurrent = main => require(remote().find(r => r.branch === "main")?.head === main, "Main advanced during operation; rerun");
  const commit = (base, parents, files, message) => {
    const temp = mkdtempSync(join(tmpdir(), "lpr-index-"));
    const env = { GIT_INDEX_FILE: join(temp, "index") };
    try {
      git(["read-tree", base], { env });
      for (const [path, content] of Object.entries(files)) {
        if (content === null) git(["update-index", "--force-remove", "--", path], { env });
        else {
          const blob = git(["hash-object", "-w", "--stdin"], { input: content }).trim();
          git(["update-index", "--add", "--cacheinfo", "100644", blob, path], { env });
        }
      }
      const tree = git(["write-tree"], { env }).trim();
      return git(["commit-tree", tree, ...parents.flatMap(p => ["-p", p]), "-F", "-"], { input: message }).trim();
    } finally { rmSync(temp, { recursive: true, force: true }); }
  };
  const push = (branch, head, expected) => git(["push", `--force-with-lease=refs/heads/${branch}:${expected ?? ""}`, "origin", `${head}:refs/heads/${branch}`]);
  return { git, sha, read, names, remote, sync, assertCurrent, commit, push };
}

function mergedOrClosed(repo, main, branch, head, receipts) {
  try {
    repo.git(["merge-base", "--is-ancestor", head, main]);
    return true;
  } catch { /* Squash merges need receipt identity below. */ }
  const match = BRANCH.exec(branch);
  if (!match) return false;
  const receipt = Object.values(receipts).find(r => r?.schemaVersion === "LPR-FINAL-1" && r.reviewId === "LPR-001-D" + match[1] && r.recordId === match[2]);
  if (!receipt || repo.read(head, "packet.json")) return false;
  const actual = repo.read(head, finalPath(receipt));
  return actual !== null && actual.equals(repo.read(main, finalPath(receipt)));
}

export function prepare({ root = ROOT, records = ALL_RECORDS, deferrals = readLprDeferrals(records), recordId = "", date = dateNow() } = {}) {
  const repo = repository(root);
  const main = repo.sync();
  const receipts = readReceipts(root);
  const refs = repo.remote().filter(r => r.branch.startsWith("lpr/"));
  const open = refs.filter(r => !mergedOrClosed(repo, main, r.branch, r.head, receipts));
  if (open.length) return { waiting: open.map(r => `Open LPR branch: ${r.branch} (${r.head})`) };
  const record = recordId ? records.find(r => r.id === recordId) : getNextProvenanceReviewRecord(records, { deferrals, date });
  require(record, "No eligible record or unknown operator record ID");
  const number = nextReviewNumber(records, receipts, refs.map(r => Number(BRANCH.exec(r.branch)?.[1] ?? 0)));
  const branch = `lpr/D${number}-${record.id}`;
  const packet = makePacket(record, "LPR-001-D" + number, main, receipts);
  require(WORK.every(path => !repo.read(main, path)), "Unexpected working file on main");
  const head = repo.commit(main, [main], { "packet.json": json(packet) }, `Prepare ${packet.reviewId} ${record.id}\n`);
  repo.assertCurrent(main);
  require(!repo.remote().some(r => r.branch.startsWith("lpr/") && !refs.some(old => old.branch === r.branch && old.head === r.head)), "An LPR branch appeared during Prepare");
  repo.push(branch, head);
  return { branch, head, packet };
}

// Record files are trusted main modules. Preserve their comments and all other
// source bytes; then import the transformed trusted module and compare every field.
export async function renderRecord(source, original, result) {
  let output = source;
  const replaceOne = (pattern, replacement, label, predicate = () => true) => {
    const matches = [...output.matchAll(pattern)].filter(predicate);
    require(matches.length === 1, `Cannot safely locate ${label} in record source`);
    const match = matches[0];
    output = output.slice(0, match.index) + replacement(match) + output.slice(match.index + match[0].length);
  };
  const literal = '"(?:\\\\.|[^"\\\\])*"';
  for (const c of result.corrections) output = editEvidence(output, original.id, c);
  for (const field of ["lastProvenanceReview", "provenanceReviewId", "provenanceOutcome", "provenanceRepairStatus"]) {
    replaceOne(new RegExp(`((?:^[ \\t]*|[,{}]\\s*)(?:${field}|"${field}")\\s*:\\s*)(${literal})`, "gm"), m => {
      require(JSON.parse(m[2]) === original[field], `Unexpected prior marker: ${field}`);
      return m[1] + JSON.stringify(result.updated[field]);
    }, field);
  }
  replaceOne(/(?:^[ \t]*|[,{}]\s*)(?:mutationLog|"mutationLog")\s*:\s*\[/gm, m => m[0] + "\n" + result.mutations.map(item => "    " + JSON.stringify(item) + ",").join("\n"), "mutation log");
  const imported = await import("data:text/javascript;base64," + Buffer.from(output).toString("base64"));
  require(equal(imported[original.id.replaceAll("-", "_")], result.updated), "Rendered record differs from intended closure");
  return output;
}

export async function close({ root = ROOT, records = ALL_RECORDS, deferrals = readLprDeferrals(records), branch, date = dateNow() } = {}) {
  const match = BRANCH.exec(branch ?? "");
  require(match, "Invalid LPR branch name");
  const repo = repository(root);
  const main = repo.sync();
  const remote = repo.remote().find(r => r.branch === branch);
  require(remote, "LPR branch does not exist");
  const head = remote.head;
  require(repo.sha("refs/remotes/origin/" + branch) === head, "Branch advanced during fetch; rerun");
  const packetBytes = repo.read(head, "packet.json");
  if (!packetBytes) {
    const final = repo.git(["ls-tree", "-r", "--name-only", head, "docs/reviews"]).split("\n").filter(p => p.startsWith(`docs/reviews/LPR-001-D${match[1]}-${match[2]}-`) && p.endsWith("-FINAL.json"));
    require(final.length === 1 && WORK.every(p => !repo.read(head, p)), "Missing packet; not a completed branch");
    return { waiting: ["Already closed; no second commit"], head };
  }
  const packet = JSON.parse(packetBytes);
  require(packet.schemaVersion === "LPR-PACKET-1" && packet.reviewId === "LPR-001-D" + match[1] && packet.recordId === match[2] && SHA.test(packet.baseCommit), "Invalid packet identity");
  const base = packet.baseCommit;
  repo.git(["merge-base", "--is-ancestor", base, main]);
  const chain = repo.git(["rev-list", "--reverse", `${base}..${head}`]).trim().split("\n").filter(Boolean);
  require(chain.length > 0, "Missing Prepare commit");
  let previous = base;
  for (const [i, commit] of chain.entries()) {
    require(repo.git(["show", "-s", "--format=%P", commit]).trim() === previous, "Unexpected branch history or merge");
    const names = repo.names(previous, commit);
    require(i === 0 ? equal(names, ["packet.json"]) : names.every(p => ["findings.json", "review.json"].includes(p)), "Unexpected branch change; only findings.json and review.json may change after Prepare");
    previous = commit;
  }
  require(packetBytes.equals(repo.read(chain[0], "packet.json")), "Packet changed after Prepare");
  const record = records.find(r => r.id === packet.recordId);
  require(record, "Record missing on main");
  const path = `src/data/records/${record.id}.js`;
  const mainSource = repo.read(main, path);
  require(mainSource && mainSource.equals(repo.read(base, path)), "Record changed on main since packet. " + RESTART);
  const receipts = readReceipts(root);
  // A prior receipt for this record cannot change while the record is unchanged.
  require(equal(packet, makePacket(record, packet.reviewId, base, receipts)), "Packet does not match canonical evidence and retained receipt data; operator inspection required");
  const result = planClose({ packet, record, records, receipts, findingsBytes: repo.read(head, "findings.json"), reviewBytes: repo.read(head, "review.json"), date });
  if (result.waiting) return { waiting: result.waiting, head };
  const description = describeClose(result);
  const files = {
    [path]: await renderRecord(mainSource.toString("utf8"), record, result),
    [finalPath(result.receipt)]: json(result.receipt),
    "data/lpr-queue-manifest.json": json(buildLprQueueManifest(result.records, deferrals)),
    [GAP_PATH]: renderGaps(result.receipts, result.records),
  };
  if (result.followUps.length) {
    const rows = readFollowUps(pathToFileURL(resolve(root) + "/"));
    checkFollowUpList(rows, repo.read(main, FOLLOWUPS_DOC)?.toString());
    rows.push(...result.followUps.map(row => ({
      recordId: record.id, reviewId: packet.reviewId, ...row, status: "open",
    })));
    files[FOLLOWUPS_DATA] = json(rows);
    files[FOLLOWUPS_DOC] = renderFollowUps(rows);
  }
  // Main is the tree base, so unrelated main changes are preserved. The data
  // branch remains a parent for auditability; the working files are absent.
  require(WORK.every(p => !repo.read(main, p)), "Unexpected working file on main");
  const parents = [head];
  if (main !== base) parents.push(main);
  const closed = repo.commit(main, parents, files, description + "\n");
  repo.assertCurrent(main);
  repo.push(branch, closed, head);
  return { branch, head: closed, description, receipt: result.receipt };
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  try {
    const [command, arg, existing] = process.argv.slice(2);
    if (command === "prepare") console.log(json(prepare({ recordId: arg ?? "" })));
    else if (command === "close") {
      const result = await close({ branch: arg });
      console.log(result.waiting ? result.waiting.join("\n") : result.description + "\n\nClosed head: " + result.head);
      if (result.description && process.env.GITHUB_STEP_SUMMARY) writeFileSync(process.env.GITHUB_STEP_SUMMARY, result.description + "\n", { flag: "a" });
    } else if (command === "template") {
      console.log(json(resumeFindings(JSON.parse(readFileSync(arg, "utf8")), existing ? JSON.parse(readFileSync(existing, "utf8")) : null)).trimEnd());
    } else if (command === "gaps") {
      const expected = renderGaps(readReceipts(), ALL_RECORDS);
      if (arg === "--check") require(readFileSync(join(ROOT, GAP_PATH), "utf8") === expected, "Open source gaps list is stale");
      else writeFileSync(join(ROOT, GAP_PATH), expected);
    } else if (command === "followups") {
      const rows = readFollowUps(pathToFileURL(ROOT));
      if (arg === "--check") {
        checkFollowUpList(rows, readFileSync(join(ROOT, FOLLOWUPS_DOC), "utf8"));
        if (process.env.R1_COMPARISON_SHA && !/^0+$/.test(process.env.R1_COMPARISON_SHA)) {
          const prior = repository(ROOT).read(process.env.R1_COMPARISON_SHA, FOLLOWUPS_DATA);
          if (prior) checkFollowUpHistory(JSON.parse(prior), rows);
        }
      } else writeFileSync(join(ROOT, FOLLOWUPS_DOC), renderFollowUps(rows));
    } else throw new Error("Usage: lpr-r3.js prepare [recordId] | close <branch> | template <packet> [findings] | gaps [--check] | followups [--check]");
  } catch (error) {
    console.error("LPR stopped:", error.message);
    process.exitCode = 1;
  }
}
