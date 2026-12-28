import type { JSX } from "react";
import { useEffect, useState } from "react";

import { IconCopy, IconMinus, IconSquare, IconX } from "@tabler/icons-react";
import { getCurrentWindow } from "@tauri-apps/api/window";

import { useT } from "@shared/i18n";
import { Button } from "@shared/ui/button";

export interface WindowControlsProps {
  readonly fullscreen: boolean;
}

export function WindowControls({
  fullscreen,
}: WindowControlsProps): JSX.Element {
  const t = useT();
  const [isMaximized, setIsMaximized] = useState(false);

  useEffect(() => {
    const appWindow = getCurrentWindow();
    let active = true;
    let unlisten: (() => void) | undefined;

    const syncMaximized = async () => {
      const maximized = await appWindow.isMaximized();

      if (active) {
        setIsMaximized(maximized);
      }
    };

    void syncMaximized();

    void appWindow
      .onResized(() => {
        void syncMaximized();
      })
      .then((fn) => {
        if (active) {
          unlisten = fn;
        } else {
          fn();
        }
      });

    return () => {
      active = false;
      unlisten?.();
    };
  }, []);

  const restores = fullscreen || isMaximized;
  const sizeKey = isMaximized ? "common.menu.restore" : "common.menu.maximize";
  const toggleSize = (): void => {
    const appWindow = getCurrentWindow();

    void (fullscreen
      ? appWindow.setFullscreen(false)
      : appWindow.toggleMaximize());
  };

  return (
    <div className="flex h-full">
      <Button
        variant="ghost"
        size="fill-icon"
        placement="docked"
        divider="left"
        aria-label={t("common.menu.minimize")}
        onClick={() => void getCurrentWindow().minimize()}
      >
        <IconMinus />
      </Button>

      <Button
        variant="ghost"
        size="fill-icon"
        placement="docked"
        aria-label={t(fullscreen ? "common.menu.exitFullscreen" : sizeKey)}
        onClick={toggleSize}
      >
        {restores ? (
          <IconCopy className="size-3! -scale-x-100" />
        ) : (
          <IconSquare className="size-3!" />
        )}
      </Button>

      <Button
        variant="ghost"
        size="fill-icon"
        placement="docked"
        aria-label={t("common.menu.close")}
        className={`hover:bg-red-600! hover:text-white!`}
        onClick={() => void getCurrentWindow().close()}
      >
        <IconX />
      </Button>
    </div>
  );
}
