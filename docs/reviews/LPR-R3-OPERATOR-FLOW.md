# LPR R3 — Prepare, findings, independent review, Close

Manual Prepare only. The existing LPR queue and daily automation are unchanged.
No schedule is added. Only an operator may dispatch Prepare from main, with an
optional exact Record ID for a source-gap follow-up. By default the existing
selector (including existing deferrals) chooses the record. Any open `lpr/`
branch blocks another Prepare; a historically squash-merged branch is considered
closed only if its final receipt is identical on main. Do not delete the branches
as part of this flow.

## Prepare

Actions → **LPR Prepare (manual)** → Run workflow (main). Alternatively, the
same command from a clean current-main checkout is
`node scripts/lpr-r3.js prepare [recordId]`. It creates
`lpr/D<number>-<recordId>` and commits exactly one root `packet.json`.
The number is greater than the existing corpus, final receipt and branch review
numbers (minimum D116). The packet records the exact main commit, record ID,
review ID, text, SHA-256 fingerprints of UTF-8 claim descriptions, and sources
in R1 receipt order. It retains prior results from the latest governed final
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
the sources. Do not claim a source was accessible if it was not. An accepted
review can be revised explicitly, but the reviewer must then review the entire
new byte hash. Example (one instance and source; actual file must include all):

```json
{
  "schemaVersion": "LPR-FINDINGS-1",
  "reviewId": "LPR-001-D116",
  "recordId": "FR-AM-0007",
  "auditor": "Named auditor",
  "instances": [
    {
      "instanceId": "IN-001",
      "disposition": "",
      "finding": "",
      "correction": null,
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
question in the finding. For evidence without sources, use an empty sources
array and an unresolved disposition; state exactly which provenance is missing.
Evidence disposition: `verified`, `corrected`, `unresolved`,
`material_discrepancy`, or `unsupported_claim`. If a bounded correction is
supported, set `correction` to an object containing exactly `oldText`
and `newText`, each the **complete** description. No paraphrased old
text, partial substring, or new vector/assessment is allowed. A corrected
item with a source gap can use `corrected` or `unresolved`; the final
receipt records unresolved and the exact correction is preserved in the
mutation log. Unresolved material discrepancy/unsupported claim stops for the
operator, not a gap closure.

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
be unchanged since Prepare. A missing/partial finding, missing/stale review or
CHANGES REQUIRED reports what is outstanding; nothing is written. Invalid
data, unexpected files, changed record or sequence, same actors and wrong old
text fail closed. Concurrent workflow writes are serialized; a remote-head
lease refuses a stale branch write. Close creates a single commit based on
current main with the data branch as a parent (and current main as second
parent if it advanced). The packet/findings/review files are absent from the
final tree. No branch code is executed.

The script sets the UTC date, applies only the exact accepted descriptions,
prepends mutation entries, sets markers, generates a canonical LPR-FINAL-1
receipt, refreshes the queue manifest and open-source-gap list, and validates
R1 before making the commit. It never writes assessments, Pressure State,
Verification Stage, vectors or deferrals. Outcomes: verified/not_required;
pass_after_correction/completed; reviewed_with_gaps/gaps_open, including
accepted corrections where a gap remains. Gaps are not PASS. A second Close
does not make a commit.

The Close job summary and commit message carry the outcome, each before/after
and each gap. **An AI**, not the workflow, opens the PR against main with this
description. CI must pass on the PR head, then independent review/operator merge
applies. Do not bypass CI or run a real review until operator approval.

## Laptop follow-up

[OPEN-SOURCE-GAPS.md](OPEN-SOURCE-GAPS.md) lists the latest governed receipt
per record; it also carries explicitly recorded residual gaps in the latest applicable legacy final amendment, including D115. Legacy entries are labelled, use current claim text where the older receipt lacks it, and do not alter accepted historical outcomes. The list contains the claim, available cited link (or an explicit missing-link indicator) and question. A superseding receipt removes resolved
gaps. Generate with `node scripts/lpr-r3.js gaps`; CI checks exact content.
Waiting sources are not failed attempts and do not trigger deferral.

## Tests

`npm test` includes R3 unit and isolated local-Git tests. The R3 acceptance
workflow runs four synthetic closures in separate disposable local remotes and
runs the full CI sequence before/after build on each resulting checkout. It
does not contact the real repository for review writes. Historical explainer
assertions use a test-only R2 explainer snapshot; general live tests read
the actual explainer data and assert that superseded explainers are hidden.
