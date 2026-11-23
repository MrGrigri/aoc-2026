/**
 * Split puzzle input into lines, dropping the trailing empty line.
 *
 * @param {string} input
 * @returns {string[]}
 */
export function lines(input) {
  return input.replace(/\r\n/g, "\n").split("\n").filter((line) => line.length > 0);
}

/**
 * Extract every integer (including negatives) from a string.
 *
 * @param {string} text
 * @returns {number[]}
 */
export function extractIntegers(text) {
  return (text.match(/-?\d+/g) ?? []).map(Number);
}

/**
 * Split input into a 2D grid of characters.
 *
 * @param {string} input
 * @returns {string[][]}
 */
export function grid(input) {
  return lines(input).map((line) => [...line]);
}
