import { describe, expect, it } from "vitest";

import { MemoryDataFiles } from "@shared/lib/data-files";

import { memoryStorage } from "../testing/memory-storage";
import { UserStorage } from "./user-storage";

describe("UserStorage", () => {
  it("moves the chosen keys into a file and keeps writing there", async () => {
    const browser = { ...memoryStorage(), removeItem: () => undefined };
    const files = new MemoryDataFiles();
    const storage = new UserStorage(
      () => browser,
      () => undefined,
    );
    browser.setItem("standards", "[1]");

    await storage.useFile(files, "standards.json", ["standards"]);
    expect(storage.getItem("standards")).toBe("[1]");

    storage.setItem("standards", "[2]");
    await storage.useFile(files, "standards.json", ["standards"]);

    expect(storage.getItem("standards")).toBe("[2]");
    expect(browser.getItem("standards")).toBe("[1]");
  });
});
