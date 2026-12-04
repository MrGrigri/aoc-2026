import { lines } from "../../lib/parse.js";
import { COLOR_KEYS, MATRIX } from "./constants.js";


/**
 * Gets the next priority based on current color
 * @param {import('./types.js').ColorKeys} currentColor
 *
 * @returns {Record<string, number> | undefined} the next priority mapping for the current color
 */
const getPriority = (currentColor) => MATRIX[currentColor];

/**
 * @param {string} input the contents of input.txt
 * @returns {number | string}
 */
export function part1(input) {
  const inputLines = lines(input, 1);
  const char = [COLOR_KEYS.RED, ...inputLines];

  const sum = char
    .map((c, i) => {
      const next = char[i + 1];
      if (next === undefined) return;

      return MATRIX[c]?.[next];
    })
    .reduce((acc, val) => (acc ?? 0) + (val ?? 0), 0);

  if (sum === undefined) throw new Error("No sum calculated");

  return sum;
}

/**
 * @param {string} input
 * @returns {number | string}
 */
export function part2(input) {
  const inputLines = lines(input, 1);
  const char = [COLOR_KEYS.RED, ...inputLines];

  
}
