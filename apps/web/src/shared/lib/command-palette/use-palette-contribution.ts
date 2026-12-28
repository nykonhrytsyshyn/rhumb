import { useEffect } from "react";

import { paletteStore } from "./palette-store";
import type { PaletteContribution } from "./types";

export function usePaletteContribution(
  id: string,
  contribution: PaletteContribution,
): void {
  useEffect(() => {
    paletteStore.contribute(id, contribution);
  });

  useEffect(
    () => () => {
      paletteStore.withdraw(id);
    },
    [id],
  );
}
