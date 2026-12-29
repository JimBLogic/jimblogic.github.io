import test from "node:test";
import assert from "node:assert/strict";
import { mkdir, mkdtemp, rm, symlink, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { spawnSync } from "node:child_process";

const script = resolve("scripts/verify-mirror.mjs");

async function fixture(t) {
  const cwd = await mkdtemp(join(tmpdir(), "portfolio-mirror-"));
  t.after(() => rm(cwd, { force: true, recursive: true }));
  for (const root of [cwd, join(cwd, "sites")]) {
    for (const dir of ["app", "lib", "public"]) await mkdir(join(root, dir), { recursive: true });
    await writeFile(join(root, "app/page.tsx"), "shared");
  }
  await writeFile(join(cwd, "sites/app/chatgpt-auth.ts"), "adapter");
  return { cwd, check: () => spawnSync(process.execPath, [script], { cwd, encoding: "utf8" }) };
}

test("the Sites adapter is allowed only on Sites", async (t) => {
  const { cwd, check } = await fixture(t);
  assert.equal(check().status, 0);
  await writeFile(join(cwd, "app/chatgpt-auth.ts"), "adapter");
  assert.notEqual(check().status, 0);
});

for (const [label, file] of [["extra file", "sites/lib/extra.ts"], ["missing copy", "public/only.txt"], ["drift", "sites/app/page.tsx"]]) {
  test("reject " + label, async (t) => {
    const { cwd, check } = await fixture(t);
    await writeFile(join(cwd, file), "changed");
    assert.notEqual(check().status, 0);
  });
}

test("a link cannot stand in for a shared file", { skip: process.platform === "win32" }, async (t) => {
  const { cwd, check } = await fixture(t);
  await symlink("page.tsx", join(cwd, "sites/app/alias.tsx"));
  assert.notEqual(check().status, 0);
});
