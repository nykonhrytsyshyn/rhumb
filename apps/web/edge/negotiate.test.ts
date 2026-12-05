import { describe, expect, it } from "vitest";

import { markdownPathFor, wantsMarkdown } from "./negotiate";

describe("wantsMarkdown", () => {
  it("prefers Markdown only when it is asked for at least as strongly as HTML", () => {
    expect(wantsMarkdown("text/markdown")).toBe(true);
    expect(wantsMarkdown("text/markdown, text/html;q=0.5")).toBe(true);
    expect(wantsMarkdown("text/html,application/xhtml+xml,*/*;q=0.8")).toBe(
      false,
    );
    expect(wantsMarkdown("text/html, text/markdown;q=0.5")).toBe(false);
    expect(wantsMarkdown("text/markdown;q=0")).toBe(false);
    expect(wantsMarkdown(null)).toBe(false);
  });
});

describe("markdownPathFor", () => {
  it("maps a page to its Markdown twin, with or without the trailing slash", () => {
    expect(markdownPathFor("/")).toBe("/index.md");
    expect(markdownPathFor("/about/")).toBe("/about.md");
    expect(markdownPathFor("/docs/")).toBe("/docs/index.md");
    expect(markdownPathFor("/docs/blocks/")).toBe("/docs/blocks.md");
    expect(markdownPathFor("/docs/blocks")).toBe("/docs/blocks.md");
    expect(markdownPathFor("/uk/")).toBe("/uk/index.md");
    expect(markdownPathFor("/uk/docs/lines/")).toBe("/uk/docs/lines.md");
  });

  it("leaves files and unknown pages alone", () => {
    expect(markdownPathFor("/llms.txt")).toBeUndefined();
    expect(markdownPathFor("/docs/blocks.md")).toBeUndefined();
    expect(markdownPathFor("/assets/index.js")).toBeUndefined();
    expect(markdownPathFor("/nope/")).toBeUndefined();
    expect(markdownPathFor("/docs/a/b/")).toBeUndefined();
  });
});
