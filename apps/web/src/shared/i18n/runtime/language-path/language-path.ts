import { DEFAULT_LANGUAGE, type Language, isLanguage } from "../../constants";

function segmentsOf(pathname: string): readonly string[] {
  return pathname.split("/").filter((segment) => segment !== "");
}

/** The language a URL asks for: `/uk/` is Ukrainian; `/` leaves it open. */
export function languageFromPath(pathname: string): Language | null {
  const [first] = segmentsOf(pathname);

  return first !== undefined && first !== DEFAULT_LANGUAGE && isLanguage(first)
    ? first
    : null;
}

/** The address of the editor in a language: `/` for English, `/uk/` for Ukrainian. */
export function pathForLanguage(language: Language): string {
  return language === DEFAULT_LANGUAGE ? "/" : `/${language}/`;
}

/** The path without its language prefix: `/uk/docs/` becomes `/docs/`. */
export function stripLanguagePrefix(pathname: string): string {
  if (languageFromPath(pathname) === null) {
    return pathname;
  }

  const rest = pathname.replace(/^\/[^/]+/, "");

  return rest === "" ? "/" : rest;
}

/** The same page in a language: `/docs/` becomes `/uk/docs/` for Ukrainian. */
export function withLanguagePrefix(
  pathname: string,
  language: Language,
): string {
  const bare = stripLanguagePrefix(pathname);

  return language === DEFAULT_LANGUAGE ? bare : `/${language}${bare}`;
}
