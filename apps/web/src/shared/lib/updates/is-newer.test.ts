import { describe, expect, it } from "vitest";

import { isNewer } from "./is-newer";

describe("isNewer", () => {
  it("compares each part as a number", () => {
    expect(isNewer("v26.12.10", "26.12.9")).toBe(true);
    expect(isNewer("v27.1.0", "26.12.9")).toBe(true);
    expect(isNewer("v26.12.8", "26.12.8")).toBe(false);
    expect(isNewer("v26.11.9", "26.12.0")).toBe(false);
  });

  it("ignores a tag that is not a version", () => {
    expect(isNewer("cli-v2", "26.12.8")).toBe(false);
  });
});
