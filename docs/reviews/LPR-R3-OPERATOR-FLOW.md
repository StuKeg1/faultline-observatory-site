On weekdays at 05:00 UTC, Daily Prepare queues one audit when the schedule is enabled. ChatGPT audits the prepared record.
On Sunday, tell Claude "review this week".
Approve the single weekly PR after reviewing its per-record results and passing CI.
To pause Daily Prepare, leave the repository variable LPR_SCHEDULE unset or remove it.
If an audit is stuck, resolve the reported issue on its branch or explicitly abandon it before preparing that record again.

# LPR R7 — Daily audits and weekly close

## Daily Prepare

Run **LPR Daily Prepare** on main, optionally specifying a Record ID. The
scheduled trigger runs weekdays at 05:00 UTC only if `LPR_SCHEDULE` is exactly
`on`. Manual Prepare is available while scheduling is paused. Prepare respects
deferrals and skips records with open audits. At ten open audits it writes
nothing. An operator can remove an abandoned audit branch after preserving its
findings.

Prepare creates `lpr-audit/YYYY-MM-DD-<recordId>` containing only the immutable
`packet.json` on top of main. The packet uses `LPR-PACKET-2`, carries
`auditId: AUD-YYYYMMDD-<recordId>` and the base commit, and records exact claim
text and fingerprints, titles, sources and applicable retained findings.
D-numbers are assigned only at close. Old `lpr/` audit branches are ignored.
An audit is closed once the corresponding provenance review mutation on main
contains its audit ID, whether the weekly PR was merged or squash-merged.

Run `node scripts/lpr-r3.js status` from an up-to-date main checkout for the
open audit queue. Audit current-hash CHANGES REQUIRED first, then the oldest
incomplete audit, then the oldest unstarted audit. Leave finished audits for
Claude.

## Findings — LPR-FINDINGS-2

The auditor writes root `findings.json` on that branch. Use the template
command from **main**, with downloaded packet and optional existing findings
as data: `node scripts/lpr-r3.js template packet.json [findings.json]`.
Redirect its output to a different file first. The packet is immutable.
All evidence and sources have fixed rows matching the packet exactly; empty
strings or null mean waiting, not failure. A retry preserves filled values and
fills only blanks. Retained verified results can prefill entirely blank source
rows; a correction requires the auditor to confirm the proposed wording against
the sources. Do not claim a source was accessible if it was not. A revision of findings requires a fresh review of the entire new byte hash. CHANGES REQUIRED leaves the branch open: the auditor may revise findings on that same branch, then the reviewer reviews the revised version. Example (one instance and source; actual file must include all):

```json
{
  "schemaVersion": "LPR-FINDINGS-2",
  "auditId": "AUD-20261229-FR-AM-0007",
  "recordId": "FR-AM-0007",
  "auditor": "Named auditor",
  "operatorIssue": null,
  "instances": [
    {
      "instanceId": "IN-001",
      "disposition": "",
      "finding": "",
      "corrections": { "description": null, "title": null, "source": null },
      "sources": [
        {
          "kind": "sourceReference",
          "reference": "Exact reference from packet",
          "status": "",
          "depth": "",
          "finding": ""
        }
      ]
    }
  ]
}
```

Source status: `verified` or `unresolved`. Depth describes the actual
retrieval scope; finding describes the specific support or outstanding question.
For unresolved sources, write the precise remaining retrieval/verification
question in the finding. For evidence without sources, use an empty original sources array; state
exactly which provenance is missing. Evidence disposition: `verified`,
`corrected`, `unresolved`, `material_discrepancy`, or `unsupported_claim`.
The disposition must agree with final sources. An unsourced item with a newly
verified source may become corrected; removing its last cited source must
produce unresolved evidence and a gap outcome. A corrected item with a source
gap can use corrected or unresolved; the final receipt records unresolved.

### Exact corrections

