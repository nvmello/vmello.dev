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

test("logo keeps the approved broken-line construction", () => {
  // N stub foot and short stem, V's offset inner line, M's short inner stem.
  assert.ok(logo.includes("M285 607L237 657V365L415 657V537"));
  assert.ok(logo.includes("M432 367L511 555L590 367H656"));
  assert.ok(logo.includes("L737 607V515"));
});

test("logo strokes follow the text color so it works in both themes", () => {
  assert.match(logo, /stroke="currentColor"/);
});
