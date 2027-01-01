import type { JSX } from "react";

import { useT } from "@shared/i18n";
import {
  stepSnap,
  toggleSnap,
  useSheetGestures,
} from "@shared/lib/use-sheet-gestures";

import { useEditorPanel } from "../model";

function preventFling(node: HTMLDivElement): () => void {
  function cancel(event: TouchEvent): void {
    event.preventDefault();
  }

  node.addEventListener("touchmove", cancel, { passive: false });

  return () => {
    node.removeEventListener("touchmove", cancel);
  };
}

export function EditorPanelHandle(): JSX.Element {
  const t = useT();
  const { open, snap, onSnapChange, panelRef, halfPercent } = useEditorPanel();
  const gestures = useSheetGestures(snap, onSnapChange, panelRef, halfPercent);

  return (
    <div
      ref={preventFling}
      role="button"
      tabIndex={0}
      aria-label={t("common.panel.handle")}
      aria-expanded={open}
      className="flex h-[calc(2.5rem+env(safe-area-inset-bottom))] shrink-0 touch-none flex-col items-center justify-center px-4 pb-[env(safe-area-inset-bottom)] md:hidden moz:h-10 moz:pb-0"
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          onSnapChange(toggleSnap(snap));
        } else if (event.key === "ArrowUp" || event.key === "ArrowDown") {
          event.preventDefault();
          onSnapChange(stepSnap(snap, event.key === "ArrowUp" ? 1 : -1));
        }
      }}
      {...gestures}
    >
      <span className="h-1 w-10 rounded-full bg-foreground/25" />
    </div>
  );
}
