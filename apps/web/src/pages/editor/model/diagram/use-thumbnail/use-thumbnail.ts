import { useEffect, useMemo, useState } from "react";

import type { StandardProfile } from "@rhumb/profiles";

import { getErrorMessage } from "@shared/lib/get-error-message";

import { renderDiagram } from "../../../api/render-diagram";

export interface Thumbnail {
  readonly svg: string | null;
  readonly error: string | null;
}

const CACHE_LIMIT = 48;
const cache = new Map<string, string>();
let queue: Promise<void> = Promise.resolve();

function remember(key: string, svg: string): void {
  cache.delete(key);
  cache.set(key, svg);

  if (cache.size > CACHE_LIMIT) {
    const [oldest = ""] = cache.keys();
    cache.delete(oldest);
  }
}

export function useThumbnail(
  source: string,
  profile: StandardProfile | undefined,
  visible: boolean,
): Thumbnail {
  const key = useMemo(
    () => `${JSON.stringify(profile)}\n${source}`,
    [source, profile],
  );
  const [settled, setSettled] = useState<Thumbnail & { key: string }>();

  useEffect(() => {
    if (!visible || profile === undefined) {
      return;
    }

    let cancelled = false;

    queue = queue.then(async () => {
      await new Promise((resolve) => setTimeout(resolve));

      if (cancelled) {
        return;
      }

      try {
        const svg =
          cache.get(key) ?? (await renderDiagram(source, profile)).svg;

        remember(key, svg);
        setSettled({ key, svg, error: null });
      } catch (failure) {
        setSettled({ key, svg: null, error: getErrorMessage(failure) });
      }
    });

    return () => {
      cancelled = true;
    };
  }, [key, source, profile, visible]);

  const current = settled?.key === key ? settled : undefined;

  return {
    svg: visible ? (cache.get(key) ?? current?.svg ?? null) : null,
    error: current?.error ?? null,
  };
}
