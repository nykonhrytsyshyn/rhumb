import type { JSX } from "react";

import {
  IconAdjustmentsHorizontal,
  IconCode,
  IconCommand,
  IconCopy,
  IconDownload,
} from "@tabler/icons-react";

import { SHORTCUTS } from "@shared/config/shortcuts";
import { useT } from "@shared/i18n";
import { paletteStore } from "@shared/lib/command-palette";
import {
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
} from "@shared/ui/dropdown-menu";
import { ShortcutKeys } from "@shared/ui/shortcut-keys";

import type { ExportActions } from "../../model/use-export-actions";

export interface CanvasMenuItemsProps {
  readonly actions: ExportActions;
  readonly format: string;
  readonly blocked: boolean;
  readonly svgBlocked: boolean;
  readonly panelOpen: boolean;
  readonly onPanelToggle: () => void;
  readonly onExportSettings: () => void;
  readonly onShortcuts: () => void;
}

export function CanvasMenuItems({
  actions,
  format,
  blocked,
  svgBlocked,
  panelOpen,
  onPanelToggle,
  onExportSettings,
  onShortcuts,
}: CanvasMenuItemsProps): JSX.Element {
  const t = useT();

  return (
    <>
      <DropdownMenuSeparator />

      <DropdownMenuItem
        disabled={blocked}
        onClick={() => {
          void actions.run("copy-image");
        }}
      >
        <IconCopy /> {t("editor.actions.copyImage")}
      </DropdownMenuItem>

      <DropdownMenuItem
        disabled={svgBlocked}
        onClick={() => {
          void actions.run("copy-svg");
        }}
      >
        <IconCode /> {t("editor.export.copySvg")}
      </DropdownMenuItem>

      <DropdownMenuItem
        disabled={blocked}
        onClick={() => {
          void actions.run("download");
        }}
      >
        <IconDownload /> {t("editor.export.download", { format })}
        <DropdownMenuShortcut>
          <ShortcutKeys shortcut={SHORTCUTS.download} />
        </DropdownMenuShortcut>
      </DropdownMenuItem>

      <DropdownMenuItem onClick={onExportSettings}>
        <IconAdjustmentsHorizontal /> {t("editor.export.open")}
        <DropdownMenuShortcut>
          <ShortcutKeys shortcut={SHORTCUTS.exportSettings} />
        </DropdownMenuShortcut>
      </DropdownMenuItem>

      <DropdownMenuSeparator />

      <DropdownMenuItem onClick={onPanelToggle}>
        {panelOpen ? t("common.panel.close") : t("common.panel.open")}
        <DropdownMenuShortcut>
          <ShortcutKeys shortcut={SHORTCUTS.panel} />
        </DropdownMenuShortcut>
      </DropdownMenuItem>

      <DropdownMenuItem
        onClick={() => {
          paletteStore.setOpen(true);
        }}
      >
        <IconCommand /> {t("common.palette.title")}
        <DropdownMenuShortcut>
          <ShortcutKeys shortcut={SHORTCUTS.palette} />
        </DropdownMenuShortcut>
      </DropdownMenuItem>

      <DropdownMenuItem onClick={onShortcuts}>
        {t("common.shortcuts.title")}
        <DropdownMenuShortcut>
          <ShortcutKeys shortcut={SHORTCUTS.help} />
        </DropdownMenuShortcut>
      </DropdownMenuItem>
    </>
  );
}
