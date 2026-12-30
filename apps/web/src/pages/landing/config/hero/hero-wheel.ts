export const WHEEL_BOX = [736, 456] as const;
export const WHEEL_MIN_WIDTH = 456;
export const INNER_RING = { radius: 262, speed: 1, opacity: 0.35 } as const;
export const OUTER_RING = { radius: 372, speed: -0.6, opacity: 0.35 } as const;
export const SPOKES = { count: 4, speed: 0.35, opacity: 0.15 } as const;

export const DEGREES_PER_PIXEL = 0.08;
export const EASING = 0.07;

/** Seconds, matching the CSS entrances of the logo and the chrome. */
export const INTRO = {
  turn: -220,
  spin: 2,
  irisDelay: 0.7,
  iris: 1.3,
} as const;
