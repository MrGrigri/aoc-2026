import { fileURLToPath } from "node:url";
import { join } from "node:path";

export const daysRoot = fileURLToPath(new URL("../src/days/", import.meta.url));

/**
 * Validate a day argument and zero-pad it, e.g. "3" -> "03".
 *
 * @param {string | undefined} arg
 * @returns {string}
 */
export function formatDay(arg) {
  const n = Number(arg);
  if (!Number.isInteger(n) || n < 1 || n > 25) {
    throw new Error(`Day must be a whole number from 1 to 25, got "${arg}"`);
  }
  return String(n).padStart(2, "0");
}

/**
 * @param {string} day zero-padded day, e.g. "03"
 * @returns {string}
 */
export function dayDir(day) {
  return join(daysRoot, day);
}
