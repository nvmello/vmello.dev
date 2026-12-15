import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const read = (path) => readFileSync(new URL(`../src/components/nav/${path}`, import.meta.url), "utf8");

// The live widgets are decoration: an outage or empty result hides them.
for (const file of ["WorkoutData.jsx", "MusicHistory.jsx"]) {
  test(`${file} shows no error or empty-state text`, () => {
    assert.doesNotMatch(read(file), /API Error|No listening data|>\{error\}</);
    assert.match(read(file), /if \(error\b.*\) return null;/);
  });
}
