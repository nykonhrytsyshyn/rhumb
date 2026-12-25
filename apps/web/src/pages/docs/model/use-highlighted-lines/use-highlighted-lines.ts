import { type ReactNode, useEffect, useMemo, useState } from "react";

import { loadMermaidHighlighter } from "@widgets/source-editor";

const HIGHLIGHTED = new Set(["rhumb", "mermaid"]);

/** The lines of a sample: plain at first, highlighted once that has loaded. */
export function useHighlightedLines(
  code: string,
  language: string | undefined,
): readonly ReactNode[] {
  const highlighted = language !== undefined && HIGHLIGHTED.has(language);
  const [highlight, setHighlight] = useState<
    ((value: string) => ReactNode[][]) | null
  >(null);

  useEffect(() => {
    if (!highlighted) {
      return;
    }

    let cancelled = false;

    loadMermaidHighlighter()
      .then((next) => {
        if (!cancelled) {
          setHighlight(() => next);
        }
      })
      .catch(() => {
        /* plain text fallback */
      });

    return () => {
      cancelled = true;
    };
  }, [highlighted]);

  return useMemo<readonly ReactNode[]>(
    () => (highlight !== null ? highlight(code) : code.split("\n")),
    [highlight, code],
  );
}
