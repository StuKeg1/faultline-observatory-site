import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { FR_AM_0003 } from "../tests/frozen-r2/records/FR-AM-0003.js";
import { claimFingerprint } from "./lpr-claim-fingerprint.js";

const receipt = JSON.parse(readFileSync(new URL(
  "../docs/reviews/LPR-001-D111-FR-AM-0003-2026-12-23-CORRECTED.json", import.meta.url,
), "utf8"));

test("fingerprint hashes exactly the stored UTF-8 bytes", () => {
  assert.equal(claimFingerprint("abc"), "ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad");
  const historicalDescription = "J. Georg Bednorz and K. Alex Müller reported an abrupt resistivity decrease in the Ba-La-Cu-O system with the highest onset temperature in the 30 K range, launching the cuprate high-temperature-superconductivity field. The result established a new superconducting materials regime but did not by itself determine the microscopic pairing mechanism or categorically exclude all electron-phonon contributions. The mechanism-identification question therefore opens in an EMERGING state.";
  assert.equal(claimFingerprint(historicalDescription), "4889761d5444093984b765f4a406837f71d6c8d7bd896b5973e0d985170107d1");
  assert.notEqual(claimFingerprint(" abc"), claimFingerprint("abc"));
  assert.notEqual(claimFingerprint("é"), claimFingerprint("e\u0301"));
  assert.throws(() => claimFingerprint(null), TypeError);
});

test("D111 fingerprints are consistent across sources for each instance", (t) => {
  const historical = new Map();
  for (const { instanceId, claimFingerprint: stored } of receipt.sources) {
    assert.match(stored, /^[a-f0-9]{64}$/);
    if (historical.has(instanceId)) assert.equal(stored, historical.get(instanceId));
    historical.set(instanceId, stored);
  }
  assert.equal(historical.size, receipt.instancesAudited);
  for (const [id, stored] of historical) {
    const current = FR_AM_0003.instances.find((instance) => instance.id === id);
    if (!current || claimFingerprint(current.description) !== stored) {
      t.diagnostic(`FR-AM-0003/${id}: claim changed, revalidate`);
    }
  }
});
