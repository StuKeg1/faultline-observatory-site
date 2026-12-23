import { createHash } from "node:crypto";

export function claimFingerprint(description) {
  if (typeof description !== "string") {
    throw new TypeError("Claim fingerprint requires the stored instance description");
  }
  return createHash("sha256").update(description, "utf8").digest("hex");
}
