// Separate additive name correction; FIP-A03 issuance rules are unchanged.
const entry = {
  "recordId": "FR-QE-0001",
  "assessmentId": "AS-002",
  "mutationId": "M-014",
  "expectedNote": "Ratified by Stuart Kegg on 2026-07-22 through the Claim-Type Determination, Material-Commitment Reconstruction, Temporality-and-Evidence Application, Institutional Verdict Determination, and Assessment-State Determination. VS-04 was assigned afresh under the canonical evidence-depth semantics and does not rely on the provenance-suspect legacy Pressure-State-to-VS alias.",
  "expectedMutation": {
    "id": "M-014",
    "date": "2026-12-24",
    "field": "editorial_correction",
    "from": "AS-002 provenanceNote: Stuart Kegg",
    "to": "Additive clarification: Stuart Kegel",
    "note": "Operator-authorised surname correction (#415). Name correction (2026-12-24): the ratifying operator is Stuart Kegel. 'Kegg' above is a spelling error in the original note. This changes no assessment, evidence, Pressure State or Verification Stage. Original AS-002 preserved. Receipt: docs/reviews/FR-QE-0001-ISSUE-415-2026-12-24.json."
  },
  "text": "Name correction (2026-12-24): the ratifying operator is Stuart Kegel. 'Kegg' above is a spelling error in the original note. This changes no assessment, evidence, Pressure State or Verification Stage."
};
export function getOperatorNameClarifications(record) {
  if (record.id !== entry.recordId) return [];
  const assessments = record.assessments.filter(a => a.id === entry.assessmentId);
  const mutations = record.mutationLog.filter(m => m.id === entry.mutationId);
  if (assessments.length !== 1 || mutations.length !== 1 ||
      assessments[0].provenanceNote !== entry.expectedNote ||
      assessments[0].date !== "2026-07-22" ||
      assessments[0].pressureState !== "stabilising" ||
      assessments[0].verificationStage !== "VS-04" ||
      Object.keys(entry.expectedMutation).some(key => mutations[0][key] !== entry.expectedMutation[key])) return [];
  return [{ recordId: entry.recordId, assessmentId: entry.assessmentId, mutationId: entry.mutationId, text: entry.text }];
}
