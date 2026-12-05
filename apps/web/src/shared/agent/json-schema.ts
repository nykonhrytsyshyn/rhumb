export type JsonSchema =
  | {
      readonly type: "object";
      readonly description?: string;
      readonly properties?: Readonly<Record<string, JsonSchema>>;
      readonly required?: readonly string[];
      readonly additionalProperties?: boolean;
    }
  | {
      readonly type: "string";
      readonly description?: string;
      readonly enum?: readonly string[];
      readonly minLength?: number;
      readonly maxLength?: number;
    }
  | {
      readonly type: "number" | "integer";
      readonly description?: string;
      readonly minimum?: number;
      readonly maximum?: number;
    }
  | { readonly type: "boolean"; readonly description?: string }
  | {
      readonly type: "array";
      readonly description?: string;
      readonly items: JsonSchema;
      readonly maxItems?: number;
    };

function describe(value: unknown): string {
  if (value === null) {
    return "null";
  }

  return Array.isArray(value) ? "array" : typeof value;
}

function check(schema: JsonSchema, value: unknown, path: string): string[] {
  const where = path === "" ? "input" : path;

  switch (schema.type) {
    case "string": {
      if (typeof value !== "string") {
        return [`${where} must be a string, got ${describe(value)}`];
      }

      if (schema.enum !== undefined && !schema.enum.includes(value)) {
        return [`${where} must be one of: ${schema.enum.join(", ")}`];
      }

      if (schema.minLength !== undefined && value.length < schema.minLength) {
        return [
          `${where} must have at least ${String(schema.minLength)} characters`,
        ];
      }

      return schema.maxLength !== undefined && value.length > schema.maxLength
        ? [`${where} must have at most ${String(schema.maxLength)} characters`]
        : [];
    }
    case "number":
    case "integer": {
      if (typeof value !== "number" || !Number.isFinite(value)) {
        return [`${where} must be a number, got ${describe(value)}`];
      }

      if (schema.type === "integer" && !Number.isInteger(value)) {
        return [`${where} must be an integer`];
      }

      if (schema.minimum !== undefined && value < schema.minimum) {
        return [`${where} must be at least ${String(schema.minimum)}`];
      }

      return schema.maximum !== undefined && value > schema.maximum
        ? [`${where} must be at most ${String(schema.maximum)}`]
        : [];
    }
    case "boolean":
      return typeof value === "boolean"
        ? []
        : [`${where} must be true or false, got ${describe(value)}`];
    case "array": {
      if (!Array.isArray(value)) {
        return [`${where} must be an array, got ${describe(value)}`];
      }

      if (schema.maxItems !== undefined && value.length > schema.maxItems) {
        return [`${where} must have at most ${String(schema.maxItems)} items`];
      }

      return value.flatMap((item, index) =>
        check(schema.items, item, `${path}[${String(index)}]`),
      );
    }
    case "object": {
      if (typeof value !== "object" || value === null || Array.isArray(value)) {
        return [`${where} must be an object, got ${describe(value)}`];
      }

      const record = value as Readonly<Record<string, unknown>>;
      const properties = schema.properties ?? {};
      const problems = (schema.required ?? [])
        .filter((key) => record[key] === undefined)
        .map((key) => `${path === "" ? "" : `${path}.`}${key} is required`);

      for (const [key, item] of Object.entries(record)) {
        const child = properties[key];

        if (child !== undefined) {
          problems.push(
            ...check(child, item, path === "" ? key : `${path}.${key}`),
          );
        } else if (schema.additionalProperties !== true) {
          problems.push(
            `${path === "" ? "" : `${path}.`}${key} is not a known field`,
          );
        }
      }

      return problems;
    }
  }
}

export function validate(
  schema: JsonSchema,
  value: unknown,
): readonly string[] {
  return check(schema, value, "");
}
