import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const logo = readFileSync(
  resolve(dirname(fileURLToPath(import.meta.url)), "../src/components/nav/NvmLogo.jsx"),
  "utf8"
);

test("logo is the hairline NVM mark with a single themed accent point", () => {
  assert.match(logo, /data-logo-dot/);
  assert.match(logo, /useColorContext/);
  assert.doesNotMatch(logo, /Layer-1/);
});

test("logo strokes follow the text color so it works in both themes", () => {
  assert.match(logo, /stroke="currentColor"/);
});
