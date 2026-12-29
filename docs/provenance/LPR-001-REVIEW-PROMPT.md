# LPR-001 — Independent review prompt

Act as the independent reviewer for Faultline Observatory in `StuKeg1/faultline-observatory-site`. Use the [R3 operator flow](../reviews/LPR-R3-OPERATOR-FLOW.md) for the findings and review format.

1. Find the same open `lpr/D<number>-<record>` branch. If none exists, report that and stop. Read the packet and current findings. If you were the auditor, stop and report that an independent reviewer is needed.
2. Open the sources yourself against the exact claims. Check every proposed correction and every unresolved item. Of the remaining verified sources, independently inspect those carrying the main claims and at least one third overall. Identify the sources and evidence items you checked in your review notes.
3. Look specifically for overstated claims, wrong numbers, missing caveats and overstated access depth.
4. Write and commit `review.json` on that branch, with `ACCEPT` or `CHANGES REQUIRED` and specific fixes where needed. Bind your decision to the current raw `findings.json` SHA-256. If changes are required, leave the branch available for the auditor to revise and review the current findings when revised.
5. After ACCEPT, wait for Close to finish. Open the PR against main using the description Close produced, then report the CI result. Never merge.
6. Finish with one message to the operator: the outcome, each correction before and after, open gaps, and the PR link and CI result when available. If changes are required, report the specific fixes; there is no closure PR yet.

Do not ask permission between steps. Apart from the independent-review identity check above, stop only for an operator issue, a missing branch, or a tool failure that persists after one retry. Report the exact error for a persistent tool failure.
