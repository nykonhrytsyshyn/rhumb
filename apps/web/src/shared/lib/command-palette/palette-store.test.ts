import { describe, expect, it, vi } from "vitest";

import { paletteStore } from "./palette-store";

describe("paletteStore", () => {
  it("holds what a page adds until the page withdraws it", () => {
    const listener = vi.fn();
    const stop = paletteStore.subscribe(listener);

    paletteStore.contribute("docs", { order: 0, groups: [] });
    expect(paletteStore.getContributions().has("docs")).toBe(true);

    paletteStore.withdraw("docs");
    expect(paletteStore.getContributions().has("docs")).toBe(false);
    expect(listener).toHaveBeenCalledTimes(2);

    stop();
  });
});
