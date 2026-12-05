import { describe, expect, it } from "vitest";

import { withTrailingSlash, withoutTrailingSlash } from "./normalize-path";

describe("withTrailingSlash", () => {
  it("makes a page address a directory", () => {
    expect(withTrailingSlash("/docs")).toBe("/docs/");
    expect(withTrailingSlash("/docs/")).toBe("/docs/");
    expect(withTrailingSlash("/uk/docs/blocks")).toBe("/uk/docs/blocks/");
  });

  it("leaves files alone", () => {
    expect(withTrailingSlash("/llms.txt")).toBe("/llms.txt");
    expect(withTrailingSlash("/docs/blocks.md")).toBe("/docs/blocks.md");
    expect(withTrailingSlash("/.well-known/agent-skills/index.json")).toBe(
      "/.well-known/agent-skills/index.json",
    );
  });
});

describe("withoutTrailingSlash", () => {
  it("takes the slash off a file but not off a page", () => {
    expect(withoutTrailingSlash("/llms.txt/")).toBe("/llms.txt");
    expect(withoutTrailingSlash("/.well-known/security.txt/")).toBe(
      "/.well-known/security.txt",
    );
    expect(withoutTrailingSlash("/docs/")).toBe("/docs/");
    expect(withoutTrailingSlash("/")).toBe("/");
  });
});
