import {
  IconAdjustmentsHorizontal,
  IconCode,
  IconCopy,
  IconDownload,
  IconKeyboard,
  IconLayoutSidebar,
  IconSitemap,
} from "@tabler/icons-react";

import { EXPORT_FORMAT_LABELS } from "@rhumb/export";

import { SHORTCUTS } from "@shared/config/shortcuts";
import { useT } from "@shared/i18n";
import type { PaletteGroup } from "@shared/lib/command-palette";

import type { EditorPageModel } from "../../model/use-editor-page";
import type { ExportActions } from "../../model/use-export-actions";

export interface DiagramCommandsInput {
  readonly page: EditorPageModel;
  readonly actions: ExportActions;
  readonly blocked: boolean;
  readonly onExportSettings: () => void;
  readonly onShortcuts: () => void;
}

/** Export, the panel, and every saved diagram ready to be opened. */
export function useDiagramCommands({
  page,
  actions,
  blocked,
  onExportSettings,
  onShortcuts,
}: DiagramCommandsInput): readonly PaletteGroup[] {
  const t = useT();
  const format = EXPORT_FORMAT_LABELS[page.exportSettings.settings.format];

  return [
    {
      heading: t("common.sections.actions"),
      commands: [
        {
          id: "download",
          label: t("editor.export.download", { format }),
          icon: <IconDownload />,
          shortcut: SHORTCUTS.download,
          disabled: blocked,
          run: () => void actions.run("download"),
        },
        {
          id: "copy-image",
          label: t("editor.actions.copyImage"),
          icon: <IconCopy />,
          disabled: blocked,
          run: () => void actions.run("copy-image"),
        },
        {
          id: "copy-svg",
          label: t("editor.export.copySvg"),
          icon: <IconCode />,
          disabled: actions.busy !== null,
          run: () => void actions.run("copy-svg"),
        },
        {
          id: "export-settings",
          label: t("editor.export.open"),
          icon: <IconAdjustmentsHorizontal />,
          shortcut: SHORTCUTS.exportSettings,
          run: onExportSettings,
        },
        {
          id: "panel",
          label: t("common.panel.handle"),
          icon: <IconLayoutSidebar />,
          shortcut: SHORTCUTS.panel,
          run: () => {
            page.setPanelOpen(!page.panelOpen);
          },
        },
        {
          id: "shortcuts",
          label: t("common.shortcuts.title"),
          icon: <IconKeyboard />,
          shortcut: SHORTCUTS.help,
          run: onShortcuts,
        },
      ],
    },
    {
      heading: t("common.palette.saved"),
      commands: (page.library.items ?? []).map((diagram) => ({
        id: `diagram-${diagram.id}`,
        label: diagram.name,
        icon: <IconSitemap />,
        checked: diagram.id === page.currentDiagramId,
        run: () => {
          page.openDiagram(diagram);
          page.setCurrentDiagramId(diagram.id);
        },
      })),
    },
  ];
}
