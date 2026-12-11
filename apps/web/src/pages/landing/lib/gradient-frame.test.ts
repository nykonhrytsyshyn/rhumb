import { describe, expect, it } from "vitest";

import { gradientFrameSize } from "./gradient-frame";

describe("gradientFrameSize", () => {
  it("keeps wide viewports unchanged", () => {
    expect(gradientFrameSize(1920, 1080)).toEqual([1920, 1080]);
    expect(gradientFrameSize(2560, 1080)).toEqual([2560, 1080]);
  });

  it("expands the virtual width to 16:9 when the viewport is narrower", () => {
    expect(gradientFrameSize(900, 900)).toEqual([1600, 900]);
    expect(gradientFrameSize(540, 960)[0]).toBeCloseTo((960 * 16) / 9);
    expect(gradientFrameSize(540, 960)[1]).toBe(960);
  });
});