Each item has exactly three correction slots; leave unused slots null. One
description, one title (the record's `qualifiedEvent`) and one complete source-list correction may
be accepted together. Description and title use complete exact string values:

```json
{
  "description": { "oldValue": "Exact original description", "newValue": "Exact corrected description" },
  "title": { "oldValue": "Exact original title", "newValue": "Exact corrected title" },
  "source": {
    "oldSourceReference": null,
    "oldSources": [
      { "citation": "Exact old citation", "url": "https://example.invalid/old" }
    ],
    "newSourceReference": null,
    "newSources": [
      { "citation": "Exact new citation", "url": "https://example.invalid/new" }
    ],
    "audits": [
      {
        "kind": "structured",
        "reference": { "citation": "Exact new citation", "url": "https://example.invalid/new" },
        "status": "verified",
        "depth": "Actual access depth",
        "finding": "Specific finding from the newly inspected source"
      }
    ]
  }
}
```

Source corrections specify the exact raw old sourceReference and complete
ordered old structured sources list from the packet, and the complete desired
new sourceReference and structured sources list. Use null for an absent
sourceReference and [] for no structured sources. Do not omit unchanged entries.
Any number of additions, replacements, removals and reorderings may be expressed
together. A changed non-null sourceReference must be an actual cited reference,
not a placeholder. Each added or changed cited entry needs its own audit row
with kind (`sourceReference` or `structured`), exact reference, status, depth
and finding. Exact unchanged occurrences retain the corresponding original
audit in findings.sources, even if reordered; duplicate occurrences are matched
one-to-one. Do not add a new audit for an unchanged occurrence. Missing audit
results report waiting; extraneous or mismatched audit rows are rejected.
Original audit rows remain in findings in packet order, including any removed
or replaced source. Close writes final receipt source rows in canonical order,
using the retained original results and new audits. Both old values must match
the packet and record exactly. New structured entries and the resulting record
must pass the existing provenance validator. An empty final structured list
removes the array property; no remaining cited sources means a gap, subject
to the existing provenance requirements. The PR description shows each source added and removed.

Every accepted correction obtains a separate mutation naming the evidence ID
and before/after values, using the existing classified mutation types description_corrected, evidence_correction and provenance_correction respectively. Source mutations and the closure description list removed and added sources
in plain text, including citation, link or DOI, and locator. Reorder-only
changes are labeled. The R1 receipt schema is unchanged: the
description and fingerprint reflect corrected text, the sources are final,
and the exact title change is recorded in the evidence finding as well as the
mutation and PR description.

No paraphrased old value or partial substring is permitted. If lineage, vectors,
assessments, states, dates or anything else needs amendment, set the top-level
operatorIssue to the specific issue instead of proposing an extra correction.
Close stops for the operator. Unresolved material discrepancy/unsupported claim
also stops, not a gap closure.

## Independent review — LPR-REVIEW-1

The other AI inspects all results, including retained findings and any proposed
wording. It writes root `review.json`:

```json
{
  "schemaVersion": "LPR-REVIEW-1",
  "reviewer": "Named independent reviewer",
  "decision": "ACCEPT",
  "notes": "Specific review notes",
  "findingsSha256": "64 lowercase hex characters from sha256sum findings.json"
}
```

Decision is exactly `ACCEPT` or `CHANGES REQUIRED`; named auditor and
reviewer must differ. Hash the raw file bytes, not a parsed or reserialized
object. A changed byte invalidates acceptance. A current-hash CHANGES REQUIRED
reports waiting; a current-hash ACCEPT permits closure even after a previous
rejection, including when the reviewer withdraws an objection without edits.

On a current-hash ACCEPT, optional `gapResolutions` contains entries with
`instanceId`, replacement evidence `finding`, and `sources`. Each source
has exact `kind` and `reference` plus reviewer `depth` and `finding`.
Close matches one unresolved final occurrence per row, including newly added
sources, credits reviewer access in the receipt, and recalculates remaining
gaps. It rejects verified or unmatched targets and never changes claim wording
through this field. Open every main-claim source before the first decision.
Wording changes still require CHANGES REQUIRED.

Optional `followUps` contains `{ "location", "issue" }` entries for small
normal-review points. Current-hash ACCEPT appends those entries as open to
`data/lpr-followups.json` and regenerates `NORMAL-REVIEW-FOLLOWUPS.md`.
Close an entry in a normal PR by setting status to closed, giving a reason,
and running `node scripts/lpr-r3.js followups`. Preserve entries. CI checks
the generated list and existing entry history. A point that makes accepted
text wrong requires operator attention before Close.

## Weekly Close and PR

Claude reviews all finished audits without a current decision and commits each
decision on its own audit branch. Then run **LPR Weekly Close** manually from
main. The script executes trusted main code and reads audit branches as data.
It checks the whole audit commit chain and immutable packet, compares the exact
record blob with its Prepare base, and requires independent ACCEPT bound to the
current findings. Invalid, incomplete, rejected and stale audits are listed
with reasons and skipped independently.

Eligible audits close in audit-date and record-ID order. Each receives the next
free D-number. The existing R1 receipt format applies and the provenance review
note includes the audit ID. All resulting record edits, receipts, the queue
manifest, source-gap list and follow-up register and list go into one commit on
`lpr/week-<ISO year>-W<week>`. The first parent is current main, followed by the
accepted audit heads. The result contains no packet, findings or review files.
If none qualify, nothing is written. Re-running before merge rebuilds the
weekly branch from current main and updates it with a lease. Run again after
main or an accepted audit advances.

Close the PR for each weekly branch reported as out of date and name it in
the review message. Preserve the branch. After a rebuild, start the waiting CI
runs or close and reopen the current PR, then confirm CI passed on the exact
head. If the description exceeds GitHub’s 65,536-character PR body limit,
include outcomes and waiting audits in the PR and link the closure commit
for the full text.

Claude opens or updates one weekly PR using the closure commit message. It
lists the outcome, corrections and open gaps for each record, followed by
waiting audits and their reasons. Ask for one operator approval after CI passes.
An audit whose record changed on main must be abandoned and prepared again.
For a wording objection, revise the findings and obtain a fresh hash-bound
decision on the same audit branch.

## Laptop follow-up

[OPEN-SOURCE-GAPS.md](OPEN-SOURCE-GAPS.md) lists the latest governed receipt
per record; it also carries explicitly recorded residual gaps in the latest applicable legacy final amendment, including D115. Legacy entries are labelled, use current claim text where the older receipt lacks it, and do not alter accepted historical outcomes. The list contains the claim, available cited link (or an explicit missing-link indicator) and question. A superseding receipt removes resolved
gaps. Generate with `node scripts/lpr-r3.js gaps`; CI checks exact content.
Waiting sources are not failed attempts and do not trigger deferral.

## Tests

`npm test` includes R3 unit and isolated local-Git tests. The R3 acceptance
workflow runs synthetic weekly closures in separate disposable local remotes (including title, structured and legacy source add/replace/remove, last-source removal, mixed corrections, combined source-list edits, legacy-to-structured migration and same-branch review revision/withdrawal) and runs the full CI sequence before/after build on each resulting checkout. All 32 frozen source layouts are exercised by the correction rendering test. It
does not contact the real repository for review writes. Historical explainer
assertions use a test-only R2 explainer snapshot; general live tests read
the actual explainer data and assert that superseded explainers are hidden.
