export const COLOR_KEYS = Object.freeze({
  RED: "r",
  ORANGE: "o",
  YELLOW: "y",
  GREEN: "g",
  BLUE: "b",
  VIOLET: "v",
});

/** @type {Record<string, Record<string, number>>} */
export const MATRIX = Object.freeze({
  [COLOR_KEYS.RED]: {
    [COLOR_KEYS.RED]: 6,
    [COLOR_KEYS.VIOLET]: 5,
    [COLOR_KEYS.BLUE]: 4,
    [COLOR_KEYS.GREEN]: 3,
    [COLOR_KEYS.YELLOW]: 2,
    [COLOR_KEYS.ORANGE]: 1,
  },
  [COLOR_KEYS.ORANGE]: {
    [COLOR_KEYS.ORANGE]: 6,
    [COLOR_KEYS.RED]: 5,
    [COLOR_KEYS.VIOLET]: 4,
    [COLOR_KEYS.BLUE]: 3,
    [COLOR_KEYS.GREEN]: 2,
    [COLOR_KEYS.YELLOW]: 1,
  },
  [COLOR_KEYS.YELLOW]: {
    [COLOR_KEYS.YELLOW]: 6,
    [COLOR_KEYS.ORANGE]: 5,
    [COLOR_KEYS.RED]: 4,
    [COLOR_KEYS.VIOLET]: 3,
    [COLOR_KEYS.BLUE]: 2,
    [COLOR_KEYS.GREEN]: 1,
  },
  [COLOR_KEYS.GREEN]: {
    [COLOR_KEYS.GREEN]: 6,
    [COLOR_KEYS.YELLOW]: 5,
    [COLOR_KEYS.ORANGE]: 4,
    [COLOR_KEYS.RED]: 3,
    [COLOR_KEYS.VIOLET]: 2,
    [COLOR_KEYS.BLUE]: 1,
  },
  [COLOR_KEYS.BLUE]: {
    [COLOR_KEYS.BLUE]: 6,
    [COLOR_KEYS.GREEN]: 5,
    [COLOR_KEYS.YELLOW]: 4,
    [COLOR_KEYS.ORANGE]: 3,
    [COLOR_KEYS.RED]: 2,
    [COLOR_KEYS.VIOLET]: 1,
  },
  [COLOR_KEYS.VIOLET]: {
    [COLOR_KEYS.VIOLET]: 6,
    [COLOR_KEYS.BLUE]: 5,
    [COLOR_KEYS.GREEN]: 4,
    [COLOR_KEYS.YELLOW]: 3,
    [COLOR_KEYS.ORANGE]: 2,
    [COLOR_KEYS.RED]: 1,
  },
});
