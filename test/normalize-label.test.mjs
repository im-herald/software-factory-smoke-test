import assert from "node:assert/strict";
import { test } from "node:test";
import { normalizeLabel } from "../src/normalize-label.mjs";

test("trims leading and trailing whitespace and lowercases", () => {
  assert.equal(normalizeLabel("  Mixed Case \t"), "mixed case");
});

test("returns an empty string for a blank label", () => {
  assert.equal(normalizeLabel(" \t\n "), "");
});

test("preserves an existing single internal space", () => {
  assert.equal(normalizeLabel("One Space"), "one space");
});

test("collapses repeated internal whitespace to a single space", () => {
  assert.equal(normalizeLabel(" \tRed   BLUE\t\tGreen \n"), "red blue green");
});
