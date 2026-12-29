import test from "node:test";
import assert from "node:assert/strict";
import { ALL_RECORDS } from "./corpus.js";
import { ALL_RECORDS as FROZEN_RECORDS } from "../../tests/frozen-r2/corpus.js";
import {
  getEvidenceBrief, EVIDENCE_BRIEF_LEADS, ASSESSMENT_CHANGE_LEADS, NEWCOMER_FINDINGS,
} from "./evidenceBrief.js";
import { getEvidenceBrief as historicalBrief } from "../../tests/fixtures/r3-evidenceBrief-at-r2.js";
import { getCurrentAssessment } from "./derive.js";

test("Evidence Brief fields are projections of canonical record fields", () => {
  for (const record of ALL_RECORDS) {
    const brief = getEvidenceBrief(record);
    const current = getCurrentAssessment(record);
    assert.deepEqual(brief.current, { pressureState: current.pressureState, date: current.date }, `${record.id}: current assessment metadata only`);
    assert.equal(brief.evidenceCount, (record.instances ?? []).length, `${record.id}: evidence count`);
    assert.equal(brief.attractorCount, (record.mechanisms ?? []).filter((item) => item.type === "ATTRACTOR").length, `${record.id}: attractors`);
    assert.equal(brief.questionCount, (record.openQuestions ?? []).length, `${record.id}: questions`);
  }
});

test("Newcomer explanations are bounded to the four selected current assessments", () => {
  const selected = new Map([
    ["FR-AI-0008", "AS-005"],
    ["FR-QE-0007", "AS-003"],
    ["FR-BT-0004", "AS-005"],
    ["FR-AM-0005", "AS-006"],
  ]);
  for (const record of FROZEN_RECORDS) {
    const brief = historicalBrief(record);
    const expected = selected.get(record.id);
    assert.equal(Boolean(brief.newcomerFinding), Boolean(expected && getCurrentAssessment(record).id === expected), record.id);
    if (!expected) continue;
    for (const field of ["supported", "uncertain", "why"]) assert.ok(brief.newcomerFinding[field].length > 25, `${record.id}: ${field}`);
    const current = getCurrentAssessment(record);
    const future = { ...record, assessments: [...record.assessments, { ...current, id: "AS-FUTURE" }] };
    assert.equal(historicalBrief(future).newcomerFinding, undefined, `${record.id}: stale summary is suppressed`);
  }
});

test("The Helios lead is tied to the assessment that reviewed the finding", () => {
  const record = FROZEN_RECORDS.find(({ id }) => id === "FR-QE-0004");
  const brief = historicalBrief(record);
  const current = getCurrentAssessment(record);
  if (current.id === "AS-005") {
    assert.equal(brief.whatChanged.evidenceId, "IN-011");
    assert.equal(brief.whatChanged.date, record.instances.find(({ id }) => id === "IN-011").date);
  }
  const superseded = { ...record, assessments: [...record.assessments, { ...current, id: "AS-TEST" }] };
  assert.equal(historicalBrief(superseded).whatChanged, undefined);
});

test("The FR-QE-0008 Helios lead points to the evidence assessed in its current warrant", () => {
  const record = FROZEN_RECORDS.find(({ id }) => id === "FR-QE-0008");
  const lead = historicalBrief(record).whatChanged;
  if (getCurrentAssessment(record).id === "AS-005") {
    assert.equal(lead.evidenceId, "IN-009");
    assert.equal(lead.date, record.instances.find(({ id }) => id === "IN-009").date);
  } else {
    assert.equal(lead, undefined);
  }
});

test("The PATHFINDER 2 lead points to the evidence assessed in the current warrant", () => {
  const record = FROZEN_RECORDS.find(({ id }) => id === "FR-BT-0004");
  const lead = historicalBrief(record).whatChanged;
  const current = getCurrentAssessment(record);
  if (current.id === "AS-005") {
    assert.equal(lead.evidenceId, "IN-009");
    assert.equal(lead.evidenceLabel, "PATHFINDER 2 evidence entry");
    assert.equal(lead.date, record.instances.find(({ id }) => id === "IN-009").date);
  } else {
    assert.equal(lead, undefined);
  }
});

