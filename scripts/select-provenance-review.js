import { ALL_RECORDS } from "../src/data/corpus.js";
import { getNextProvenanceReviewRecord } from "../src/data/provenanceReviewQueue.js";

import { readLprDeferrals } from "./lpr-deferrals.js";

const next = getNextProvenanceReviewRecord(ALL_RECORDS, {
  deferrals: readLprDeferrals(ALL_RECORDS),
  date: new Date().toISOString().slice(0, 10),
});

if (!next) {
  console.error("No eligible Frontier Records are available for provenance review.");
  process.exit(1);
}

console.log(`${next.id}\t${next.lastProvenanceReview ?? "never reviewed"}`);
