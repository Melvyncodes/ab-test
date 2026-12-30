import test from "node:test";
import assert from "node:assert/strict";
import { compare } from "./experiment.mjs";

test("default scenario explains a 50 point gap and both tails", () => {
  const report = compare(2, 6);
  assert.equal(report.gap, 50);
  assert.equal(report.observed.ways, 784);
  assert.equal(report.tailWays, 1698);
  assert.equal(report.allWays, 12870);
  assert.equal(report.p, 1698 / 12870);
});

test("all failures, all successes and equal rates have p = 1", () => {
  for (let a = 0; a <= 8; a++) assert.equal(compare(a, a).p, 1);
});

test("perfect separation includes the mirror split", () => {
  assert.equal(compare(8, 0).p, 2 / 12870);
  assert.equal(compare(8, 0).gap, -100);
});

test("every split agrees with independent enumeration of all 65,536 booking patterns", () => {
  const counts = Array.from({ length: 9 }, () => Array(9).fill(0));
  for (let pattern = 0; pattern < 65536; pattern++) {
    let a = 0, b = 0;
    for (let bit = 0; bit < 8; bit++) {
      a += (pattern >> bit) & 1;
      b += (pattern >> (bit + 8)) & 1;
    }
    counts[a][b]++;
  }
  for (let a = 0; a <= 8; a++) {
    for (let b = 0; b <= 8; b++) {
      const report = compare(a, b);
      for (const split of report.splits) assert.equal(split.ways, counts[split.a][split.b]);
      assert.equal(report.splits.reduce((sum, split) => sum + split.ways, 0), report.allWays);
      assert.equal(report.p, compare(b, a).p);
    }
  }
});

test("rejects fractional, missing and out-of-range counts", () => {
  for (const bad of [undefined, NaN, -1, 9, "2", 0.5]) {
    assert.throws(() => compare(bad, 1), RangeError);
    assert.throws(() => compare(1, bad), RangeError);
  }
});
