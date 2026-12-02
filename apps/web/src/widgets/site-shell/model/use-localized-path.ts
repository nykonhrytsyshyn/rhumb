import { useCallback } from "react";

import { useI18n, withLanguagePrefix } from "@shared/i18n";

export function useLocalizedPath(): (path: string) => string {
  const { language } = useI18n();

  return useCallback((path) => withLanguagePrefix(path, language), [language]);
}
