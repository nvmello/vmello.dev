import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const src = resolve(dirname(fileURLToPath(import.meta.url)), "../src");

test("the site has no logo", () => {
  assert.ok(!existsSync(resolve(src, "components/nav/NvmLogo.jsx")));
  for (const f of ["Sidebar", "Navbar"]) {
    const code = readFileSync(resolve(src, `components/nav/${f}.jsx`), "utf8");
    assert.doesNotMatch(code, /NvmLogo/);
  }
});
