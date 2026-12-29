# LPR R3 — Prepare, findings, independent review, Close

Manual Prepare only. The existing LPR queue and daily automation are unchanged.
No schedule is added. Only an operator may dispatch Prepare from main, with an
optional exact Record ID for a source-gap follow-up. By default the existing
selector (including existing deferrals) chooses the record. Any open `lpr/`
branch blocks another Prepare; a historically squash-merged branch is considered
closed only if its final receipt is identical on main. Neither script deletes branches. The operator deletes an abandoned branch only via the recovery procedure below.

## Prepare

Actions → **LPR Prepare (manual)** → Run workflow (main). Alternatively, the
same command from a clean current-main checkout is
`node scripts/lpr-r3.js prepare [recordId]`. It creates
`lpr/D<number>-<recordId>` and commits exactly one root `packet.json`.
The number is greater than the existing corpus, final receipt and branch review
numbers (minimum D116). The packet records the exact main commit, record ID,
review ID, description, exact title (qualifiedEvent), SHA-256 fingerprints of UTF-8 claim descriptions, and sources in R1 receipt order. It also records the raw legacy sourceReference (null if absent) and ordered structuredSources array so the auditor can identify an exact old source value even if a legacy placeholder is not a cited source. It retains prior results from the latest governed final
receipt only where the exact claim and source still match. Unresolved retained
results remain visible, not pre-filled as completed. A changed claim cannot
retain earlier source findings. A retained instance finding needs unchanged
complete source coverage.

## Findings — LPR-FINDINGS-1

The auditor writes root `findings.json` on that branch. Use the template
command from **main**, with downloaded packet and optional existing findings
as data: `node scripts/lpr-r3.js template packet.json [findings.json]`.
Redirect its output to a different file first. The packet is immutable.
All evidence and sources have fixed rows matching the packet exactly; empty
strings or null mean waiting, not failure. A retry preserves filled values and
fills only blanks. Retained verified results can prefill entirely blank source
rows; a correction requires the auditor to confirm the proposed wording against
the sources. Do not claim a source was accessible if it was not. Before a rejection, a revision of findings requires a fresh review of the entire new byte hash. A hash-bound rejection ends the prepared branch; use the recovery procedure, not a later ACCEPT on the same branch. Example (one instance and source; actual file must include all):

```json
{
  "schemaVersion": "LPR-FINDINGS-1",
  "reviewId": "LPR-001-D116",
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
description, one title (the record's `qualifiedEvent`) and one source edit may
be accepted together. Description and title use complete exact string values:

```json
{
  "description": { "oldValue": "Exact original description", "newValue": "Exact corrected description" },
  "title": { "oldValue": "Exact original title", "newValue": "Exact corrected title" },
  "source": {
    "operation": "replace",
    "kind": "structured",
    "index": 0,
    "oldValue": { "citation": "Exact old citation", "url": "https://example.invalid/old" },
    "newValue": { "citation": "Exact new citation", "url": "https://example.invalid/new" },
    "audit": {
      "status": "verified",
      "depth": "Actual access depth",
      "finding": "Specific finding from the newly inspected source"
    }
  }
}
```

Source operation is exactly `add`, `replace` or `remove`. For structured
sources the index is zero-based in the packet's original structuredSources
array; an add inserts at that index (length appends). Use the exact complete
old object for replace/remove. With add, oldValue is null; with remove,
newValue and audit are null. Added or replaced sources require their own
status, depth and finding; even replacing a source that was retained needs
a fresh audit entry. The existing provenance validator checks the resulting
record and the new source object before closure. Removing the last structured
source removes the array property; a mandated PA-002 structured source cannot
be removed if that would violate the validator.

For legacy sourceReference, set kind to `sourceReference`, index to null,
and use the exact raw old/new strings (null for an absent/add or removed/new
value). Add requires the property to be absent; replace a non-citation
placeholder explicitly instead of treating it as absent. The new value must
be an actual cited reference, not a placeholder. Original source audit rows
remain in findings in packet order, including any removed/replaced source.
Close constructs the final receipt source rows in canonical order from the
unchanged original rows and the new source's own audit, omitting removed and
replaced rows.

Every accepted correction obtains a separate mutation naming the evidence ID
and exact before/after values, using the existing classified mutation types description_corrected, evidence_correction and provenance_correction respectively. The R1 receipt schema is unchanged: the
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
object. A changed byte invalidates acceptance.

## Close and PR

A push of findings or review to an LPR branch triggers the read-only LPR data
signal. The default-branch `workflow_run` Close workflow checks out **main**,
never the LPR branch. It reads branch blobs as data and examines every commit
from Prepare. Only findings and review may change after the packet; packet
contents are reconstructed from canonical main. The exact record blob must
be unchanged since Prepare. A missing/partial finding or missing/stale review reports what is outstanding; nothing is written. A hash-bound CHANGES REQUIRED is a terminal stop. Invalid
data, unexpected files, changed record or sequence, same actors and wrong old
text fail closed. Concurrent workflow writes are serialized; a remote-head
lease refuses a stale branch write. Close creates a single commit based on
current main with the data branch as a parent (and current main as second
parent if it advanced). The packet/findings/review files are absent from the
final tree. No branch code is executed.

The script sets the UTC date, applies only the exact accepted description, title and single-source corrections,
prepends mutation entries, sets markers, generates a canonical LPR-FINAL-1
receipt, refreshes the queue manifest and open-source-gap list, and validates
R1 and the existing provenance validator before making the commit. It never writes lineage, assessments, Pressure State, Verification Stage, vectors or deferrals. Outcomes: verified/not_required;
pass_after_correction/completed; reviewed_with_gaps/gaps_open, including
accepted corrections where a gap remains. Gaps are not PASS. A second Close
does not make a commit.

The Close job summary and commit message carry the outcome, each before/after
and each gap. **An AI**, not the workflow, opens the PR against main with this
description. CI must pass on the PR head, then independent review/operator merge
applies. Do not bypass CI or run a real review until operator approval.

## Recovery after a rejection or changed record

A hash-bound `CHANGES REQUIRED` ends the prepared branch; Close refuses even a
later ACCEPT on that branch. If the record blob changes on main after Prepare,
Close also stops. Neither script makes a recovery commit or deletes a branch.
The stopped message instructs the operator to delete the affected **lpr/** branch
(not main or an unrelated branch), after preserving any findings needed for the
next audit, and run manual Prepare again from current main. The new packet must
be audited and independently reviewed against its fresh hash. Do not retarget
or reuse the rejected packet or approval.

## Laptop follow-up

[OPEN-SOURCE-GAPS.md](OPEN-SOURCE-GAPS.md) lists the latest governed receipt
per record; it also carries explicitly recorded residual gaps in the latest applicable legacy final amendment, including D115. Legacy entries are labelled, use current claim text where the older receipt lacks it, and do not alter accepted historical outcomes. The list contains the claim, available cited link (or an explicit missing-link indicator) and question. A superseding receipt removes resolved
gaps. Generate with `node scripts/lpr-r3.js gaps`; CI checks exact content.
Waiting sources are not failed attempts and do not trigger deferral.

## Tests

`npm test` includes R3 unit and isolated local-Git tests. The R3 acceptance
workflow runs thirteen synthetic closures in separate disposable local remotes (including title, structured and legacy source add/replace/remove, last-source removal and mixed corrections) and runs the full CI sequence before/after build on each resulting checkout. All 32 frozen source layouts are exercised by the correction rendering test. It
does not contact the real repository for review writes. Historical explainer
assertions use a test-only R2 explainer snapshot; general live tests read
the actual explainer data and assert that superseded explainers are hidden.
