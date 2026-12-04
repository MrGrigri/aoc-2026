/**
 * @overload
 * @param {string} input
 * @param {1} lines
 * @returns {string}
 */
/**
 * @overload
 * @param {string} input
 * @param {number} [lines]
 * @returns {string[]}
 */
/**
 * Split puzzle input into lines, dropping the trailing empty line.
 *
 * @param {string} input the contents of input.txt
 * @param {number} [lines] optional number of lines to return
 * @returns {string | string[]} a string for one line, otherwise an array
 */
export function lines(input, lines) {
  const allLines = input.replace(/\r\n/g, "\n").split("\n").filter((line) => line.length > 0);
  if (lines === undefined) {
    return allLines;
  }

  const selected = allLines.slice(0, lines);
  return lines === 1 ? (selected[0] ?? "") : selected;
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
