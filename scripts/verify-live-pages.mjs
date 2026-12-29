import { documents, verifyDocument } from "./verify-documents.mjs";
import assert from "node:assert/strict";

// Read-only publication checks against the one canonical portfolio host.
const origin = "https://jimblogic.github.io";
const sha = process.argv[2];
assert.match(sha || "", /^[a-f0-9]{40}$/, "Supply the exact expected main commit SHA.");
const check = async (path, type) => {
  const response = await fetch(`${origin}${path}`, { redirect: "error", cache: "no-store", signal: AbortSignal.timeout(15000) });
  assert.equal(response.status, 200, path);
  assert.match(response.headers.get("content-type") || "", type, path);
  return response;
};
const marker = await (await check("/release.json", /json/i)).json();
assert.equal(marker.source_commit, sha, "Wrong or stale Pages release");
assert.equal(marker.origin, origin);
for (const path of ["/", "/certifications/", "/privacy/", "/labs/cyberdailylog/", "/labs/austrian-monitor/"]) {
  const html = await (await check(path, /text\/html/i)).text();
  const tags = html.match(/<link[^>]+rel="canonical"[^>]*>/g) ?? [];
  assert.equal(tags.length, 1, path);
  assert.ok(tags[0].includes(`href="${origin}${path}"`), path);
  assert.doesNotMatch(html, /codex-preview/i);
  if (path === "/") {
    assert.match(html, /SatsIsfactory/);
    assert.match(html, /Backup \/ preview \(Sites\)/);
  }
}
const robots = await (await check("/robots.txt", /text\/plain/i)).text();
assert.ok(robots.includes(`${origin}/sitemap.xml`));
const sitemap = await (await check("/sitemap.xml", /xml/)).text();
assert.ok(sitemap.includes(`${origin}/certifications/`));
for (const file of documents) {
  const response = await check("/" + file, /application\/pdf/i);
  await verifyDocument(file, Buffer.from(await response.arrayBuffer()));
}
console.log(`Verified live Pages release ${sha}: five pages, discovery and ${documents.length} PDF documents.`);
