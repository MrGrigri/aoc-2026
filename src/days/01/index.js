import { extractIntegers } from "../../lib/parse.js";

/**
 * @param {string} input the contents of input.txt
 * @returns {number | string}
 */
export function part1(input) {
  const integers = extractIntegers(input);

  /** @type { Set<number> } */
  const uniqueSet = new Set();
  /** @type { Map<number, number>} */
  const unsortedInstances = new Map();

  integers.forEach((num) => {
    uniqueSet.add(num);

    if (uniqueSet.has(num)) {
      unsortedInstances.set(num, (unsortedInstances.get(num) || 0) + 1);
    }
  });

  const sortedInstances = [...unsortedInstances.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3)
    .reduce((acc, [num, _instances]) => (num * acc), 1);

  return sortedInstances
}

/**
 * @param {string} input
 * @returns {number | string}
 */
export function part2(input) {
  const integers = extractIntegers(input);
  /** @type { Set<number> } */
  const uniqueSet = new Set();
  /** @type { Map<number, number> } */
  const unsortedInstances = new Map();

  integers.forEach((num) => {
    uniqueSet.add(num);

    if (uniqueSet.has(num)) {
      unsortedInstances.set(num, (unsortedInstances.get(num) || 0) + 1);
    }
  });

  const sortedInstances = [...unsortedInstances.entries()]
    .sort((a, b) => a[1] - b[1])
    .slice(0, 3)
    .reduce((acc, [num, _instances]) => (num * acc), 1);

  return sortedInstances;
}
