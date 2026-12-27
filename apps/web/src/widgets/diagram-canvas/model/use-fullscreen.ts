import {
  type RefObject,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";

import { androidBridge } from "@shared/lib/android-bridge";

export interface Fullscreen {
  readonly rootRef: RefObject<HTMLDivElement | null>;
  readonly fullscreen: boolean;
  readonly toggleFullscreen: () => void;
}

export function useFullscreen(): Fullscreen {
  const rootRef = useRef<HTMLDivElement>(null);
  const [fullscreen, setFullscreen] = useState(false);

  useEffect(() => {
    const handleChange = (): void => {
      const active = document.fullscreenElement === rootRef.current;

      setFullscreen(active);
      androidBridge()?.setImmersive(active);
    };

    document.addEventListener("fullscreenchange", handleChange);

    return () => {
      document.removeEventListener("fullscreenchange", handleChange);
    };
  }, []);

  const toggleFullscreen = useCallback(() => {
    const request =
      document.fullscreenElement === null
        ? rootRef.current?.requestFullscreen()
        : document.exitFullscreen();

    request?.catch(() => undefined);
  }, []);

  return { rootRef, fullscreen, toggleFullscreen };
}
