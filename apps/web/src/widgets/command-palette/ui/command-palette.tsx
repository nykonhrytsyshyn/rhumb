import { type JSX, useSyncExternalStore } from "react";

import { SHORTCUTS } from "@shared/config/shortcuts";
import { useT } from "@shared/i18n";
import { paletteStore } from "@shared/lib/command-palette";
import { useHotkeys } from "@shared/lib/use-hotkeys";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@shared/ui/dialog";

import { PaletteMenu } from "./palette-menu";

export function CommandPalette(): JSX.Element {
  const t = useT();
  const open = useSyncExternalStore(
    paletteStore.subscribe,
    paletteStore.isOpen,
  );
  const container = document.fullscreenElement;

  useHotkeys([
    {
      shortcut: SHORTCUTS.palette,
      run: () => {
        paletteStore.setOpen(true);
      },
    },
  ]);

  return (
    <Dialog open={open} onOpenChange={paletteStore.setOpen}>
      <DialogContent
        {...(container instanceof HTMLElement ? { container } : {})}
        className="top-[calc(var(--top-inset)+12dvh)] translate-y-0 gap-0 overflow-hidden p-0 sm:max-w-2xl sm:pointer-fine:top-[calc(50%+var(--top-inset)/2)] sm:pointer-fine:-translate-y-1/2"
      >
        <DialogHeader className="sr-only">
          <DialogTitle>{t("common.palette.title")}</DialogTitle>
        </DialogHeader>

        <PaletteMenu />
      </DialogContent>
    </Dialog>
  );
}
