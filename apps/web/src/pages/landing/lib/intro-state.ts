import { INTRO } from "../config/hero-wheel";

export interface IntroState {
  readonly turn: number;
  readonly iris: number;
  readonly done: boolean;
}

const OPEN: IntroState = { turn: 0, iris: 1, done: true };

export function introState(elapsed: number | null): IntroState {
  if (elapsed === null || elapsed >= INTRO.irisDelay + INTRO.iris) {
    return OPEN;
  }

  const spun = Math.min(elapsed / INTRO.spin, 1);
  const opened = Math.min(
    Math.max((elapsed - INTRO.irisDelay) / INTRO.iris, 0),
    1,
  );
  const eased = opened < 0.5 ? 4 * opened ** 3 : 1 - (2 - 2 * opened) ** 3 / 2;

  return {
    turn: INTRO.turn * (1 - spun) ** 3,
    iris: -0.3 + 1.3 * eased,
    done: false,
  };
}
