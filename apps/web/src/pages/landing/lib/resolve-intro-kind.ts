import { SUPPORTED_LANGUAGES } from "@shared/i18n";
import type { Navigation } from "@shared/lib/last-navigation";

export type IntroKind = "full" | "brief" | "none";

export interface IntroKindInput {
  readonly navigation: Navigation | null;
  readonly loadType: string | undefined;
  readonly hash: string;
  readonly reducedMotion: boolean;
}

function isEditorPath(pathname: string): boolean {
  const segments = pathname.split("/").filter(Boolean);
  const languages: readonly string[] = SUPPORTED_LANGUAGES;

  return segments.every((segment) => languages.includes(segment));
}

export function resolveIntroKind({
  navigation,
  loadType,
  hash,
  reducedMotion,
}: IntroKindInput): IntroKind {
  if (reducedMotion || !["", "#overview"].includes(hash)) {
    return "none";
  }

  if (navigation === null) {
    return loadType === "back_forward" ? "brief" : "full";
  }

  const opened =
    navigation.action === "PUSH" || navigation.action === "REPLACE";

  return opened && isEditorPath(navigation.from) ? "full" : "brief";
}
