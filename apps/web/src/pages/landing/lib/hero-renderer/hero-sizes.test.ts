import { describe, expect, it } from "vitest";

import { heroSizes } from "./hero-sizes";

describe("heroSizes", () => {
  it("draws the waves small and caps the sharp pass at 2x", () => {
    const { field, target } = heroSizes(1000, 600, 3);

    expect(field).toEqual([500, 300]);
    expect(target).toEqual([2000, 1200]);
  });

  it("covers wide screens and fits the wheel to narrow ones", () => {
    expect(heroSizes(1440, 900, 1).scale).toBeCloseTo(900 / 456);
    expect(heroSizes(400, 850, 1).scale).toBeCloseTo(400 / 456);
  });
});
