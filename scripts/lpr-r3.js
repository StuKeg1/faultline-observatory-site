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
import { json, nextReviewNumber, makePacket, planClose, finalPath, renderGaps, describeClose, resumeFindings, findingsState, sha256 } from "./lpr-r3-core.js";

import { validateFinalReceipts, validateRecordChanges } from "./validate-r1-integrity.js";
import { editEvidence } from "./lpr-r3-render.js";

const ROOT = fileURLToPath(new URL("../", import.meta.url));
export const GAP_PATH = "docs/reviews/OPEN-SOURCE-GAPS.md";
const WORK = ["packet.json", "findings.json", "review.json"];
const BRANCH = /^lpr-audit\/(\d{4}-\d{2}-\d{2})-(FR-[A-Z]{2}-\d{4})$/;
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
  const remote = () => git(["ls-remote", "--heads", "origin", "refs/heads/main", "refs/heads/lpr-audit/*", "refs/heads/lpr/week-*"]).trim().split("\n").filter(Boolean).map(line => {
    const [head, ref] = line.split("\t");
    return { head, branch: ref.slice("refs/heads/".length) };
  });
  const sync = () => {
    git(["fetch", "--prune", "origin", "+refs/heads/main:refs/remotes/origin/main", "+refs/heads/lpr-audit/*:refs/remotes/origin/lpr-audit/*", "+refs/heads/lpr/week-*:refs/remotes/origin/lpr/week-*"]);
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

const auditId = (date, recordId) => `AUD-${date.replaceAll("-", "")}-${recordId}`;
const dateValid = date => /^\d{4}-\d{2}-\d{2}$/.test(date) &&
  Number.isFinite(Date.parse(date)) && new Date(date).toISOString().slice(0, 10) === date;
const openAudits = (refs, records) => refs.flatMap(ref => {
  const match = BRANCH.exec(ref.branch);
  if (!match || !dateValid(match[1])) return [];
  const [, date, recordId] = match;
  const id = auditId(date, recordId);
  const record = records.find(row => row.id === recordId);
  const closed = record?.mutationLog.some(row => row.field === "provenance_review" && row.note?.includes(id));
  return closed ? [] : [{ ...ref, date, recordId, auditId: id }];
}).sort((a, b) => a.branch.localeCompare(b.branch));

export function prepare({ root = ROOT, records = ALL_RECORDS, deferrals = readLprDeferrals(records), recordId = "",
  date = dateNow(), event = process.env.GITHUB_EVENT_NAME, schedule = process.env.LPR_SCHEDULE } = {}) {
  if (event === "schedule" && schedule !== "on") return { waiting: ["LPR_SCHEDULE is not on"] };
  require(dateValid(date), "Invalid audit date");
  const repo = repository(root);
  const main = repo.sync();
  const refs = repo.remote();
  const open = openAudits(refs, records);
  if (open.length >= 10) return { waiting: ["10 audit branches are open; Prepare skipped"] };
  const available = records.filter(record => !open.some(audit => audit.recordId === record.id));
  const eligible = record => getNextProvenanceReviewRecord([record], { deferrals, date });
  const record = recordId ? available.find(row => row.id === recordId && eligible(row)) :
    getNextProvenanceReviewRecord(available, { deferrals, date });
  if (!record) return { waiting: [recordId ? `Record ${recordId} is unknown, deferred or already has an open audit` : "No eligible record without an open audit"] };
  const branch = `lpr-audit/${date}-${record.id}`;
  if (refs.some(ref => ref.branch === branch)) return { waiting: [`Audit already exists for ${record.id} on ${date}`] };
  const packet = makePacket(record, auditId(date, record.id), main, readReceipts(root));
  require(WORK.every(path => !repo.read(main, path)), "Unexpected working file on main");
  const head = repo.commit(main, [main], { "packet.json": json(packet) }, `Prepare ${packet.auditId}\n`);
  repo.assertCurrent(main);
  require(equal(openAudits(repo.remote(), records), open), "Open audits changed during Prepare; rerun");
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

function auditData(repo, audit, main, record, receipts) {
  const packetBytes = repo.read(audit.head, "packet.json");
  require(packetBytes, "Missing packet.json");
  const packet = JSON.parse(packetBytes);
  const base = packet.baseCommit;
  require(packet.schemaVersion === "LPR-PACKET-2" && packet.auditId === audit.auditId &&
    packet.recordId === audit.recordId && SHA.test(base), "Invalid packet identity");
  repo.git(["merge-base", "--is-ancestor", base, main]);
  const chain = repo.git(["rev-list", "--reverse", `${base}..${audit.head}`]).trim().split("\n").filter(Boolean);
  require(chain.length > 0, "Missing Prepare commit");
  let previous = base;
  for (const [index, commit] of chain.entries()) {
    require(repo.git(["show", "-s", "--format=%P", commit]).trim() === previous, "Unexpected audit history or merge");
    const names = repo.names(previous, commit);
    require(index === 0 ? equal(names, ["packet.json"]) : names.every(path => WORK.slice(1).includes(path)),
      "Unexpected audit change; only findings.json and review.json may change after Prepare");
    previous = commit;
  }
  require(packetBytes.equals(repo.read(chain[0], "packet.json")), "Packet changed after Prepare");
  const path = `src/data/records/${record.id}.js`;
  const source = repo.read(main, path);
  require(source && source.equals(repo.read(base, path)), "Record changed on main since Prepare; abandon this audit and prepare again");
  require(equal(packet, makePacket(record, audit.auditId, base, receipts)), "Packet does not match canonical evidence and retained receipt data");
  return { packet, path, source, findingsBytes: repo.read(audit.head, "findings.json"), reviewBytes: repo.read(audit.head, "review.json") };
}

function weekBranch(date) {
  const thursday = new Date(date);
  thursday.setUTCDate(thursday.getUTCDate() + 4 - (thursday.getUTCDay() || 7));
  const year = thursday.getUTCFullYear();
  const week = Math.ceil((1 + (thursday - Date.UTC(year, 0, 1)) / 86400000) / 7);
  return `lpr/week-${year}-W${String(week).padStart(2, "0")}`;
}

export async function weeklyClose({ root = ROOT, records = ALL_RECORDS, deferrals = readLprDeferrals(records), date = dateNow() } = {}) {
  require(dateValid(date), "Invalid closure date");
  const repo = repository(root);
  const main = repo.sync();
  const refs = repo.remote();
  const branch = weekBranch(date);
  const oldHead = refs.find(ref => ref.branch === branch)?.head;
  const audits = openAudits(refs, records);
  const baseReceipts = readReceipts(root);
  const followUps = readFollowUps(pathToFileURL(resolve(root) + "/"));
  checkFollowUpList(followUps, repo.read(main, FOLLOWUPS_DOC)?.toString());
  let current = records;
  let receipts = baseReceipts;
  const files = {};
  const accepted = [];
  const waiting = [];
  for (const audit of audits) {
    try {
      const record = current.find(row => row.id === audit.recordId);
      require(record, "Record missing on main");
      require(!accepted.some(row => row.audit.recordId === record.id), "Another audit for this record is already in this batch");
      require(repo.sha("refs/remotes/origin/" + audit.branch) === audit.head, "Audit advanced during fetch; rerun");
      const data = auditData(repo, audit, main, record, baseReceipts);
      const reviewId = "LPR-001-D" + nextReviewNumber(current, receipts);
      const result = planClose({ ...data, reviewId, record, records: current, receipts, date });
      if (result.waiting) {
        waiting.push(`${audit.branch}: ${result.waiting.join("; ")}`);
        continue;
      }
      const rendered = await renderRecord(data.source.toString("utf8"), record, result);
      files[data.path] = rendered;
      files[finalPath(result.receipt)] = json(result.receipt);
      followUps.push(...result.followUps.map(row => ({ recordId: record.id, reviewId, ...row, status: "open" })));
      current = result.records;
      receipts = result.receipts;
      accepted.push({ audit, receipt: result.receipt, description: describeClose(result) });
    } catch (error) {
      waiting.push(`${audit.branch}: ${error.message}`);
    }
  }
  const openIds = new Set(audits.map(audit => audit.auditId));
  const warnings = refs.filter(ref => ref.branch.startsWith("lpr/week-") &&
    !(accepted.length && ref.branch === branch)).flatMap(ref => {
    const parents = repo.git(["show", "-s", "--format=%P", ref.head]).trim().split(" ").slice(1);
    const pending = parents.some(parent => {
      const bytes = repo.read(parent, "packet.json");
      if (!bytes) return false;
      try {
        return openIds.has(JSON.parse(bytes).auditId);
      } catch {
        return false;
      }
    });
    return pending ? [`${ref.branch} is out of date; do not merge its PR`] : [];
  }).sort();
  if (!accepted.length) return { waiting: waiting.length ? waiting : ["No open audits"], accepted: [], warnings };
  const errors = [...validateRecordChanges(current, records), ...validateFinalReceipts(current, receipts, records, baseReceipts)];
  require(!errors.length, errors.join("\n"));
  require(WORK.every(path => !repo.read(main, path)), "Unexpected working file on main");
  const description = [`LPR weekly close — ${branch}`, ...accepted.map(row => row.description),
    "Audits left waiting:\n" + (waiting.length ? waiting.map(row => "- " + row).join("\n") : "- None"), ...warnings].join("\n\n");
  Object.assign(files, {
    "data/lpr-queue-manifest.json": json(buildLprQueueManifest(current, deferrals)),
    [GAP_PATH]: renderGaps(receipts, current),
    [FOLLOWUPS_DATA]: json(followUps),
    [FOLLOWUPS_DOC]: renderFollowUps(followUps),
  });
  const head = repo.commit(main, [main, ...accepted.map(row => row.audit.head)], files, description + "\n");
  repo.assertCurrent(main);
  const latest = repo.remote();
  require(accepted.every(({ audit }) => latest.some(ref => ref.branch === audit.branch && ref.head === audit.head)),
    "An accepted audit advanced during Weekly Close; rerun");
  repo.push(branch, head, oldHead);
  return { branch, head, description, waiting, accepted, warnings };
}

export function auditStatus({ root = ROOT, records = ALL_RECORDS } = {}) {
  const repo = repository(root);
  const main = repo.sync();
  const receipts = readReceipts(root);
  return openAudits(repo.remote(), records).map(audit => {
    try {
      require(repo.sha("refs/remotes/origin/" + audit.branch) === audit.head, "Audit advanced during fetch; rerun");
      const record = records.find(row => row.id === audit.recordId);
      require(record, "Record missing on main");
      const { packet, findingsBytes, reviewBytes } = auditData(repo, audit, main, record, receipts);
      if (!findingsBytes) return { ...audit, status: "new" };
      const review = reviewBytes && JSON.parse(reviewBytes);
      if (review?.findingsSha256 === sha256(findingsBytes) && review.decision === "CHANGES REQUIRED") {
        return { ...audit, status: "changes-required" };
      }
      const waiting = findingsState(packet, JSON.parse(findingsBytes));
      return { ...audit, status: waiting.length ? "incomplete" :
        review?.findingsSha256 === sha256(findingsBytes) && review.decision === "ACCEPT" ? "accepted" : "finished" };
    } catch (error) {
      return { ...audit, status: "blocked", reason: error.message };
    }
  });
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  try {
    const [command, arg, existing] = process.argv.slice(2);
    if (command === "prepare") console.log(json(prepare({ recordId: arg ?? "" })));
    else if (command === "status") console.log(json(auditStatus()));
    else if (command === "weekly-close") {
      const result = await weeklyClose();
      const summary = result.description ?? [...result.waiting, ...result.warnings].join("\n");
      console.log(result.head ? summary + "\n\nClosed head: " + result.head : summary);
      if (process.env.GITHUB_STEP_SUMMARY) writeFileSync(process.env.GITHUB_STEP_SUMMARY, summary + "\n", { flag: "a" });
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
    } else throw new Error("Usage: lpr-r3.js prepare [recordId] | weekly-close | status | template <packet> [findings] | gaps [--check] | followups [--check]");
  } catch (error) {
    console.error("LPR stopped:", error.message);
    process.exitCode = 1;
  }
}
