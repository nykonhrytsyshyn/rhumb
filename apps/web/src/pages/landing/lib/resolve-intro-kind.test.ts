// @vitest-environment jsdom
import { describe, expect, it } from "vitest";

import { type IntroKindInput, resolveIntroKind } from "./resolve-intro-kind";

const base: IntroKindInput = {
  navigation: null,
  loadType: "navigate",
  hash: "",
  reducedMotion: false,
};

describe("resolveIntroKind", () => {
  it("plays in full on first load and reload", () => {
    expect(resolveIntroKind(base)).toBe("full");
    expect(resolveIntroKind({ ...base, loadType: "reload" })).toBe("full");
  });

  it("plays in full every time the editor opens the page", () => {
    for (const from of ["/", "/uk", "/uk/"]) {
      const navigation = { from, action: "PUSH" } as const;

      expect(resolveIntroKind({ ...base, navigation })).toBe("full");
    }
  });

  it("is brief after the docs or when going back", () => {
    for (const navigation of [
      { from: "/docs", action: "PUSH" },
      { from: "/uk/docs/cli", action: "PUSH" },
      { from: "/", action: "BACK" },
    ] as const) {
      expect(resolveIntroKind({ ...base, navigation })).toBe("brief");
    }

    expect(resolveIntroKind({ ...base, loadType: "back_forward" })).toBe(
      "brief",
    );
  });

  it("is skipped for lower sections and reduced motion", () => {
    expect(resolveIntroKind({ ...base, hash: "#standards" })).toBe("none");
    expect(resolveIntroKind({ ...base, reducedMotion: true })).toBe("none");
  });
});
