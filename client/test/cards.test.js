import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const card = readFileSync(
  resolve(dirname(fileURLToPath(import.meta.url)), "../src/components/body/ProjectsShowcase.jsx"),
  "utf8"
);

test("project cards keep green to hover border and checkmarks only", () => {
  for (const token of ["accentBg", "accentBadge", "accentIcon", "hoverGlow"]) {
    assert.ok(!card.includes(token), `card still uses ${token}`);
  }
});

test("status renders as a dot plus plain text", () => {
  assert.match(card, /statusDot/);
});

test("duration sits on its own line, not in the badge row", () => {
  assert.match(card, /data-testid="duration"|\{project\.duration\}<\/p>/);
});
