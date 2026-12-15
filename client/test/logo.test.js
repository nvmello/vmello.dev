import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const logo = readFileSync(
  resolve(dirname(fileURLToPath(import.meta.url)), "../src/components/nav/NvmLogo.jsx"),
  "utf8"
);

test("logo is a lowercase nvm wordmark with one themed accent stroke", () => {
  assert.match(logo, /data-logo-accent/);
  assert.match(logo, /useColorContext/);
  assert.doesNotMatch(logo, /Layer-1/);
});

test("n, v and m are each drawn, so the mark reads nvm", () => {
  for (const part of ["data-letter=\"n\"", "data-letter=\"v\"", "data-letter=\"m\""]) {
    assert.ok(logo.includes(part), `missing ${part}`);
  }
});

test("logo strokes follow the text color so it works in both themes", () => {
  assert.match(logo, /stroke="currentColor"/);
});
