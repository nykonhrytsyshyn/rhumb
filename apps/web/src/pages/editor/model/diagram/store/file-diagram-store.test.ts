import { describe, expect, it } from "vitest";

import { MemoryDataFiles } from "@shared/lib/data-files";

import { FileDiagramStore } from "./file-diagram-store";
import type { SavedDiagram } from "./is-saved-diagram";

function diagram(id: string, updatedAt: number): SavedDiagram {
  return {
    id,
    name: id,
    source: "flowchart TD",
    profileId: "gost",
    createdAt: 1,
    updatedAt,
  };
}

describe("FileDiagramStore", () => {
  it("keeps one file per diagram, newest first", async () => {
    const files = new MemoryDataFiles();
    const store = new FileDiagramStore(files);

    await store.put(diagram("a", 1));
    await store.put(diagram("b", 2));
    files.files.set("diagrams/broken.json", "{");

    expect(files.files.has("diagrams/a.json")).toBe(true);
    expect((await store.list()).map((item) => item.id)).toEqual(["b", "a"]);
  });

  it("removes the file of a diagram", async () => {
    const files = new MemoryDataFiles();
    const store = new FileDiagramStore(files);

    await store.put(diagram("a", 1));
    await store.remove("a");

    expect(files.files.size).toBe(0);
  });

  it("refuses an id that would leave the folder", async () => {
    const store = new FileDiagramStore(new MemoryDataFiles());

    await expect(store.put(diagram("../x", 1))).rejects.toThrow();
  });
});
