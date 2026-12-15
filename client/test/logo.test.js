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
  assert.ok(logo.includes("M287 606L237 656V366L382 656V537"));
  assert.ok(logo.includes("M430 366L512 530L594 366H657"));
  assert.ok(logo.includes("L737 606V537"));
});

test("every diagonal uses one slope (2:1) or 45 degrees, so parallels stay parallel", () => {
  const paths = [...logo.matchAll(/<path d="([^"]+)"/g)].map((m) => m[1]);
  assert.equal(paths.length, 3);
  for (const d of paths) {
    let [x, y] = [0, 0];
    for (const [, cmd, a, b] of d.matchAll(/([MLHV])(-?[\d.]+)(?: (-?[\d.]+))?/g)) {
      const [nx, ny] = cmd === "H" ? [+a, y] : cmd === "V" ? [x, +a] : [+a, +b];
      const dx = Math.abs(nx - x), dy = Math.abs(ny - y);
      if (cmd === "L" && dx && dy) {
        const ratio = dx / dy;
        assert.ok(Math.abs(ratio - 0.5) < 0.02 || Math.abs(ratio - 1) < 0.02, `slope ${ratio.toFixed(2)} in ${d}`);
      }
      [x, y] = [nx, ny];
    }
  }
});

test("logo strokes follow the text color so it works in both themes", () => {
  assert.match(logo, /stroke="currentColor"/);
});
