import { describe, expect, it } from "vitest";

import { resolveIntroTarget } from "./intro-target";

const base = {
  overviewBottom: 900,
  heroTop: 200,
  heroBottom: 310,
  viewportHeight: 900,
} as const;

describe("resolveIntroTarget", () => {
  it("targets the hero logo when the hero section is on screen", () => {
    expect(resolveIntroTarget(base)).toBe("hero");
  });

  it("targets the corner logo when scrolled past the hero section", () => {
    expect(
      resolveIntroTarget({
        ...base,
        overviewBottom: 40,
        heroTop: -700,
        heroBottom: -590,
      }),
    ).toBe("corner");
  });

  it("skips the logo move when hero logo is off-screen but corner logo is still hidden", () => {
    expect(
      resolveIntroTarget({
        ...base,
        overviewBottom: 300,
        heroTop: -200,
        heroBottom: -90,
      }),
    ).toBe("none");
  });
});
