import { describe, expect, it } from "vitest";

import { buttonVariants } from "@shared/ui/button";
import { inputVariants } from "@shared/ui/input";

describe("placement", () => {
  it("leaves a control floating unless it is told otherwise", () => {
    expect(buttonVariants()).toContain("rounded-4xl");
    expect(inputVariants()).toContain("rounded-xl");
    expect(buttonVariants()).not.toContain("rounded-none");
  });

  it("takes the corners and border from a docked control", () => {
    for (const classes of [
      buttonVariants({ placement: "docked" }),
      inputVariants({ placement: "docked" }),
    ]) {
      expect(classes).toContain("rounded-none border-0");
    }
  });

  it("draws one line towards the neighbour", () => {
    expect(buttonVariants({ placement: "docked", divider: "left" })).toContain(
      "border-l border-border",
    );
  });
});
