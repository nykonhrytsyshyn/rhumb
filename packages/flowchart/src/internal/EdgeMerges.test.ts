import { describe, expect, it } from "vitest";

import { joinMergingLines } from "./EdgeMerges";

const p = (x: number, y: number) => ({ x, y });

describe("joinMergingLines", () => {
  const main = {
    id: "main",
    to: "T",
    arrow: true,
    points: [p(0, 0), p(0, 100)],
  };
  const side = {
    id: "side",
    to: "T",
    arrow: true,
    points: [p(100, 40), p(0, 40), p(0, 100)],
  };

  it("stops a line where it first touches the straighter one", () => {
    const joined = joinMergingLines([main, side], 5);

    expect(joined.get("side")).toEqual([p(100, 40), p(0, 40)]);
    expect(joined.has("main")).toBe(false);
  });

  it("leaves lines to different blocks alone", () => {
    expect(joinMergingLines([main, { ...side, to: "U" }], 5).size).toBe(0);
  });

  it("leaves a line without an arrowhead whole", () => {
    const joined = joinMergingLines([main, { ...side, arrow: false }], 5);

    expect(joined.has("side")).toBe(false);
  });

  it("keeps the whole line when the run before the join is too short", () => {
    expect(joinMergingLines([main, side], 200).size).toBe(0);
  });

  it("brings a line that runs a hair apart onto the track of the other one", () => {
    const first = {
      id: "first",
      to: "T",
      arrow: true,
      points: [p(70, 256), p(35, 256), p(35, 15), p(185, 15)],
    };
    const second = {
      id: "second",
      to: "T",
      arrow: true,
      points: [
        p(300, 503),
        p(18, 503),
        p(18, 135),
        p(35, 135),
        p(35, 15),
        p(185, 15),
      ],
    };
    const joined = joinMergingLines([first, second], 5, 20);

    expect(joined.get("second")).toEqual([
      p(300, 503),
      p(35, 503),
      p(35, 15),
      p(185, 15),
    ]);
    expect(joined.get("first")).toEqual([p(70, 256), p(35, 256)]);
  });

  it("does not move a line that is farther away than the reach", () => {
    const joined = joinMergingLines(
      [
        {
          id: "a",
          to: "T",
          arrow: true,
          points: [p(0, 0), p(0, 100), p(50, 100)],
        },
        {
          id: "b",
          to: "T",
          arrow: true,
          points: [p(80, 0), p(80, 50), p(20, 50), p(20, 100), p(50, 100)],
        },
      ],
      5,
      10,
    );

    expect(joined.get("b")?.some((point) => point.x === 0)).toBeFalsy();
  });
  describe("when lines return to an earlier block", () => {
    const forward = {
      id: "forward",
      to: "T",
      arrow: true,
      back: false,
      points: [p(0, 0), p(0, 100)],
    };
    // Two loops share one corridor along y = 40 before they reach the block.
    const first = {
      id: "first",
      to: "T",
      arrow: true,
      back: true,
      points: [p(300, 500), p(300, 40), p(0, 40), p(0, 100)],
    };
    const second = {
      id: "second",
      to: "T",
      arrow: true,
      back: true,
      points: [p(300, 400), p(300, 40), p(0, 40), p(0, 100)],
    };

    it("keeps the forward line whole and stops the returning ones", () => {
      const joined = joinMergingLines([first, second, forward], 5);

      expect(joined.has("forward")).toBe(false);
      expect(joined.get("first")?.at(-1)).toEqual(p(0, 40));
      expect(joined.get("second")?.at(-1)).toEqual(p(0, 40));
    });

    it("does not depend on the order the lines come in", () => {
      const joined = joinMergingLines([forward, second, first], 5);

      expect(joined.has("forward")).toBe(false);
      expect(joined.get("first")?.at(-1)).toEqual(p(0, 40));
    });

    it("still lets a returning line run whole when it is the only one", () => {
      const joined = joinMergingLines([first, { ...second, back: true }], 5);

      expect(joined.size).toBe(1);
    });
  });
});
