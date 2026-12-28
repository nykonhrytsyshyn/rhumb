import { isTauri } from "@tauri-apps/api/core";

import { notify } from "@shared/ui/toast";

export function downloadBlob(blob: Blob, fileName: string): void {
  if (isTauri()) {
    void import("./save-file").then(({ saveFile }) => saveFile(blob, fileName));
    return;
  }

  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = fileName;

  link.click();
  URL.revokeObjectURL(url);

  notify("success", "common.toast.downloadStarted", { description: fileName });
}
