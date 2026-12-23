import fs from "node:fs";
import { ALL_RECORDS } from "../src/data/corpus.js";
import { buildLprQueueManifest } from "../src/data/provenanceReviewQueue.js";
import { readLprDeferrals } from "./lpr-deferrals.js";

const path = new URL("../data/lpr-queue-manifest.json", import.meta.url);
const manifest = buildLprQueueManifest(ALL_RECORDS, readLprDeferrals(ALL_RECORDS));
const expected = JSON.stringify(manifest, null, 2) + "\n";
if (process.argv.includes("--check")) {
  const actual = fs.readFileSync(path, "utf8");
  if (actual !== expected) {
    console.error("LPR queue manifest stale: run node scripts/generate-lpr-queue-manifest.js and commit the result with the record update.");
    process.exit(1);
  }
  console.log("LPR queue manifest verified:", manifest.nextRecordId);
} else {
  fs.writeFileSync(path, expected);
  console.log("LPR queue manifest updated:", manifest.nextRecordId);
}
