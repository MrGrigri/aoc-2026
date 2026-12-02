import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { part1, part2 } from "./index.js";

const examplePath = new URL("./examples.txt", import.meta.url);
const example = existsSync(examplePath) ? readFileSync(examplePath, "utf8") : "";
const skip = example.trim() === "" ? "examples.txt is empty or missing" : false;

test("day 1 part 1 example", { skip }, () => {
  assert.equal(part1(example), /* expected example answer */ 186276);
});

test("day 1 part 2 example", { skip }, () => {
  assert.equal(part2(example), /* expected example answer */ 193050);
});
