// @vitest-environment jsdom
import { describe, expect, it } from "vitest";

import { INDEX_SLUG, docPath, slugFromParams } from "../doc-path";
import { loadDocs } from "./load-docs";

describe("loadDocs", () => {
  it("has the same pages in every language, in order", () => {
    const en = loadDocs("en");
    const uk = loadDocs("uk");

    expect(uk.map((entry) => entry.slug)).toEqual(
      en.map((entry) => entry.slug),
    );
    expect(en[0]?.slug).toBe(INDEX_SLUG);
  });

  it("translates every page", () => {
    expect(loadDocs("uk").filter((entry) => !entry.translated)).toEqual([]);
  });

  it("gives each page a title, a description and a group", () => {
    for (const entry of loadDocs("en")) {
      expect(entry.title).not.toBe("");
      expect(entry.description).not.toBe("");
      expect(entry.group).not.toBe("");
    }
  });
});

describe("docPath", () => {
  it("puts the index at the root of the documentation", () => {
    expect(docPath("index")).toBe("/docs/");
    expect(docPath("blocks")).toBe("/docs/blocks/");
  });
});

describe("slugFromParams", () => {
  it("reads the slug and falls back to the index", () => {
    expect(slugFromParams({ slug: "lines" })).toBe("lines");
    expect(slugFromParams({})).toBe(INDEX_SLUG);
    expect(slugFromParams(undefined)).toBe(INDEX_SLUG);
  });
});
