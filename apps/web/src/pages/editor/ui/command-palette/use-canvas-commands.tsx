import {
  IconFocusCentered,
  IconGridDots,
  IconMaximize,
  IconZoomIn,
  IconZoomOut,
} from "@tabler/icons-react";

import { useDiagramCanvas } from "@widgets/diagram-canvas";

import { SHORTCUTS } from "@shared/config/shortcuts";
import { useT } from "@shared/i18n";
import type { PaletteGroup } from "@shared/lib/command-palette";

export function useCanvasCommands(): PaletteGroup {
  const t = useT();
  const { state, fit, zoomIn, zoomOut, toggleGrid, toggleFullscreen } =
    useDiagramCanvas();
  const disabled = state.svg === null;

  return {
    heading: t("common.shortcuts.canvas"),
    commands: [
      {
        id: "fit",
        label: t("common.canvas.fit"),
        icon: <IconFocusCentered />,
        shortcut: SHORTCUTS.fit,
        disabled,
        run: fit,
      },
      {
        id: "zoom-in",
        label: t("common.canvas.zoomIn"),
        icon: <IconZoomIn />,
        shortcut: SHORTCUTS.zoomIn,
        disabled,
        run: zoomIn,
      },
      {
        id: "zoom-out",
        label: t("common.canvas.zoomOut"),
        icon: <IconZoomOut />,
        shortcut: SHORTCUTS.zoomOut,
        disabled,
        run: zoomOut,
      },
      {
        id: "fullscreen",
        label: t("common.canvas.fullscreen"),
        icon: <IconMaximize />,
        shortcut: SHORTCUTS.fullscreen,
        run: toggleFullscreen,
      },
      {
        id: "grid",
        label: t("common.canvas.grid"),
        icon: <IconGridDots />,
        shortcut: SHORTCUTS.grid,
        run: toggleGrid,
      },
    ],
  };
}
