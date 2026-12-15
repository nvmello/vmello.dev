import test from "node:test";
import assert from "node:assert/strict";
import { pickActiveSection } from "../src/utils/activeSection.js";

test("About stays active at the top of a tall window", () => {
  // Real layout at scroll 0: about at 45px, projects at 511px, window 1600px tall.
  assert.equal(pickActiveSection([45, 511]), 0);
});

test("Projects becomes active once it nears the top", () => {
  assert.equal(pickActiveSection([-400, 100]), 1);
});

test("bottom of the page selects the last section", () => {
  assert.equal(pickActiveSection([-900, 300], { atEnd: true }), 1);
});
