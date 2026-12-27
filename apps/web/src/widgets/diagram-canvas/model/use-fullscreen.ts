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
  readonly emulated: boolean;
  readonly toggleFullscreen: () => void;
}

function needsEmulation(): boolean {
  return (
    androidBridge() !== undefined ||
    typeof document.documentElement.requestFullscreen !== "function"
  );
}

export function useFullscreen(): Fullscreen {
  const rootRef = useRef<HTMLDivElement>(null);
  const [fullscreen, setFullscreen] = useState(false);
  const [emulated] = useState(needsEmulation);

  useEffect(() => {
    const handleChange = (): void => {
      setFullscreen(document.fullscreenElement === rootRef.current);
    };

    document.addEventListener("fullscreenchange", handleChange);

    return () => {
      document.removeEventListener("fullscreenchange", handleChange);
    };
  }, []);

  useEffect(() => {
    if (!fullscreen) {
      return undefined;
    }

    androidBridge()?.setImmersive(true);

    return () => {
      androidBridge()?.setImmersive(false);
    };
  }, [fullscreen]);

  const toggleFullscreen = useCallback(() => {
    if (emulated) {
      setFullscreen((current) => !current);
      return;
    }

    const request =
      document.fullscreenElement === null
        ? rootRef.current?.requestFullscreen()
        : document.exitFullscreen();

    request?.catch(() => undefined);
  }, [emulated]);

  return { rootRef, fullscreen, emulated, toggleFullscreen };
}
