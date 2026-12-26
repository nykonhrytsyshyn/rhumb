import { useEffect, useRef } from "react";

import type { Shortcut } from "@shared/config/shortcuts";

export interface Hotkey {
  readonly shortcut: Shortcut;
  readonly run: () => void;
}

const OVERLAYS = "[role=dialog],[role=alertdialog],[role=menu],[role=listbox]";
const EDITABLE = "input,textarea,select,[contenteditable=true]";

export function matchesShortcut(
  shortcut: Shortcut,
  event: Pick<
    KeyboardEvent,
    "code" | "ctrlKey" | "metaKey" | "altKey" | "shiftKey"
  >,
): boolean {
  const shift = shortcut.shift ?? false;

  return (
    shortcut.codes.includes(event.code) &&
    (event.ctrlKey || event.metaKey) === (shortcut.mod ?? false) &&
    !event.altKey &&
    (shift === "any" || event.shiftKey === shift)
  );
}

/**
 * Page-wide shortcuts. Ones without Ctrl/⌘ stay silent while the person types,
 * and none fire while a dialog or menu has the focus.
 */
export function useHotkeys(hotkeys: readonly Hotkey[]): void {
  const latest = useRef(hotkeys);

  useEffect(() => {
    latest.current = hotkeys;
  });

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent): void => {
      const target = event.target instanceof Element ? event.target : null;

      if (event.defaultPrevented || target?.closest(OVERLAYS)) {
        return;
      }

      const hotkey = latest.current.find(({ shortcut }) =>
        matchesShortcut(shortcut, event),
      );

      if (
        hotkey === undefined ||
        (hotkey.shortcut.mod !== true && target?.closest(EDITABLE))
      ) {
        return;
      }

      event.preventDefault();

      if (!event.repeat) {
        hotkey.run();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);
}
