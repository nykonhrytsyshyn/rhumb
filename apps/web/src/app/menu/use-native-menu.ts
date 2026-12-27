import { useEffect } from "react";

import { isTauri } from "@tauri-apps/api/core";

import { hasCustomTitleBar } from "@shared/lib/custom-title-bar";

import { runMenuCommand } from "./run-menu-command";

const KEYS: Readonly<Record<string, string>> = {
  "ctrl+KeyE": "export",
  "ctrl+shift+KeyC": "copy-svg",
  "ctrl+Digit1": "editor",
  "ctrl+Digit2": "docs",
  F11: "fullscreen",
};

/**
 * Connects the menu to the app: the macOS menu bar sends events, the custom
 * title bar of the other systems needs its shortcuts handled here.
 */
export function useNativeMenu(): void {
  useEffect(() => {
    if (!isTauri()) {
      return undefined;
    }

    const custom = hasCustomTitleBar();
    document.documentElement.classList.toggle("custom-titlebar", custom);

    const handleKey = (event: KeyboardEvent): void => {
      const key = `${event.ctrlKey ? "ctrl+" : ""}${event.shiftKey ? "shift+" : ""}${event.code}`;
      const command = KEYS[key];

      if (command !== undefined && !event.altKey) {
        event.preventDefault();
        event.stopPropagation();
        runMenuCommand(command);
      }
    };

    if (custom) {
      window.addEventListener("keydown", handleKey, true);
    }

    const unlisten = import("@tauri-apps/api/event").then(({ listen }) =>
      listen<string>("menu", ({ payload }) => {
        runMenuCommand(payload);
      }),
    );

    return () => {
      window.removeEventListener("keydown", handleKey, true);
      void unlisten.then((stop) => {
        stop();
      });
    };
  }, []);
}
