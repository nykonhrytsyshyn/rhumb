import { useEffect } from "react";

import { getCurrentWindow } from "@tauri-apps/api/window";

/**
 * Linux draws nothing around a window without decorations, so the page draws
 * the edge itself. Windows has its own, and an edge that fills the screen has
 * no use for one.
 */
export function useWindowBorder(): void {
  useEffect(() => {
    if (!navigator.userAgent.includes("Linux")) {
      return undefined;
    }

    const appWindow = getCurrentWindow();
    const root = document.documentElement;
    let active = true;
    let unlisten: (() => void) | undefined;

    const sync = async (): Promise<void> => {
      const [maximized, fullscreen] = await Promise.all([
        appWindow.isMaximized(),
        appWindow.isFullscreen(),
      ]);

      if (active) {
        root.classList.toggle("window-bordered", !maximized && !fullscreen);
      }
    };

    void sync();

    void appWindow
      .onResized(() => {
        void sync();
      })
      .then((stop) => {
        if (active) {
          unlisten = stop;
        } else {
          stop();
        }
      });

    return () => {
      active = false;
      unlisten?.();
      root.classList.remove("window-bordered");
    };
  }, []);
}
