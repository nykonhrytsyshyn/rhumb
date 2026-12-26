import { ProviderError } from "../../model/run-agent";

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

export function asRecord(value: unknown): Record<string, unknown> {
  return isRecord(value) ? value : {};
}

export function asArray(value: unknown): readonly unknown[] {
  return Array.isArray(value) ? (value as readonly unknown[]) : [];
}

export function asString(value: unknown): string {
  return typeof value === "string" ? value : "";
}

function errorText(body: unknown, status: number): string {
  const error = asRecord(asRecord(body).error);
  const message = asString(error.message) || asString(asRecord(body).message);

  return message === ""
    ? `The service answered with status ${String(status)}`
    : message;
}

export async function readJson(response: Response): Promise<unknown> {
  let body: unknown;

  try {
    body = await response.json();
  } catch {
    body = undefined;
  }

  if (!response.ok) {
    throw new ProviderError(errorText(body, response.status), response.status);
  }

  return body;
}

export function parseArguments(raw: unknown): unknown {
  if (typeof raw !== "string") {
    return raw ?? {};
  }

  if (raw.trim() === "") {
    return {};
  }

  try {
    return JSON.parse(raw) as unknown;
  } catch {
    return raw;
  }
}
