import { useCallback, useState } from "react";

let played = false;

function shouldPlay(): boolean {
  if (played) {
    return false;
  }

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return false;
  }

  const entry = performance.getEntriesByType("navigation")[0];

  return (
    entry !== undefined &&
    new URL(entry.name).pathname === window.location.pathname
  );
}

export interface Intro {
  readonly playing: boolean;
  readonly finish: () => void;
}

export function useIntro(): Intro {
  const [playing, setPlaying] = useState(shouldPlay);

  const finish = useCallback(() => {
    played = true;
    setPlaying(false);
  }, []);

  return { playing, finish };
}
