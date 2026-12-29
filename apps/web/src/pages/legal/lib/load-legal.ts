import type { ComponentType } from "react";

import type { TocHeading } from "*.md";

import { DEFAULT_LANGUAGE, type Language } from "@shared/i18n";

interface LegalModule {
  readonly default: ComponentType<{
    components?: Record<string, ComponentType<never>>;
  }>;
  readonly metadata?: Record<string, unknown>;
  readonly tableOfContents?: TocHeading[];
}

const MODULES = import.meta.glob<LegalModule>("/locales/*/legal/*.md", {
  eager: true,
});

export function loadLegal(
  language: Language,
  slug: string,
): LegalModule | undefined {
  return (
    MODULES[`/locales/${language}/legal/${slug}.md`] ??
    MODULES[`/locales/${DEFAULT_LANGUAGE}/legal/${slug}.md`]
  );
}
