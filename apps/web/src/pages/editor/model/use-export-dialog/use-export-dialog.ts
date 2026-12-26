import { useState } from "react";

import { formatExportTimestamp } from "../../lib/export-diagram";

export interface ExportDialogModel {
  readonly open: boolean;
  readonly onOpenChange: (open: boolean) => void;
  readonly timestamp: string;
}

export function useExportDialog(): ExportDialogModel {
  const [open, setOpen] = useState(false);
  const [timestamp, setTimestamp] = useState(() => formatExportTimestamp());

  return {
    open,
    onOpenChange: (next) => {
      if (next) {
        setTimestamp(formatExportTimestamp());
      }

      setOpen(next);
    },
    timestamp,
  };
}
