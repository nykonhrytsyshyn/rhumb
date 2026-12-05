import { describe, expect, it } from "vitest";

import { isFilePath } from "./is-file-path";

describe("isFilePath", () => {
  it("tells a file from a page", () => {
    expect(isFilePath("/llms.txt")).toBe(true);
    expect(isFilePath("/.well-known/security.txt")).toBe(true);
    expect(isFilePath("/docs/blocks.md")).toBe(true);
    expect(isFilePath("/docs/")).toBe(false);
    expect(isFilePath("/docs")).toBe(false);
    expect(isFilePath("/")).toBe(false);
  });

  it("sees a file even when a slash was added to it", () => {
    expect(isFilePath("/llms.txt/")).toBe(true);
  });
});
