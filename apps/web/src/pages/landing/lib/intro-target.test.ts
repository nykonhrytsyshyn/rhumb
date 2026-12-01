import { describe, expect, it } from "vitest";

import { resolveIntroTarget } from "./intro-target";

const base = {
  overviewBottom: 900,
  heroTop: 200,
  heroBottom: 310,
  viewportHeight: 900,
  hash: "",
  hasHashTarget: false,
} as const;

describe("resolveIntroTarget", () => {
  it("targets the hero logo at the top of the page", () => {
    expect(resolveIntroTarget(base)).toBe("hero");
    expect(
      resolveIntroTarget({ ...base, hash: "#overview", hasHashTarget: true }),
    ).toBe("hero");
  });

  it("targets the corner logo when opening another section via hash", () => {
    expect(
      resolveIntroTarget({ ...base, hash: "#standards", hasHashTarget: true }),
    ).toBe("corner");
  });

  it("targets the hero logo when the hash does not match any section", () => {
    expect(
      resolveIntroTarget({ ...base, hash: "#missing", hasHashTarget: false }),
    ).toBe("hero");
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
