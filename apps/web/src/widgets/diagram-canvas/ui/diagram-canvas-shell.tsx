import { type JSX, type ReactNode, useMemo, useState } from "react";

import { SHORTCUTS } from "@shared/config/shortcuts";
import { cn } from "@shared/lib/cn";
import { useHotkeys } from "@shared/lib/use-hotkeys";

import {
  DiagramCanvasContext,
  type DiagramCanvasState,
  useCanvasFit,
  useFullscreen,
} from "../model";

export interface DiagramCanvasShellProps {
  readonly state: DiagramCanvasState;
  readonly fitKey: string | number;
  readonly children: ReactNode;
}

export function DiagramCanvasShell({
  state,
  fitKey,
  children,
}: DiagramCanvasShellProps): JSX.Element {
  const [grid, setGrid] = useState(true);
  const { rootRef, fullscreen, emulated, toggleFullscreen } = useFullscreen();
  const { transformRef, fit, zoomIn, zoomOut } = useCanvasFit({
    svg: state.svg,
    size: state.size,
    fitKey,
  });

  useHotkeys([
    { shortcut: SHORTCUTS.fit, run: fit },
    { shortcut: SHORTCUTS.zoomIn, run: zoomIn },
    { shortcut: SHORTCUTS.zoomOut, run: zoomOut },
    { shortcut: SHORTCUTS.fullscreen, run: toggleFullscreen },
    {
      shortcut: SHORTCUTS.grid,
      run: () => {
        setGrid((current) => !current);
      },
    },
  ]);

  const value = useMemo(
    () => ({
      state,
      rootRef,
      transformRef,
      grid,
      fullscreen,
      toggleGrid: () => {
        setGrid((current) => !current);
      },
      toggleFullscreen,
      zoomIn,
      zoomOut,
      fit,
    }),
    [
      state,
      rootRef,
      transformRef,
      grid,
      fullscreen,
      toggleFullscreen,
      zoomIn,
      zoomOut,
      fit,
    ],
  );

  return (
    <DiagramCanvasContext.Provider value={value}>
      <div
        ref={rootRef}
        className={cn(
          "relative h-full min-w-0 flex-1 overflow-hidden text-foreground backdrop:bg-background",
          grid && "bg-drafting-grid",
          emulated && fullscreen && "fixed inset-0 z-chrome bg-background",
        )}
      >
        {children}
      </div>
    </DiagramCanvasContext.Provider>
  );
}
