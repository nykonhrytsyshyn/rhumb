import { usePaletteContribution } from "@shared/lib/command-palette";

import { useCanvasCommands } from "./use-canvas-commands";

export function CanvasPalette(): null {
  usePaletteContribution("canvas", {
    order: 0,
    groups: [useCanvasCommands()],
  });

  return null;
}
