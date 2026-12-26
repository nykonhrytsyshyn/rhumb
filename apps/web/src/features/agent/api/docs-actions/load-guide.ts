import type { FetchLike } from "../../model/run-agent";

const GUIDE_PATH = "/agents/rhumb-diagrams-prompt-short.md";

let cached: Promise<string> | undefined;

export function loadGuide(
  request: FetchLike = (input, init) => fetch(input, init),
): Promise<string> {
  cached ??= request(GUIDE_PATH, {}).then(async (response) => {
    if (!response.ok) {
      throw new Error(
        `The syntax guide is not available (${String(response.status)})`,
      );
    }

    return response.text();
  });

  cached.catch(() => {
    cached = undefined;
  });

  return cached;
}
