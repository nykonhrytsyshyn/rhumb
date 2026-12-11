import { describe, expect, it } from "vitest";

import { catmullRomAt } from "./catmull-rom-at";

describe("catmullRomAt", () => {
  const points = [0, 1, 0.5];

  it("passes through every point", () => {
    expect(catmullRomAt(points, 0)).toBeCloseTo(0);
    expect(catmullRomAt(points, 0.5)).toBeCloseTo(1);
    expect(catmullRomAt(points, 1)).toBeCloseTo(0.5);
  });

  it("holds the last value past the right end", () => {
    expect(catmullRomAt(points, 1.2)).toBe(0.5);
  });
});
