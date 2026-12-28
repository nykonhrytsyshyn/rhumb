import type { JSX } from "react";

import { SHORTCUTS, type Shortcut } from "@shared/config/shortcuts";
import { useT } from "@shared/i18n";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@shared/ui/dialog";
import { ShortcutKeys } from "@shared/ui/shortcut-keys";

export interface ShortcutsDialogProps {
  readonly open: boolean;
  readonly onOpenChange: (open: boolean) => void;
}

export function ShortcutsDialog({
  open,
  onOpenChange,
}: ShortcutsDialogProps): JSX.Element {
  const t = useT();

  const groups: readonly (readonly [
    string,
    readonly (readonly [string, Shortcut])[],
  ])[] = [
    [
      t("common.shortcuts.canvas"),
      [
        [t("common.canvas.fit"), SHORTCUTS.fit],
        [t("common.canvas.zoomIn"), SHORTCUTS.zoomIn],
        [t("common.canvas.zoomOut"), SHORTCUTS.zoomOut],
        [t("common.canvas.fullscreen"), SHORTCUTS.fullscreen],
        [t("common.canvas.grid"), SHORTCUTS.grid],
        [t("common.panel.handle"), SHORTCUTS.panel],
        [t("common.palette.title"), SHORTCUTS.palette],
        [t("common.shortcuts.title"), SHORTCUTS.help],
      ],
    ],
    [
      t("common.sections.actions"),
      [
        [t("editor.export.open"), SHORTCUTS.exportSettings],
        [t("common.shortcuts.download"), SHORTCUTS.download],
      ],
    ],
    [
      t("common.shortcuts.card"),
      [
        [t("editor.library.rename"), SHORTCUTS.rename],
        [t("editor.library.duplicate"), SHORTCUTS.duplicate],
        [t("editor.library.delete"), SHORTCUTS.remove],
      ],
    ],
  ];

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        closeLabel={t("common.shortcuts.close")}
        className="max-h-[80vh] overflow-y-auto p-6"
      >
        <DialogHeader>
          <DialogTitle>{t("common.shortcuts.title")}</DialogTitle>
        </DialogHeader>

        {groups.map(([title, rows]) => (
          <section key={title} className="flex flex-col gap-2">
            <h3 className="text-xs font-medium text-muted-foreground">
              {title}
            </h3>

            <dl className="flex flex-col divide-y border-y text-sm">
              {rows.map(([label, shortcut]) => (
                <div
                  key={label}
                  className="flex items-center justify-between gap-4 py-2"
                >
                  <dt>{label}</dt>
                  <dd>
                    <ShortcutKeys
                      shortcut={shortcut}
                      className="pointer-coarse:inline-flex"
                    />
                  </dd>
                </div>
              ))}
            </dl>
          </section>
        ))}
      </DialogContent>
    </Dialog>
  );
}
