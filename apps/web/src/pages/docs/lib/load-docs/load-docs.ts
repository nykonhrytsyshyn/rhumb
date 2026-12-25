import { DEFAULT_LANGUAGE, type Language } from "@shared/i18n";

import type { DocEntry } from "../doc-entry";

interface DocModule {
  readonly default: DocEntry["Content"];
  readonly metadata?: Record<string, unknown>;
  readonly tableOfContents?: DocEntry["toc"];
}

const MODULES = import.meta.glob<DocModule>("/content/*/docs/*.md", {
  eager: true,
});

const PATH = /^\/content\/([^/]+)\/docs\/([^/]+)\.md$/;

function text(value: unknown, fallback: string): string {
  return typeof value === "string" ? value : fallback;
}

function toEntry(
  slug: string,
  module: DocModule,
  translated: boolean,
): DocEntry {
  const meta = module.metadata ?? {};

  return {
    slug,
    title: text(meta.title, slug),
    description: text(meta.description, ""),
    group: text(meta.group, ""),
    order: typeof meta.order === "number" ? meta.order : 0,
    translated,
    toc: module.tableOfContents ?? [],
    Content: module.default,
  };
}

function byLanguage(): ReadonlyMap<string, ReadonlyMap<string, DocModule>> {
  const result = new Map<string, Map<string, DocModule>>();

  for (const [path, module] of Object.entries(MODULES)) {
    const match = PATH.exec(path);

    if (match?.[1] === undefined || match[2] === undefined) {
      continue;
    }

    const pages = result.get(match[1]) ?? new Map<string, DocModule>();

    pages.set(match[2], module);
    result.set(match[1], pages);
  }

  return result;
}

const LANGUAGES = byLanguage();

export function loadDocs(language: Language): readonly DocEntry[] {
  const base = LANGUAGES.get(DEFAULT_LANGUAGE) ?? new Map<string, DocModule>();
  const own = LANGUAGES.get(language);

  return [...base.entries()]
    .map(([slug, english]) => {
      const module = own?.get(slug);

      return toEntry(
        slug,
        module ?? english,
        module !== undefined || language === DEFAULT_LANGUAGE,
      );
    })
    .sort((a, b) => a.order - b.order);
}
