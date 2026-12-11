import { describe, expect, it } from "vitest";

import { introState } from "./intro-state";

describe("introState", () => {
  it("starts with the iris closed and the wheel turned back", () => {
    expect(introState(0)).toEqual({ turn: -220, iris: -0.3, done: false });
  });

  it("ends open and still, also when there is no intro", () => {
    const end = { turn: 0, iris: 1, done: true };

    expect(introState(2)).toEqual(end);
    expect(introState(null)).toEqual(end);
  });
});
