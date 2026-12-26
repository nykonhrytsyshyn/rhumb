// @vitest-environment jsdom
import { describe, expect, it } from "vitest";

import type { DocEntry } from "../doc-entry";
import { groupDocs } from "./group-docs";

function entry(slug: string, group: string): DocEntry {
  return {
    slug,
    title: slug,
    description: "",
    group,
    order: 0,
    translated: true,
    toc: [],
    Content: () => null,
  };
}

describe("groupDocs", () => {
  it("keeps the order of the pages and of the groups", () => {
    const groups = groupDocs([
      entry("a", "One"),
      entry("b", "Two"),
      entry("c", "One"),
    ]);

    expect(groups.map((group) => group.title)).toEqual(["One", "Two"]);
    expect(groups[0]?.entries.map((item) => item.slug)).toEqual(["a", "c"]);
  });
});
