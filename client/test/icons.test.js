import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync, readdirSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const src = resolve(dirname(fileURLToPath(import.meta.url)), "../src");

// Everything reachable from main.jsx, so unused experiments are not checked.
const liveFiles = () => {
  const seen = new Set();
  const visit = (file) => {
    if (seen.has(file)) return;
    seen.add(file);
    const code = readFileSync(file, "utf8");
    for (const [, spec] of code.matchAll(/^(?:import|export)\b[^;]*?["'](\.[^"']+)["']/gm)) {
      const base = resolve(dirname(file), spec.replace(/\?raw$/, ""));
      const hit = ["", ".jsx", ".js"].map((ext) => base + ext).find((p) => /\.(jsx?|md)$/.test(p) && existsSync(p));
      if (hit) visit(hit);
    }
  };
  visit(resolve(src, "main.jsx"));
  return [...seen].map((file) => [file.slice(src.length + 1), readFileSync(file, "utf8")]);
};

// Components that App imports but never renders.
const UNRENDERED = /SectionFour|lootbox\/MouseImageTrail/;
const files = liveFiles().filter(([name]) => !UNRENDERED.test(name));

test("no icon depends on the Font Awesome kit", () => {
  const bad = files.filter(([, code]) => /\bfa-(solid|regular|duotone|brands|sharp|kit)\b/.test(code)).map(([name]) => name);
  assert.deepEqual(bad, []);
});

test("no emoji stand in for icons", () => {
  const bad = files.flatMap(([name, code]) =>
    code.split("\n")
      .filter((line) => !line.includes("console.") && /\p{Extended_Pictographic}/u.test(line.replace(/[©®™]/g, "")))
      .map((line) => `${name}: ${line.trim()}`),
  );
  assert.deepEqual(bad, []);
});

test("every referenced icon name is drawn", async () => {
  const { ICONS } = await import("../src/components/util/icons.js");
  const used = files.flatMap(([, code]) => [
    ...[...code.matchAll(/<(?:MyIcon|Icon|SectionHeader)\b[^>]*?\b(?:icon|name)="([^"]+)"/g)].map((m) => m[1]),
    ...[...code.matchAll(/^## Icon\s+(\S.*)$/gm)].map((m) => m[1].trim()),
    ...[...code.matchAll(/\bcustom\("([^"]+)"/g)].map((m) => m[1]),
  ]);
  assert.ok(used.length > 10, "expected to find icon references");
  assert.deepEqual(used.filter((name) => !ICONS[name]), []);
});
