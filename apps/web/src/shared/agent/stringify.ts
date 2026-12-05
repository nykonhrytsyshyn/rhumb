/** JSON for a tool result; a value JSON cannot hold becomes `null`. */
export function stringify(value: unknown): string {
  const text: unknown = JSON.stringify(value);

  return typeof text === "string" ? text : "null";
}
