export interface HeroVisibilityInput {
  readonly overviewBottom: number;
  readonly heroTop: number;
  readonly heroBottom: number;
  readonly viewportHeight: number;
  readonly hash: string;
  readonly hasHashTarget: boolean;
}

export type IntroTargetKind = "hero" | "corner" | "none";

const CORNER_LOGO_THRESHOLD = 80;

export function resolveIntroTarget({
  overviewBottom,
  heroTop,
  heroBottom,
  viewportHeight,
  hash,
  hasHashTarget,
}: HeroVisibilityInput): IntroTargetKind {
  const hashId = hash.startsWith("#") ? hash.slice(1) : hash;
  const hashTargetsOtherSection =
    hashId !== "" && hashId !== "overview" && hasHashTarget;

  if (hashTargetsOtherSection || overviewBottom < CORNER_LOGO_THRESHOLD) {
    return "corner";
  }

  if (heroBottom > 0 && heroTop < viewportHeight) {
    return "hero";
  }

  return "none";
}