test("AI-0008 displays its current stage correction, not old evidence as the latest change", () => {
  for (const [id, assessmentId, date] of [
    ["FR-AI-0008", "AS-005", "2026-12-05"],
  ]) {
    const record = FROZEN_RECORDS.find((r) => r.id === id);
    const current = getCurrentAssessment(record);
    assert.equal(current.id, assessmentId);
    const brief = historicalBrief(record);
    assert.equal(brief.whatChanged, undefined, `${id}: no historic evidence event portrayed as new`);
    assert.equal(brief.assessmentChange.assessmentId, assessmentId);
    assert.equal(brief.assessmentChange.date, date);
    assert.match(brief.assessmentChange.finding, /VS-05.*VS-04/);
    assert.match(brief.assessmentChange.consequence, /No new evidence was admitted/);
    assert.equal(brief.newcomerFinding.assessmentId, assessmentId);
    const future = { ...record, assessments: [...record.assessments, { ...current, id: "AS-TEST", date: "2026-12-31" }] };
    const later = historicalBrief(future);
    assert.equal(later.assessmentChange, undefined, `${id}: stale correction suppressed after reassessment`);
    assert.equal(later.newcomerFinding, undefined);
  }
});

test("Closed is a status explanation only on the material record, not a pressure-state definition", () => {
  const am = historicalBrief(FROZEN_RECORDS.find((r) => r.id === "FR-AM-0005"));
  const ai = historicalBrief(FROZEN_RECORDS.find((r) => r.id === "FR-AI-0008"));
  assert.match(am.newcomerFinding.statusNote, /administrative status/);
  assert.match(am.newcomerFinding.statusNote, /governed reopening/i);
  assert.equal(ai.newcomerFinding.statusNote, undefined);
});


test("AM-0005 displays the assessed Du evidence, not the historical stage correction or Wu signal", () => {
  const record = FROZEN_RECORDS.find(r => r.id === "FR-AM-0005");
  const current = getCurrentAssessment(record);
  assert.equal(current.id, "AS-006");
  const brief = historicalBrief(record);
  assert.equal(brief.assessmentChange, undefined);
  assert.equal(brief.whatChanged.evidenceId, "IN-008");
  assert.equal(brief.whatChanged.date, record.instances.find(i => i.id === "IN-008").date);
  assert.match(brief.whatChanged.finding, /267 K.*243 K/);
  assert.match(brief.whatChanged.consequence, /not independent reproduction of 298 K/);
  assert.equal(brief.newcomerFinding.assessmentId, "AS-006");
  const future = { ...record, assessments: [...record.assessments, { ...current, id: "AS-TEST", date: "2026-12-31" }] };
  assert.equal(historicalBrief(future).whatChanged, undefined);
  assert.equal(historicalBrief(future).newcomerFinding, undefined);
});

test("live record-page explainers match their data and are suppressed after reassessment", () => {
  for (const record of ALL_RECORDS) {
    const current = getCurrentAssessment(record);
    const brief = getEvidenceBrief(record);
    const lead = EVIDENCE_BRIEF_LEADS[record.id];
    const change = ASSESSMENT_CHANGE_LEADS[record.id];
    const newcomer = NEWCOMER_FINDINGS[record.id];
    const evidence = lead && record.instances.find(i => i.id === lead.evidenceId);
    if (lead) assert.ok(evidence, record.id + ": configured evidence exists");
    assert.deepEqual(brief.whatChanged, lead?.assessmentId === current.id ? { ...lead, date: evidence.date } : undefined, record.id);
    assert.deepEqual(brief.assessmentChange, change?.assessmentId === current.id ? { ...change, date: current.date } : undefined, record.id);
    assert.deepEqual(brief.newcomerFinding, newcomer?.assessmentId === current.id ? newcomer : undefined, record.id);
    if (brief.newcomerFinding) {
      for (const field of ["supported", "uncertain", "why"]) assert.ok(brief.newcomerFinding[field].length > 25, record.id);
    }
    const future = { ...record, assessments: [...record.assessments, { ...current, id: "AS-FUTURE" }] };
    const later = getEvidenceBrief(future);
    for (const field of ["whatChanged", "assessmentChange", "newcomerFinding"]) assert.equal(later[field], undefined, record.id + ": stale " + field);
  }
});
