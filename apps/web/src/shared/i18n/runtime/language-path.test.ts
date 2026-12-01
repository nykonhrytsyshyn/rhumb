import { describe, expect, it } from "vitest";

import {
  languageFromPath,
  pathForLanguage,
  stripLanguagePrefix,
  withLanguagePrefix,
} from "./language-path";

describe("languageFromPath", () => {
  it("reads a language prefix, with or without a trailing slash", () => {
    expect(languageFromPath("/uk/")).toBe("uk");
    expect(languageFromPath("/uk")).toBe("uk");
  });

  it("leaves the choice open for the root, the default language and others", () => {
    expect(languageFromPath("/")).toBeNull();
    expect(languageFromPath("/en/")).toBeNull();
    expect(languageFromPath("/fr/")).toBeNull();
  });
});

describe("pathForLanguage", () => {
  it("keeps English at the root", () => {
    expect(pathForLanguage("en")).toBe("/");
    expect(pathForLanguage("uk")).toBe("/uk/");
  });
});

describe("stripLanguagePrefix and withLanguagePrefix", () => {
  it("moves a page between languages", () => {
    expect(stripLanguagePrefix("/uk/docs/blocks/")).toBe("/docs/blocks/");
    expect(stripLanguagePrefix("/uk/")).toBe("/");
    expect(stripLanguagePrefix("/docs/")).toBe("/docs/");
    expect(withLanguagePrefix("/docs/", "uk")).toBe("/uk/docs/");
    expect(withLanguagePrefix("/uk/docs/", "en")).toBe("/docs/");
    expect(withLanguagePrefix("/", "uk")).toBe("/uk/");
  });
});
