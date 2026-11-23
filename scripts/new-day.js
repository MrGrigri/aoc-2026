#!/usr/bin/env node
import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { dayDir, formatDay } from "./day-paths.js";

const day = formatDay(process.argv[2]);
const dir = dayDir(day);

if (existsSync(dir)) {
  console.error(`Day ${day} already exists at ${dir}`);
  process.exit(1);
}

mkdirSync(dir, { recursive: true });

writeFileSync(
  join(dir, "index.js"),
  `/**
 * @param {string} input the contents of input.txt
 * @returns {number | string}
 */
export function part1(input) {
  throw new Error("Not implemented");
}

/**
 * @param {string} input
 * @returns {number | string}
 */
export function part2(input) {
  throw new Error("Not implemented");
}
`,
);

writeFileSync(
  join(dir, "index.test.js"),
  `import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { part1, part2 } from "./index.js";

const examplePath = new URL("./examples.txt", import.meta.url);
const example = existsSync(examplePath) ? readFileSync(examplePath, "utf8") : "";
const skip = example.trim() === "" ? "examples.txt is empty or missing" : false;

test("day ${Number(day)} part 1 example", { skip }, () => {
  assert.equal(part1(example), /* expected example answer */ null);
});

test("day ${Number(day)} part 2 example", { skip }, () => {
  assert.equal(part2(example), /* expected example answer */ null);
});
`,
);

writeFileSync(join(dir, "examples.txt"), "");
writeFileSync(join(dir, "input.txt"), "");

console.log(`Created day ${day} at ${dir}`);
console.log("Next: paste the example into examples.txt and your input into input.txt");
