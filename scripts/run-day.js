#!/usr/bin/env node
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import { dayDir, formatDay } from "./day-paths.js";

const day = formatDay(process.argv[2]);
const dir = dayDir(day);
const solutionPath = join(dir, "index.js");
const inputPath = join(dir, "input.txt");

if (!existsSync(solutionPath)) {
  console.error(`No solution for day ${day}. Create it with: npm run new-day -- ${Number(day)}`);
  process.exit(1);
}

if (!existsSync(inputPath) || readFileSync(inputPath, "utf8").trim() === "") {
  console.error(`Paste your puzzle input into ${inputPath}`);
  process.exit(1);
}

const input = readFileSync(inputPath, "utf8");
const solution = await import(pathToFileURL(solutionPath).href);

for (const name of ["part1", "part2"]) {
  if (typeof solution[name] !== "function") {
    console.log(`${name}: not exported`);

    continue;
  }

  const start = performance.now();

  try {
    const result = await solution[name](input);
    const ms = (performance.now() - start).toFixed(2);

    console.log(`${name}: ${result} (${ms} ms)`);
  } catch (error) {
    console.log(`${name}: ${error instanceof Error ? error.message : error}`);
  }
}
