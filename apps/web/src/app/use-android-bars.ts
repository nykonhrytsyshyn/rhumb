import { useEffect } from "react";

import { androidBridge } from "@shared/lib/android-bridge";

/** Fits the page to the Android system bars: their colors and the top inset. */
export function useAndroidBars(): void {
  useEffect(() => {
    const bridge = androidBridge();

    if (bridge === undefined) {
      return undefined;
    }

    const root = document.documentElement;
    const sync = (): void => {
      bridge.setDark(root.classList.contains("dark"));
    };
    const inset = (): void => {
      root.style.setProperty("--top-inset", `${String(bridge.topInset())}px`);
    };
    const observer = new MutationObserver(sync);

    root.classList.add("android");
    inset();
    window.addEventListener("rhumbinsets", inset);

    sync();

    let frame = requestAnimationFrame(() => {
      frame = requestAnimationFrame(() => {
        bridge.ready();
      });
    });

    observer.observe(root, { attributeFilter: ["class"] });

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("rhumbinsets", inset);
    };
  }, []);
}
