import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const logo = readFileSync(
  resolve(dirname(fileURLToPath(import.meta.url)), "../src/components/nav/NvmLogo.jsx"),
  "utf8"
);

test("logo is a single-color line mark with no accent dot", () => {
  assert.doesNotMatch(logo, /<circle/);
  assert.doesNotMatch(logo, /useColorContext/);
});

test("n, v and m are each drawn as their own path", () => {
  for (const letter of ["n", "v", "m"]) {
    assert.ok(logo.includes(`data-letter="${letter}"`), `missing ${letter}`);
  }
});

test("logo strokes follow the text color so it works in both themes", () => {
  assert.match(logo, /stroke="currentColor"/);
});
