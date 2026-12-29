import { isNewer } from "./is-newer";

const LATEST =
  "https://api.github.com/repos/nykonhrytsyshyn/rhumb/releases/latest";

export interface Update {
  readonly version: string;
  readonly url: string;
}

/** The newest release on GitHub, if it is ahead of `current`. */
export async function findUpdate(
  current: string,
  signal: AbortSignal,
): Promise<Update | null> {
  const response = await fetch(LATEST, { signal });

  if (!response.ok) {
    return null;
  }

  const { tag_name: tag, html_url: url } = (await response.json()) as {
    readonly tag_name?: unknown;
    readonly html_url?: unknown;
  };

  return typeof tag === "string" &&
    typeof url === "string" &&
    isNewer(tag, current)
    ? { version: tag.replace(/^v/, ""), url }
    : null;
}
