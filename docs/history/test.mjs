import assert from "node:assert/strict";
import { test } from "node:test";
import { copyFileSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { spawnSync } from "node:child_process";
import { generate } from "./generate.mjs";

const source = readFileSync(new URL("../integrated-history.md", import.meta.url), "utf8");
const generated = readFileSync(new URL("./history.generated.tsx", import.meta.url), "utf8");
const labels = ["한국어", "English", "日本語"];
function fixture(counts = [1, 1, 1]) {
  return "# Example · history\n" + labels.map((label, index) =>
    `## ${label}\n` + Array.from({ length: counts[index] }, (_, i) => `### ${label} ${i + 1}\nText ${i + 1}\n`).join("")
  ).join("\n");
}

test("committed TSX equals deterministic generation", () => {
  assert.equal(generate(source), generated);
  assert.equal(generate(source), generate(source));
});
test("native language labels and stable language IDs and anchors", () => {
  for (const [i, code] of ["ko", "en", "ja"].entries()) {
    assert.ok(generated.includes(`<article lang="${code}" id="${code}"><h2>{"${labels[i]}"}</h2>`));
    assert.ok(generated.includes(`<a href="#${code}">{"${labels[i]}"}</a>`));
  }
});
test("section count follows source rather than a constant", () => {
  for (const n of [1, 2, 5]) {
    assert.equal((generate(fixture([n, n, n])).match(/<section>/g) ?? []).length, 3 * n);
  }
});
test("unequal and empty section counts are rejected", () => {
  for (const counts of [[2, 1, 2], [1, 2, 1], [0, 0, 0], [1, 1, 0]]) {
    assert.throws(() => generate(fixture(counts)), /incomplete language/);
  }
});
test("missing, duplicate and unknown languages are rejected", () => {
  assert.throws(() => generate(fixture().split("## 日本語")[0]), /incomplete language/);
  assert.throws(() => generate(fixture() + "\n## English\n### Extra\nText\n"), /duplicate language/);
  assert.throws(() => generate(fixture().replace("## English", "## FR")), /unknown language/);
});
test("empty paragraphs and unsupported markup are rejected", () => {
  assert.throws(() => generate(fixture().replace("Text 1\n", "")), /incomplete language/);
  assert.throws(() => generate(fixture().replace("Text 1", "<script>")), /unsupported Markdown/);
  assert.throws(() => generate(fixture().replace("# Example", "# <script>")), /unsupported Markdown/);
});
test("document title and paragraph changes flow into TSX", () => {
  const changed = generate(fixture().replace("Example · history", "New title").replace("Text 1", "New body"));
  assert.ok(changed.includes('<h1>{"New title"}</h1>'));
  assert.ok(changed.includes('<p>{"New body"}</p>'));
  assert.notEqual(changed, generate(fixture()));
});
test("source and generated TSX contain no em dashes", () => {
  assert.ok(!source.includes("\u2014"));
  assert.ok(!generated.includes("\u2014"));
});
test("CLI generates, detects drift, regenerates and checks in isolation", () => {
  const dir = mkdtempSync(join(tmpdir(), "fontcraft-history-"));
  try {
    const history = join(dir, "history");
    mkdirSync(history);
    const script = join(history, "generate.mjs");
    const output = join(history, "history.generated.tsx");
    copyFileSync(new URL("./generate.mjs", import.meta.url), script);
    writeFileSync(join(dir, "integrated-history.md"), fixture());
    const run = (...args) => spawnSync(process.execPath, [script, ...args], { cwd: dir, encoding: "utf8" });
    assert.equal(run().status, 0);
    assert.equal(run("--check").status, 0);
    writeFileSync(output, readFileSync(output, "utf8") + "\n");
    const stale = run("--check");
    assert.equal(stale.status, 1);
    assert.match(stale.stderr, /stale generated TSX/);
    assert.equal(run().status, 0);
    assert.equal(run("--check").status, 0);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});
