const LEVEL_DATA = Object.freeze({
  CONFIG: Object.freeze({
    cols: 13,
    rows: 15,
    baseColors: Object.freeze(["red", "green", "blue"]),
  }),
  LEVEL_COLOR_POOLS: Object.freeze({
    1: Object.freeze(["red"]),
    2: Object.freeze(["red", "green"]),
    3: Object.freeze(["red", "green", "blue"]),
    4: Object.freeze(["red", "green", "yellow"]),
    5: Object.freeze(["red", "green", "yellow", "blue"]),
  }),
  LEVEL_CAT_RANGES: Object.freeze({
    1: Object.freeze({ min: 20, max: 30 }),
    2: Object.freeze({ min: 25, max: 35 }),
    3: Object.freeze({ min: 35, max: 45 }),
    4: Object.freeze({ min: 45, max: 55 }),
    5: Object.freeze({ min: 50, max: 60 }),
  }),
  BOX_CATS_COLOR_POOL: Object.freeze(["red", "green", "blue", "yellow", "brown", "purple", "indigo"]),
});

const MOVEMENT_DATA = Object.freeze({
  GRID_SLIDE_MS_PER_PX: ((3.5 / 1.2) / 1.5) / 1.5,
  GRID_SLIDE_MIN_MS: ((180 / 1.2) / 1.5) / 1.5,
  DIRS: Object.freeze({
    up: Object.freeze({ x: 0, y: -1, angle: 0 }),
    right: Object.freeze({ x: 1, y: 0, angle: 90 }),
    down: Object.freeze({ x: 0, y: 1, angle: 180 }),
    left: Object.freeze({ x: -1, y: 0, angle: -90 }),
  }),
  CCW_DIR: Object.freeze({
    right: "up",
    up: "left",
    left: "down",
    down: "right",
  }),
  CW_DIR: Object.freeze({
    right: "down",
    down: "left",
    left: "up",
    up: "right",
  }),
  OPPOSITE_DIR: Object.freeze({
    up: "down",
    right: "left",
    down: "up",
    left: "right",
  }),
  ORIENTATION_DIRS: Object.freeze({
    horizontal: Object.freeze(["left", "right"]),
    vertical: Object.freeze(["up", "down"]),
  }),
});

const UI_DATA = Object.freeze({
  BOARD_PADDING: Object.freeze({ top: 0.135, right: 0.155, bottom: 0.115, left: 0.155 }),
  CAT_COLORS: Object.freeze({
    red: "#ff4b5f",
    green: "#2fc760",
    blue: "#4b86f8",
    yellow: "#f5d547",
    brown: "#A2845E",
    purple: "#a855f7",
    indigo: "#5856D6",
  }),
  EXIT_SIDE_BY_DIR: Object.freeze({
    up: "top",
    down: "bottom",
    left: "left",
    right: "right",
  }),
  HOUSE_ORDER: Object.freeze(["top", "bottom", "left", "right"]),
});

const RULES_DATA = Object.freeze({
  WAITLIST_MAX: 5,
  HOUSE_REQUIREMENT_SIZE: 2,
  TREAT_TRAY_COUNT: 3,
  TREAT_WAITLIST_MAX: 5,
  TREAT_COLORS: Object.freeze(["red", "green", "blue"]),
  BOX_CATS_COUNT: 4,
  BOX_CATS_MIN_REQUIREMENT: 2,
  BOX_CATS_MAX_REQUIREMENT: 4,
  BOX_CATS_WAITLIST_MAX: 5,
});

window.GAME_DATA = Object.freeze({
  ...LEVEL_DATA,
  ...MOVEMENT_DATA,
  ...UI_DATA,
  ...RULES_DATA,
});
