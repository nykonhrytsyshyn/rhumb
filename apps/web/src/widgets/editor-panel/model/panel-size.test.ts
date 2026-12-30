import { describe, expect, it } from "vitest";

import { desktopLimits } from "./panel-size";

describe("desktopLimits", () => {
  it.each([768, 1024, 1280, 1920, 2560, 3840])(
    "keeps the built-in width within the limits at %i px",
    (viewport) => {
      const { min, max, initial } = desktopLimits(viewport, 16);

      expect(initial).toBeGreaterThanOrEqual(min);
      expect(initial).toBeLessThanOrEqual(max);
    },
  );
});
