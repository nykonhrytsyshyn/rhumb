import { useRouter, useRouterState } from "@tanstack/react-router";

import { type Language, useI18n, withLanguagePrefix } from "@shared/i18n";

/** Switches the language and moves to the same page in it. */
export function useChangeLanguage(
  onChange?: (language: Language) => void,
): (language: Language) => void {
  const { setLanguage } = useI18n();
  const router = useRouter();
  const unknownPage = useRouterState({
    select: (state) =>
      state.matches.some((match) => match.status === "notFound"),
  });

  return (language) => {
    onChange?.(language);
    setLanguage(language);

    if (!unknownPage) {
      const { pathname, search, hash } = window.location;

      void router.navigate({
        href: `${withLanguagePrefix(pathname, language)}${search}${hash}`,
        replace: true,
      });
    }
  };
}
