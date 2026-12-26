import { useRouterState } from "@tanstack/react-router";

import {
  DEFAULT_LANGUAGE,
  type Language,
  languageFromPath,
} from "@shared/i18n";

export function useRouteLanguage(): Language {
  const pathname = useRouterState({
    select: (state) => state.location.pathname,
  });

  return languageFromPath(pathname) ?? DEFAULT_LANGUAGE;
}
