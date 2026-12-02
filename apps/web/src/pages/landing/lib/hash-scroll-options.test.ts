// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from "vitest";

import { hashScrollOptions } from "./hash-scroll-options";

function prefersReducedMotion(reduced: boolean): void {
  window.matchMedia = vi.fn().mockReturnValue({ matches: reduced });
}

describe("hashScrollOptions", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("scrolls smoothly to the top of the section", () => {
    prefersReducedMotion(false);

    expect(hashScrollOptions()).toEqual({ behavior: "smooth", block: "start" });
  });

  it("jumps when the visitor prefers reduced motion", () => {
    prefersReducedMotion(true);

    expect(hashScrollOptions()).toEqual({ behavior: "auto", block: "start" });
  });
});
