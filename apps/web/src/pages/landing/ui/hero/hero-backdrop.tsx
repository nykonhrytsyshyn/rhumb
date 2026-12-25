import type { JSX } from "react";

import { useHeroCanvas } from "../../model/use-hero-canvas";

export interface HeroBackdropProps {
  readonly introPlaying: boolean;
  readonly onIntroDone?: (() => void) | undefined;
}

export function HeroBackdrop({
  introPlaying,
  onIntroDone,
}: HeroBackdropProps): JSX.Element {
  const canvas = useHeroCanvas({ introPlaying, onIntroDone });

  return (
    <canvas
      ref={canvas}
      aria-hidden="true"
      className="absolute inset-0 size-full bg-background"
    />
  );
}
