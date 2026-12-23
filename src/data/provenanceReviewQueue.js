/**
 * Deterministic LPR-001 queue selection.
 * Never-reviewed records are selected before reviewed records; ties are
 * resolved by record ID. Once every record has been reviewed, the record with
 * the oldest lastProvenanceReview date is selected first.
 */

export function sortProvenanceReviewQueue(records) {
  return [...records].sort((a, b) => {
    const aDate = a.lastProvenanceReview ?? null;
    const bDate = b.lastProvenanceReview ?? null;

    if (aDate === null && bDate !== null) return -1;
    if (aDate !== null && bDate === null) return 1;
    if (aDate !== bDate) return aDate.localeCompare(bDate);
    return a.id.localeCompare(b.id);
  });
}

export function getNextProvenanceReviewRecord(records, { deferrals = {}, date } = {}) {
  if (Object.keys(deferrals).length && !date) {
    throw new TypeError("An evaluation date is required when applying LPR deferrals");
  }
  return sortProvenanceReviewQueue(records).find(({ id }) => {
    const deferral = deferrals[id];
    return !deferral || (!deferral.escalated && deferral.deferredUntil <= date);
  }) ?? null;
}

export function buildLprQueueManifest(records, deferrals) {
  const ordered = sortProvenanceReviewQueue(records);
  return {
    schemaVersion: 2,
    source: "src/data/corpus.js",
    selectionRule: "never-reviewed, oldest lastProvenanceReview, Record ID",
    nextRecordId: ordered[0]?.id ?? null,
    records: ordered.map(({ id, lastProvenanceReview }) => ({
      id,
      lastProvenanceReview: lastProvenanceReview ?? null,
      deferredUntil: deferrals[id]?.deferredUntil ?? null,
      attemptCount: deferrals[id]?.attemptCount ?? 0,
      escalated: deferrals[id]?.escalated ?? false,
    })),
  };
}
