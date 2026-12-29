import assert from "node:assert/strict";
import { lstat, readFile, readdir } from "node:fs/promises";
import { createHash } from "node:crypto";
import path from "node:path";

const adapter = "app/chatgpt-auth.ts";
async function inventory(root) {
  const files = new Map();
  async function visit(dir) {
    const absolute = path.join(root, dir);
    assert.ok((await lstat(absolute)).isDirectory(), "Expected a directory at " + absolute);
    for (const entry of await readdir(absolute, { withFileTypes: true })) {
      const file = path.posix.join(dir, entry.name);
      if (entry.isDirectory()) await visit(file);
      else {
        assert.ok(entry.isFile(), "Unsupported entry at " + file);
        const data = await readFile(path.join(root, file));
        files.set(file, createHash("sha256").update(data).digest("hex"));
      }
    }
  }
  for (const dir of ["app", "lib", "public"]) await visit(dir);
  return files;
}

const [pages, sites] = await Promise.all([inventory("."), inventory(process.argv[2] || "sites")]);
assert.ok(!pages.has(adapter), "The Sites auth adapter cannot be exported to Pages");
sites.delete(adapter);
const paths = [...pages.keys()].sort();
assert.deepEqual([...sites.keys()].sort(), paths, "Shared file lists differ");
for (const file of paths) assert.equal(sites.get(file), pages.get(file), "Mirror differs at " + file);
const hashes = paths.map((file) => file + ":" + pages.get(file)).sort();
console.log(`Mirror verified: ${pages.size} shared files; SHA-256 ${createHash("sha256").update(hashes.join("\n")).digest("hex")}`);
