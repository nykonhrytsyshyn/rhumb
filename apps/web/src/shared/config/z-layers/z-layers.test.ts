import { describe, expect, it } from "vitest";

import { cn } from "@shared/lib/cn";

import { Z_GLOBAL_LAYERS, Z_INDEX, Z_LAYERS } from "./z-layers";

describe("z layers", () => {
  it("numbers every layer above the one before it", () => {
    const values = Z_LAYERS.map((name) => Number(Z_INDEX[name]));

    expect(values).toEqual([...values].sort((a, b) => a - b));
    expect(new Set(values).size).toBe(Z_LAYERS.length);
  });

  it("keeps the local layers under the global ones", () => {
    expect(Number(Z_INDEX.top)).toBeLessThan(
      Number(Z_INDEX[Z_GLOBAL_LAYERS[0]]),
    );
    expect(Z_INDEX.base).toBe("0");
  });

  it("lets cn replace one layer with another", () => {
    expect(cn("z-dialog", "z-tooltip")).toBe("z-tooltip");
    // eslint-disable-next-line no-restricted-syntax -- a number coming from outside
    expect(cn("z-10", "z-raised")).toBe("z-raised");
    expect(cn("z-popup", "max-md:z-top")).toBe("z-popup max-md:z-top");
  });
});
