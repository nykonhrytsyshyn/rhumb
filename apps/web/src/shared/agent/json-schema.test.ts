import { describe, expect, it } from "vitest";

import { type JsonSchema, validate } from "./json-schema";

const SCHEMA: JsonSchema = {
  type: "object",
  required: ["name"],
  properties: {
    name: { type: "string", minLength: 1 },
    mode: { type: "string", enum: ["a", "b"] },
    count: { type: "integer", minimum: 1, maximum: 5 },
    tags: { type: "array", items: { type: "string" }, maxItems: 2 },
    flag: { type: "boolean" },
  },
};

describe("validate", () => {
  it("accepts a fitting value", () => {
    expect(
      validate(SCHEMA, {
        name: "x",
        mode: "a",
        count: 3,
        tags: ["t"],
        flag: true,
      }),
    ).toEqual([]);
  });

  it("names what is missing, unknown and wrong", () => {
    expect(validate(SCHEMA, {})).toEqual(["name is required"]);
    expect(validate(SCHEMA, { name: "x", extra: 1 })).toEqual([
      "extra is not a known field",
    ]);
    expect(validate(SCHEMA, { name: "x", mode: "c" })).toEqual([
      "mode must be one of: a, b",
    ]);
    expect(validate(SCHEMA, { name: "x", count: 1.5 })).toEqual([
      "count must be an integer",
    ]);
    expect(validate(SCHEMA, { name: "x", count: 9 })).toEqual([
      "count must be at most 5",
    ]);
    expect(validate(SCHEMA, { name: "x", tags: ["a", 1] })).toEqual([
      "tags[1] must be a string, got number",
    ]);
    expect(validate(SCHEMA, { name: "" })).toEqual([
      "name must have at least 1 characters",
    ]);
  });

  it("rejects a value that is not an object", () => {
    expect(validate(SCHEMA, "text")).toEqual([
      "input must be an object, got string",
    ]);
    expect(validate(SCHEMA, null)).toEqual([
      "input must be an object, got null",
    ]);
  });
});
