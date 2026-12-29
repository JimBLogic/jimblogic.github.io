import assert from "node:assert/strict";
import { writeFile, stat } from "node:fs/promises";
const source = process.argv[2];
assert.match(source || "", /^[a-f0-9]{40}$/);
await stat("out/index.html");
await writeFile("out/release.json", JSON.stringify({source_commit: source, origin: "https://jimblogic.github.io"}) + "\n", {flag:"wx"});
