import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const logo = readFileSync(
  resolve(dirname(fileURLToPath(import.meta.url)), "../src/components/nav/NvmLogo.jsx"),
  "utf8"
);

test("logo is the approved artwork traced as-is, with one themed accent shape", () => {
  assert.match(logo, /data-logo-accent/);
  assert.match(logo, /useColorContext/);
  assert.doesNotMatch(logo, /Layer-1/);
});

test("logo is not rebuilt from reused or hand-drawn letter parts", () => {
  assert.doesNotMatch(logo, /data-glyph|data-letter|Arch/);
});

test("logo fills follow the text color so it works in both themes", () => {
  assert.match(logo, /fill="currentColor"/);
});
