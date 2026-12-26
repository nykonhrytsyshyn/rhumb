import type { JSX } from "react";

import {
  IconFocusCentered,
  IconMaximize,
  IconMinimize,
  IconZoomIn,
  IconZoomOut,
} from "@tabler/icons-react";

import { SHORTCUTS } from "@shared/config/shortcuts";
import { useT } from "@shared/i18n";
import { Button } from "@shared/ui/button";
import { ShortcutKeys } from "@shared/ui/shortcut-keys";
import { Tooltip, TooltipContent, TooltipTrigger } from "@shared/ui/tooltip";

import { useDiagramCanvas } from "../model";

export function DiagramCanvasToolbar(): JSX.Element {
  const t = useT();
  const { fullscreen, fit, zoomIn, zoomOut, toggleFullscreen } =
    useDiagramCanvas();

  const items = [
    {
      label: t("common.canvas.fit"),
      icon: <IconFocusCentered />,
      shortcut: SHORTCUTS.fit,
      run: fit,
    },
    {
      label: t("common.canvas.zoomOut"),
      icon: <IconZoomOut />,
      shortcut: SHORTCUTS.zoomOut,
      run: zoomOut,
    },
    {
      label: t("common.canvas.zoomIn"),
      icon: <IconZoomIn />,
      shortcut: SHORTCUTS.zoomIn,
      run: zoomIn,
    },
    {
      label: t("common.canvas.fullscreen"),
      icon: fullscreen ? <IconMinimize /> : <IconMaximize />,
      shortcut: SHORTCUTS.fullscreen,
      run: toggleFullscreen,
    },
  ];

  return (
    <div className="flex items-center gap-1 rounded-full border bg-background p-1">
      {items.map((item) => (
        <Tooltip key={item.label}>
          <TooltipTrigger
            render={
              <Button
                variant="ghost"
                size="icon-sm"
                aria-label={item.label}
                onClick={item.run}
              />
            }
          >
            {item.icon}
          </TooltipTrigger>

          <TooltipContent>
            {item.label}
            <ShortcutKeys shortcut={item.shortcut} />
          </TooltipContent>
        </Tooltip>
      ))}
    </div>
  );
}
