import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const footer = readFileSync(
  resolve(dirname(fileURLToPath(import.meta.url)), "../src/components/body/Footer.jsx"),
  "utf8"
);

test("footer year is computed, not hardcoded", () => {
  assert.doesNotMatch(footer, /&copy;\s*20\d\d/);
  assert.match(footer, /getFullYear\(\)/);
});
