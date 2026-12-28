import { describe, expect, it } from "vitest";

import { MemoryDataFiles } from "@shared/lib/data-files";

import { memoryStorage } from "../testing/memory-storage";
import { UserStorage } from "./user-storage";

describe("UserStorage", () => {
  it("keeps its values in the file, apart from the browser", async () => {
    const browser = { ...memoryStorage(), removeItem: () => undefined };
    const files = new MemoryDataFiles();
    const storage = new UserStorage(
      () => browser,
      () => undefined,
    );

    await storage.useFile(files, "standards.json");
    storage.setItem("standards", "[2]");
    await storage.useFile(files, "standards.json");

    expect(storage.getItem("standards")).toBe("[2]");
    expect(browser.getItem("standards")).toBeNull();
  });
});
