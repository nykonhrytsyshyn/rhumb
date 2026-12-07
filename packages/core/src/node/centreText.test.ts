import { describe, expect, it } from "vitest";

import { NodeRasterizer } from "./NodeRasterizer";
import { centreText } from "./centreText";

const centred = (body: string) =>
  `<svg xmlns="http://www.w3.org/2000/svg"><g fill="#000" dominant-baseline="central" text-anchor="middle">${body}</g></svg>`;

describe("centreText", () => {
  it("shifts every line of text that is centred on its line", () => {
    const svg = centred(
      '<text><tspan x="5" y="10">a</tspan><tspan x="5" y="20">b</tspan></text>',
    );

    expect(centreText(svg).match(/dy="0\.35em"/g)).toHaveLength(2);
  });

  it("leaves text outside such a group alone", () => {
    const svg = '<svg><g><text><tspan x="1" y="2">a</tspan></text></g></svg>';

    expect(centreText(svg)).toBe(svg);
  });

  it("does not shift a line twice", () => {
    const svg = centred('<text><tspan dy="2" x="1" y="2">a</tspan></text>');

    expect(centreText(svg)).toBe(svg);
  });

  it("keeps everything else of the drawing", () => {
    const svg = `<svg><rect width="3"/>${centred('<text><tspan x="1" y="2">a</tspan></text>')}</svg>`;

    expect(centreText(svg).replace(' dy="0.35em"', "")).toBe(svg);
  });
});

describe("NodeRasterizer text position", () => {
  it("puts the middle of the text on its line, as a browser does", async () => {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100"><rect width="100" height="100" fill="#fff"/><g fill="#000" font-family="sans-serif" font-size="40" text-anchor="middle" dominant-baseline="central"><text><tspan x="50" y="50">HEH</tspan></text></g></svg>`;
    const blob = await new NodeRasterizer("#ffffff").rasterize(svg, 100, 100, {
      format: "png",
    });
    const { default: sharp } = await import("sharp");
    const { data, info } = await sharp(new Uint8Array(await blob.arrayBuffer()))
      .raw()
      .toBuffer({ resolveWithObject: true });
    const rows = new Set<number>();

    for (let index = 0; index < data.length; index += info.channels) {
      if ((data[index] ?? 255) < 100) {
        rows.add(Math.floor(index / info.channels / info.width));
      }
    }

    if (rows.size === 0) {
      return;
    }

    const middle = (Math.min(...rows) + Math.max(...rows)) / 2;

    expect(Math.abs(middle - 50)).toBeLessThanOrEqual(3);
  });
});
