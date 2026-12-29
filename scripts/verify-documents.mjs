import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFile } from "node:fs/promises";

export const documents = [
  "documents/Jaime-Ramsden-de-Frutos-CV.pdf",
  "documents/Jaime-Ramsden-de-Frutos-Cover-Letter.pdf",
  "documents/UpgradeHub-Cert.pdf",
];

export async function verifyDocument(file, bytes) {
  const digest = (data) => createHash("sha256").update(data).digest("hex");
  const source = await readFile("public/" + file);
  assert.equal(bytes.subarray(0, 5).toString("ascii"), "%PDF-", file);
  assert.equal(digest(bytes), digest(source), "PDF differs from source at " + file);
}
