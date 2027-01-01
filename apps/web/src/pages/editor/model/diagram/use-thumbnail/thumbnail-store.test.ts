import "fake-indexeddb/auto";
import { describe, expect, it } from "vitest";

import { readThumbnail, writeThumbnail } from "./thumbnail-store";

describe("thumbnail store", () => {
  it("returns what was written", async () => {
    await writeThumbnail("a", "<svg/>");

    await expect(readThumbnail("a")).resolves.toBe("<svg/>");
    await expect(readThumbnail("b")).resolves.toBeUndefined();
  });

  it("drops the oldest previews past the limit", async () => {
    for (let index = 0; index <= 100; index += 1) {
      await writeThumbnail(`k${String(index)}`, "<svg/>");
    }

    await expect(readThumbnail("a")).resolves.toBeUndefined();
    await expect(readThumbnail("k100")).resolves.toBe("<svg/>");
  });
});
