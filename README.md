# Advent of Code 2026

Solutions in plain JavaScript (ES modules), run with Node 24+. No dependencies.

## Commands

```sh
npm run new-day -- 1   # create src/days/01 with index.js, a test, and empty input files
npm run day -- 1       # run day 1 against src/days/01/input.txt and print timings
npm test               # run all tests with node:test
```

## Layout

```
src/
  lib/parse.js       shared helpers: lines, ints, grid
  days/01/
    index.js         part1(input) and part2(input)
    index.test.js    tests against examples.txt
    examples.txt     gitignored
    input.txt        gitignored
scripts/             day scaffolding and runner
```

Puzzle text, examples, and inputs are not committed, per the Advent of Code [About](https://adventofcode.com/2026/about) guidelines.

## Editor support

`jsconfig.json` enables type checking for JavaScript with JSDoc annotations, so VS Code and similar editors will report type errors without a TypeScript install.
