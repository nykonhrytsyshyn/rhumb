import { useCallback, useEffect, useState } from "react";

import { getLastNavigation } from "@shared/lib/last-navigation";

import { type IntroKind, resolveIntroKind } from "../lib/resolve-intro-kind";

const SCROLL_KEYS = new Set([
  " ",
  "ArrowUp",
  "ArrowDown",
  "PageUp",
  "PageDown",
  "Home",
  "End",
]);

function readIntroKind(): IntroKind {
  const [entry] = performance.getEntriesByType("navigation");

  return resolveIntroKind({
    navigation: getLastNavigation(),
    loadType: (entry as PerformanceNavigationTiming | undefined)?.type,
    hash: window.location.hash,
    reducedMotion: window.matchMedia("(prefers-reduced-motion: reduce)")
      .matches,
  });
}

export interface Intro {
  readonly kind: IntroKind;
  readonly finish: () => void;
}

export function useIntro(): Intro {
  const [kind, setKind] = useState(readIntroKind);
  const playing = kind === "full";

  const finish = useCallback(() => {
    setKind("none");
  }, []);

  useEffect(() => {
    if (!playing) {
      return;
    }

    const preventScroll = (event: Event): void => {
      event.preventDefault();
    };
    const preventScrollKey = (event: KeyboardEvent): void => {
      if (SCROLL_KEYS.has(event.key)) {
        event.preventDefault();
      }
    };

    // A reload can restore a position below the hero: nothing to show there.
    const frame = requestAnimationFrame(() => {
      if (window.scrollY > window.innerHeight / 2) {
        finish();
      }
    });

    window.addEventListener("wheel", preventScroll, { passive: false });
    window.addEventListener("touchmove", preventScroll, { passive: false });
    window.addEventListener("keydown", preventScrollKey);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("wheel", preventScroll);
      window.removeEventListener("touchmove", preventScroll);
      window.removeEventListener("keydown", preventScrollKey);
    };
  }, [playing, finish]);

  return { kind, finish };
}
