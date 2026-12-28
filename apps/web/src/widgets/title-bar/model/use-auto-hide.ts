import { useEffect, useState } from "react";

import { getCurrentWindow } from "@tauri-apps/api/window";

/** How close to the top edge the pointer has to be to call the bar back. */
const REVEAL_AT = 4;
/** The height of the bar: the pointer may move over it without losing it. */
const HIDE_BELOW = 32;

export interface AutoHide {
  readonly fullscreen: boolean;
  readonly near: boolean;
}

export function useAutoHide(): AutoHide {
  const [fullscreen, setFullscreen] = useState(false);
  const [near, setNear] = useState(false);

  useEffect(() => {
    const appWindow = getCurrentWindow();
    let active = true;
    let unlisten: (() => void) | undefined;

    const sync = async (): Promise<void> => {
      const on = await appWindow.isFullscreen();

      if (active) {
        setFullscreen(on);

        if (!on) {
          setNear(false);
        }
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
    };
  }, []);

  useEffect(() => {
    if (!fullscreen) {
      return undefined;
    }

    const root = document.documentElement;
    const track = (event: PointerEvent): void => {
      if (event.clientY <= REVEAL_AT) {
        setNear(true);
      } else if (event.clientY > HIDE_BELOW) {
        setNear(false);
      }
    };

    root.classList.add("window-fullscreen");
    window.addEventListener("pointermove", track);

    return () => {
      root.classList.remove("window-fullscreen");
      window.removeEventListener("pointermove", track);
    };
  }, [fullscreen]);

  return { fullscreen, near };
}
