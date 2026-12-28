import { type JSX, type ReactNode, useRef } from "react";

import {
  IconFocusCentered,
  IconMaximize,
  IconMinimize,
  IconZoomIn,
  IconZoomOut,
} from "@tabler/icons-react";

import { SHORTCUTS } from "@shared/config/shortcuts";
import { useT } from "@shared/i18n";
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuTrigger,
} from "@shared/ui/context-menu";
import {
  DropdownMenuItem,
  DropdownMenuShortcut,
} from "@shared/ui/dropdown-menu";
import { ShortcutKeys } from "@shared/ui/shortcut-keys";

import { useDiagramCanvas } from "../model";

export interface DiagramCanvasMenuProps {
  readonly items?: ReactNode;
  readonly children: ReactNode;
}

export function DiagramCanvasMenu({
  items,
  children,
}: DiagramCanvasMenuProps): JSX.Element {
  const t = useT();
  const { state, rootRef, fullscreen, fit, zoomIn, zoomOut, toggleFullscreen } =
    useDiagramCanvas();
  const empty = state.svg === null;
  const touch = useRef(false);

  const views = [
    {
      label: t("common.canvas.fit"),
      icon: <IconFocusCentered />,
      shortcut: SHORTCUTS.fit,
      run: fit,
    },
    {
      label: t("common.canvas.zoomIn"),
      icon: <IconZoomIn />,
      shortcut: SHORTCUTS.zoomIn,
      run: zoomIn,
    },
    {
      label: t("common.canvas.zoomOut"),
      icon: <IconZoomOut />,
      shortcut: SHORTCUTS.zoomOut,
      run: zoomOut,
    },
    {
      label: t("common.canvas.fullscreen"),
      icon: fullscreen ? <IconMinimize /> : <IconMaximize />,
      shortcut: SHORTCUTS.fullscreen,
      run: toggleFullscreen,
    },
  ];

  return (
    <ContextMenu>
      <ContextMenuTrigger className="size-full">
        <div
          className="size-full"
          onPointerDown={(event) => {
            touch.current = event.pointerType === "touch";
          }}
          onTouchStart={(event) => {
            event.stopPropagation();
          }}
          onContextMenu={(event) => {
            if (touch.current) {
              event.preventDefault();
              event.stopPropagation();
            }
          }}
        >
          {children}
        </div>
      </ContextMenuTrigger>

      <ContextMenuContent {...(fullscreen ? { container: rootRef } : {})}>
        {views.map((item) => (
          <DropdownMenuItem
            key={item.label}
            disabled={empty}
            onClick={item.run}
          >
            {item.icon} {item.label}
            <DropdownMenuShortcut>
              <ShortcutKeys shortcut={item.shortcut} />
            </DropdownMenuShortcut>
          </DropdownMenuItem>
        ))}

        {items}
      </ContextMenuContent>
    </ContextMenu>
  );
}
