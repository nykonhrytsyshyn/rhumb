import { describe, expect, it } from "vitest";

import { BLOCK_PREVIEWS } from "./block-previews.generated";
import { DOCS_BLOCK_ROWS } from "./docs-rows";

describe("BLOCK_PREVIEWS", () => {
  it("has a drawing for every block of the table", () => {
    for (const [, key] of DOCS_BLOCK_ROWS) {
      const preview = BLOCK_PREVIEWS[key];

      expect(preview, key).toBeDefined();
      expect(preview?.svg.startsWith("<svg"), key).toBe(true);
      expect(preview?.svg, key).toContain("viewBox");
    }
  });

  it("is sized by CSS, not by fixed attributes", () => {
    for (const preview of Object.values(BLOCK_PREVIEWS)) {
      expect(preview.svg.slice(0, preview.svg.indexOf(">"))).not.toMatch(
        / width=/,
      );
    }
  });
});
