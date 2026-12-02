export interface HeroVisibilityInput {
  readonly overviewBottom: number;
  readonly heroTop: number;
  readonly heroBottom: number;
  readonly viewportHeight: number;
}

export type IntroTargetKind = "hero" | "corner" | "none";

const CORNER_LOGO_THRESHOLD = 80;

export function resolveIntroTarget({
  overviewBottom,
  heroTop,
  heroBottom,
  viewportHeight,
}: HeroVisibilityInput): IntroTargetKind {
  if (overviewBottom < CORNER_LOGO_THRESHOLD) {
    return "corner";
  }

  if (heroBottom > 0 && heroTop < viewportHeight) {
    return "hero";
  }

  return "none";
}
